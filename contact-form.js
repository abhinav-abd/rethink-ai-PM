/*
  Contact form: checks fields in the browser, then sends them to /api/contact.
  No keys or secrets live here. The server function holds them.
*/
(function () {
  var form = document.getElementById("contact-form");
  if (!form || !window.ContactValidation) return;

  var V = window.ContactValidation;
  var status = document.getElementById("cf-status");
  var submit = form.querySelector('button[type="submit"]');
  var fields = {
    name: document.getElementById("cf-name"),
    email: document.getElementById("cf-email"),
    message: document.getElementById("cf-message"),
    phone: document.getElementById("cf-phone"),
    linkedin: document.getElementById("cf-linkedin")
  };
  var checks = {
    name: V.checkName,
    email: V.checkEmail,
    message: V.checkMessage,
    phone: V.checkPhone,
    linkedin: V.checkLinkedIn
  };

  function showError(name, text) {
    var input = fields[name];
    var box = document.getElementById("cf-" + name + "-error");
    if (text) {
      box.textContent = "Error: " + text;
      box.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      box.textContent = "";
      box.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle("is-error", !!isError);
  }

  // Check a field when the visitor leaves it, and re-check as they fix it.
  Object.keys(fields).forEach(function (name) {
    var input = fields[name];
    input.addEventListener("blur", function () {
      if (input.value.trim()) {
        var r = checks[name](input.value);
        showError(name, r.ok ? "" : r.error);
      }
    });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") {
        var r = checks[name](input.value);
        if (r.ok) showError(name, "");
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    setStatus("", false);

    var result = V.checkAll({
      name: fields.name.value,
      email: fields.email.value,
      phone: fields.phone.value,
      linkedin: fields.linkedin.value,
      message: fields.message.value
    });

    Object.keys(fields).forEach(function (name) {
      showError(name, result.errors[name] || "");
    });

    if (!result.ok) {
      var firstBad = Object.keys(fields).filter(function (n) { return result.errors[n]; })[0];
      fields[firstBad].focus();
      setStatus("Please fix the highlighted field" + (Object.keys(result.errors).length > 1 ? "s" : "") + ".", true);
      return;
    }

    if (location.protocol === "file:") {
      setStatus("The form only sends from the live site. To reach me now, use the email button below.", true);
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fields.name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        linkedin: fields.linkedin.value,
        message: fields.message.value,
        company: form.elements.company.value
      })
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (r) {
        if (r.ok) {
          form.reset();
          setStatus("Message received! It's now at the top of my backlog, right where it belongs.", false);
          return;
        }
        if (r.data && r.data.errors) {
          Object.keys(r.data.errors).forEach(function (name) {
            if (fields[name]) showError(name, r.data.errors[name]);
          });
        }
        setStatus((r.data && r.data.message) || "Something went wrong. Please try again, or use the email button below.", true);
      })
      .catch(function () {
        setStatus("Couldn't reach the server. Check your connection, or use the email button below.", true);
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = "Send message";
      });
  });
})();
