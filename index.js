<script>
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop form from submitting
    let valid = true;

    // --- Helper to show/hide errors ---
    function setError(container, input) {
      const span = container.querySelector(".hide");
      if (span) {
        span.style.display = "block";
      }
      if (input) {
        input.style.borderColor = "red";
      } else {
        container.style.borderColor = "red"; // for radio/consent boxes
      }
      valid = false;
    }

    function clearError(container, input) {
      const span = container.querySelector(".hide");
      if (span) {
        span.style.display = "none";
      }
      if (input) {
        input.style.borderColor = "grey";
      } else {
        container.style.borderColor = "grey";
      }
    }

    // --- First Name ---
    const firstContainer = document.querySelector(".firstname");
    const firstInput = firstContainer.querySelector("input");
    if (firstInput.value.trim() === "") {
      setError(firstContainer, firstInput);
    } else {
      clearError(firstContainer, firstInput);
    }

    // --- Last Name ---
    const lastContainer = document.querySelector(".lastname");
    const lastInput = lastContainer.querySelector("input");
    if (lastInput.value.trim() === "") {
      setError(lastContainer, lastInput);
    } else {
      clearError(lastContainer, lastInput);
    }

    // --- Email ---
    const emailContainer = document.querySelector(".email");
    const emailInput = emailContainer.querySelector("input");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      setError(emailContainer, emailInput);
    } else {
      clearError(emailContainer, emailInput);
    }

    // --- Query Type (radio) ---
    const queryContainer = document.querySelector(".radio");
    const radios = queryContainer.querySelectorAll("input[name='query']");
    const isChecked = Array.from(radios).some(r => r.checked);
    if (!isChecked) {
      setError(queryContainer);
    } else {
      clearError(queryContainer);
    }

    // --- Message ---
    const messageContainer = document.querySelector(".message");
    const messageInput = messageContainer.querySelector("textarea");
    if (messageInput.value.trim() === "") {
      setError(messageContainer, messageInput);
    } else {
      clearError(messageContainer, messageInput);
    }

    // --- Consent checkbox ---
    const consentContainer = document.querySelector(".consent");
    const consentInput = consentContainer.querySelector("input[type='checkbox']");
    if (!consentInput.checked) {
      setError(consentContainer);
    } else {
      clearError(consentContainer);
    }

    if (valid) {
      alert("✅ Form submitted successfully!");
      form.reset();
    }
  });
});
</script>
