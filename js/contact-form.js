// Contact form: validates here, then posts to the Google Form.
const form = document.getElementById("contact");
if (form) {
  const sink = document.getElementById("gform_sink");
  const status = document.getElementById("status");
  const send = document.getElementById("send");
  let submitting = false;
  const messages = {
    name: "Please enter your full name.",
    email: "Please enter your email address.",
    message: "Please enter a message.",
  };
  const check = (f) => {
    const box = document.getElementById(f.id + "-error");
    if (!box) return true;
    const msg = f.validity.valueMissing
      ? messages[f.id]
      : f.validity.typeMismatch
        ? "Please enter a valid email address, like name@example.com."
        : "";
    box.textContent = msg;
    if (msg) f.setAttribute("aria-invalid", "true");
    else f.removeAttribute("aria-invalid");
    return !msg;
  };
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid")) check(e.target);
  });
  form.addEventListener("submit", (e) => {
    if (submitting) return e.preventDefault();
    const bad = [...form.elements].filter((f) => f.willValidate && !check(f));
    if (bad.length) {
      e.preventDefault();
      status.textContent =
        bad.length === 1 ? "1 field needs attention." : `${bad.length} fields need attention.`;
      bad[0].focus();
      return;
    }
    submitting = true;
    send.setAttribute("aria-disabled", "true");
    status.textContent = "Sending…";
  });
  // Google Forms can't be read cross-origin, so a loaded response is the only signal.
  sink.addEventListener("load", () => {
    if (!submitting) return;
    submitting = false;
    form.reset();
    send.removeAttribute("aria-disabled");
    status.textContent = "Thanks! I’ll be in touch soon.";
  });
}
