/*
  Contact form validation, shared by the browser (contact-form.js)
  and the server (api/contact.js) so both apply exactly the same rules.
*/
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ContactValidation = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  var MESSAGE_MAX = 2000;

  // Phone: must start with + and a country code, then 7–15 digits in total
  // (the international maximum, country code included). Country codes never start with 0.
  // Spaces, dashes, dots and brackets are allowed while typing and stripped before saving.
  function checkPhone(raw) {
    var value = String(raw || "").trim();
    if (!value) return { ok: false, error: "Enter your phone number." };
    if (value.charAt(0) !== "+") {
      return { ok: false, error: "Start with + and your country code, for example +91 for India." };
    }
    if (!/^\+[\d\s\-().]+$/.test(value)) {
      return { ok: false, error: "After the +, use only digits, spaces, dashes and brackets." };
    }
    var digits = value.replace(/\D/g, "");
    if (digits.charAt(0) === "0") {
      return { ok: false, error: "Country codes don't start with 0. For India, use +91." };
    }
    if (digits.length < 7 || digits.length > 15) {
      return { ok: false, error: "With the country code, a phone number has 7 to 15 digits. Check for missing or extra digits." };
    }
    return { ok: true, value: "+" + digits };
  }

  // LinkedIn: a personal profile link on linkedin.com, e.g. https://www.linkedin.com/in/your-name
  // "https://" may be left off. Saved in a clean form: https://www.linkedin.com/in/<name>
  function checkLinkedIn(raw) {
    var value = String(raw || "").trim();
    if (!value) return { ok: false, error: "Enter your LinkedIn profile URL." };
    if (!/^https?:\/\//i.test(value)) value = "https://" + value;

    var url;
    try {
      url = new URL(value);
    } catch (e) {
      return { ok: false, error: "That doesn't look like a web address." };
    }

    var host = url.hostname.toLowerCase();
    var isLinkedIn = host === "linkedin.com" || /\.linkedin\.com$/.test(host);
    if (!isLinkedIn) {
      return { ok: false, error: "Use a linkedin.com link." };
    }

    var match = url.pathname.match(/^\/in\/([A-Za-z0-9\-_%]{3,100})\/?$/);
    if (!match) {
      return { ok: false, error: "Use your profile link, which looks like linkedin.com/in/your-name." };
    }
    return { ok: true, value: "https://www.linkedin.com/in/" + match[1] };
  }

  function checkMessage(raw) {
    var value = String(raw || "").trim();
    if (!value) return { ok: false, error: "Write a short message." };
    if (value.length > MESSAGE_MAX) {
      return { ok: false, error: "Keep your message under " + MESSAGE_MAX + " characters." };
    }
    return { ok: true, value: value };
  }

  // Checks all three fields. Returns { ok, values, errors }.
  function checkAll(input) {
    var results = {
      phone: checkPhone(input.phone),
      linkedin: checkLinkedIn(input.linkedin),
      message: checkMessage(input.message)
    };
    var values = {};
    var errors = {};
    var ok = true;
    Object.keys(results).forEach(function (key) {
      if (results[key].ok) {
        values[key] = results[key].value;
      } else {
        errors[key] = results[key].error;
        ok = false;
      }
    });
    return { ok: ok, values: values, errors: errors };
  }

  return {
    checkPhone: checkPhone,
    checkLinkedIn: checkLinkedIn,
    checkMessage: checkMessage,
    checkAll: checkAll,
    MESSAGE_MAX: MESSAGE_MAX
  };
});
