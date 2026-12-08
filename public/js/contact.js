const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");


form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const button = form.querySelector('button[type="submit"]');
	button.disabled = true;
	statusEl.textContent = "";
	statusEl.className = "form-status";

	const data = Object.fromEntries(new FormData(form));

	try {
		const response = await fetch("/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});

		const result = await response.json();

		
		if (!result.ok || result.error === "Spam detected.") {
      console.log("Spam detected. Please wait a few seconds before trying again.");
      throw new Error("Spam detected. Please wait a few seconds before trying again.");
		}

		form.reset();
		statusEl.textContent = "Thanks, we'll be in touch within one business day.";
		statusEl.classList.add("form-status--success");
	} catch (error) {
		console.log("Error:", error);
		statusEl.textContent =
			error.message ||
			"Something went wrong. Please email hello@calicomedia.co instead.";
		statusEl.classList.add("form-status--error");
	} finally {
		button.disabled = false;
	}
});
