/*
  Vercel server function: POST /api/contact
  Re-checks the form fields, then saves the submission to Supabase.

  The keys come from Vercel environment variables, never from website code:
    SUPABASE_URL         e.g. https://abcdefgh.supabase.co (a trailing /rest/v1 is fine too)
    SUPABASE_SECRET_KEY  the project's secret (or service_role) key
*/
const { checkAll } = require("../validation.js");

const TABLE = "contact_submissions";

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Use POST to send the form." });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !secretKey) {
    console.error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variable.");
    return res.status(500).json({ message: "The form isn't set up yet. Please use the email button below." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (e) {
      body = null;
    }
  }
  if (!body || typeof body !== "object") {
    return res.status(400).json({ message: "The form data couldn't be read. Please try again." });
  }

  // Spam trap: people never see this field, so anything in it means a bot.
  // Reply as if it worked so the bot doesn't retry, but save nothing.
  if (body.company) {
    return res.status(200).json({ ok: true });
  }

  const result = checkAll(body);
  if (!result.ok) {
    return res.status(400).json({ message: "Please fix the highlighted fields.", errors: result.errors });
  }

  try {
    // Accept the project URL with or without a trailing "/rest/v1/".
    const baseUrl = supabaseUrl.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
    const response = await fetch(`${baseUrl}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: {
        apikey: secretKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        name: result.values.name,
        email: result.values.email,
        phone: result.values.phone,
        linkedin_url: result.values.linkedin,
        message: result.values.message,
        submitted_at: new Date().toISOString()
      })
    });

    if (!response.ok) {
      console.error("Supabase insert failed:", response.status, await response.text());
      return res.status(502).json({ message: "Your message couldn't be saved. Please try again, or use the email button below." });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Supabase request error:", err);
    return res.status(502).json({ message: "Your message couldn't be saved. Please try again, or use the email button below." });
  }
};
