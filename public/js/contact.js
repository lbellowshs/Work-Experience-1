const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const formLoadedAt = Date.now()







	
form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const button = form.querySelector('button[type="submit"]');
	button.disabled = true;
	statusEl.textContent = "";
	statusEl.className = "form-status";
	
	const elapsedSeconds = (Date.now() - formLoadedAt) / 1000;
	const formData = new FormData(form);
  formData.set('elapsedSeconds', String(elapsedSeconds));
  const data = Object.fromEntries(new FormData(form));
  

	try {
		const response = await fetch("/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});
    
		const result = await response.json();

		
		if (result.error === "Spam detected.")
		{
      // false success to disband any bot submisions
      throw new Error("Thanks, we'll be in touch within one business day.");
		}
		
		form.reset();
		statusEl.textContent = "Thanks, we'll be in touch within one business day.";
		statusEl.classList.add("form-status--success");
	} catch (error) {
		console.log("Error:", error);
		statusEl.textContent =
			error.message || "Something went wrong. Please email hello@calicomedia.co instead.";
		statusEl.classList.add("form-status--error");
	} finally {
		button.disabled = false;
	}
});
