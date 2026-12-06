/*
  Small interactive extras: fun facts, a clickable avatar, and a chatty
  message counter. All page content is in the HTML and visible on load;
  these only add or swap a line of text when a visitor clicks or types.
*/
(function () {
  // ---------- Fun fact shuffler ----------
  var facts = [
    "My love language is a well-written acceptance criterion.",
    "I believe every meeting could be an email, and every email could be a bullet point.",
    "In banking IT, \"urgent\" meant \"the regulator called\". In EdTech, it means \"exams are next week\".",
    "Kids are my toughest users. They don't file bug reports; they just walk away.",
    "I once prioritised a backlog so hard it apologised.",
    "My favourite feature is the one we decided not to build.",
    "Coffee is not a dependency. Chai is infrastructure.",
    "I say \"let's take this offline\" and then actually mean it.",
    "I can explain a product roadmap to a ten-year-old. The ten-year-old usually has notes."
  ];
  var factEl = document.getElementById("fun-fact");
  var factBtn = document.getElementById("fun-fact-btn");
  var factIndex = 0;

  if (factEl && factBtn) {
    factBtn.addEventListener("click", function () {
      factIndex = (factIndex + 1) % facts.length;
      factEl.textContent = facts[factIndex];
      if (factIndex === facts.length - 1) {
        factBtn.textContent = "Start over";
      } else {
        factBtn.textContent = "Another one";
      }
    });
  }

  // ---------- Clickable avatar ----------
  var lines = [
    "Hi! You found the secret button.",
    "Still here? Respect.",
    "You'd make a great QA engineer.",
    "This counts as user research, right?",
    "Okay, now you're procrastinating. Go do your homework.",
    "Fine. One more. Then the contact form, deal?"
  ];
  var avatarBtn = document.getElementById("avatar-btn");
  var bubble = document.getElementById("avatar-bubble");
  var hint = document.getElementById("avatar-hint");
  var pokes = 0;

  if (avatarBtn && bubble) {
    avatarBtn.addEventListener("click", function () {
      bubble.textContent = lines[pokes % lines.length];
      bubble.hidden = false;
      pokes++;
      if (hint) hint.textContent = pokes === 1 ? "go on, again" : "okay, you can stop";
    });
  }

  // ---------- Chatty message counter ----------
  var message = document.getElementById("cf-message");
  var counter = document.getElementById("cf-message-count");

  function remark(n) {
    if (n === 0) return "Plenty of room. Go wild.";
    if (n < 40) return "Short and sweet.";
    if (n < 400) return "Nice, a proper message.";
    if (n < 1200) return "Ooh, a saga. I'll get the chai.";
    if (n <= 2000) return "Approaching novel territory.";
    return "That's a book. Please trim it a little.";
  }

  function updateCounter() {
    var n = message.value.length;
    counter.textContent = n === 0 ? remark(0) : n + " / 2000 · " + remark(n);
  }

  if (message && counter) {
    message.addEventListener("input", updateCounter);
    message.form && message.form.addEventListener("reset", function () {
      setTimeout(updateCounter, 0);
    });
  }
})();
