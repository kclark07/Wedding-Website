// Add your own verified payment profile URLs between the quotes.
const paymentLinks = {
    venmo: "", // https://venmo.com/u/YOUR_USERNAME
    paypal: "", // https://www.paypal.com/paypalme/YOUR_USERNAME
    cashapp: "" // https://cash.app/$YOUR_CASHTAG
};
const paymentNames = { venmo: "Venmo", paypal: "PayPal", cashapp: "Cash App" };
document.querySelectorAll("[data-payment]").forEach(link => {
    const key = link.dataset.payment;
    const url = paymentLinks[key];
    if (!url || !url.startsWith("https://")) return;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.textContent = "Give with " + paymentNames[key];
});

// Create a Formspree form and paste its actual HTTPS endpoint here.
const giveawayEndpoint = "https://formspree.io/f/xgakrzyq";
const entryForm = document.getElementById("giveaway-form");
if (entryForm) {
    const status = document.getElementById("entry-status");
    const submit = entryForm.querySelector("button");
    const deadline = Date.parse("2027-02-14T00:00:00-06:00");
    const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(giveawayEndpoint);
    function updateEntryState() {
        const closed = Date.now() >= deadline;
        submit.disabled = closed || !configured;
        status.textContent = closed ? "Entries are closed. Thank you for celebrating with us!" : configured ? "" : "Online entries are not open yet.";
    }
    updateEntryState();
    entryForm.addEventListener("submit", async event => {
        event.preventDefault();
        if (!configured || Date.now() >= deadline) { updateEntryState(); return; }
        submit.disabled = true;
        status.textContent = "Sending your entry…";
        try {
            const response = await fetch(giveawayEndpoint, {method: "POST", body: new FormData(entryForm), headers: {Accept: "application/json"}});
            if (!response.ok) throw new Error("Submission failed");
            entryForm.reset();
            status.textContent = "Thank you! Your entry was submitted. Good luck!";
        } catch (error) {
            status.textContent = "We couldn't confirm your entry. Please try again.";
        } finally { submit.disabled = Date.now() >= deadline; }
    });
}
