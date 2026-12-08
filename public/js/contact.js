const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
let refreshTimer = 0;

function startRefreshTimer() {
  let i = 0;
  const intervalId = setInterval(() => {
    refreshTimer++;
    i++;
    if (i >= 100) {
      clearInterval(intervalId);
    }
    
  }, 1000);
}
startRefreshTimer();

//creates a function that takes the value of refreshTimer and saves it to local storage when the form is submitted. This will allow the server to access the value of refreshTimer and use it to determine if the form submission is spam or not.
function saveRefreshTimer() {
  localStorage.setItem("refreshTimer", refreshTimer);
}




form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const button = form.querySelector('button[type="submit"]');
	button.disabled = true;
	statusEl.textContent = "";
	statusEl.className = "form-status";

  const data = Object.fromEntries(new FormData(form));
  console.log("Refresh timer started. Current value:", refreshTimer);

	try {
		const response = await fetch("/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});
    saveRefreshTimer(); // Save the refresh timer value to local storage when the form is submitted
		const result = await response.json();

		
		if (!result.ok || result.error === "Spam detected.") {
      console.log("Spam detected. Refresh timer value:", refreshTimer);
      throw new Error("Spam detected. Please wait a few seconds before trying again.");
		}

		//form.reset();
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
