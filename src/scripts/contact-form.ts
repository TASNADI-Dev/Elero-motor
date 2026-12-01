// Sends the contact form to Static Forms in the background, then swaps it for a thank-you message or shows an error.
const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
const success = document.querySelector<HTMLElement>("[data-contact-success]");
const error = form?.querySelector<HTMLElement>("[data-contact-error]");
const submit = form?.querySelector<HTMLButtonElement>("button[type=submit]");
const spinner = form?.querySelector<HTMLElement>("[data-contact-spinner]");
const status = form?.querySelector<HTMLElement>("[data-contact-status]");

form?.addEventListener("submit", async (event) => {
	event.preventDefault();
	if (!success || !submit) return;

	const data = new FormData(form);
	// Static Forms uses "replyTo" as the reply address, so the visitor's e-mail can keep its Hungarian field name.
	data.set("replyTo", String(data.get("E-mail-cím") ?? ""));

	error?.setAttribute("hidden", "");
	submit.disabled = true;
	spinner?.removeAttribute("hidden");
	if (status) status.textContent = "Küldés folyamatban…";

	try {
		const response = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
		const result = await response.json();
		if (!result.success) throw new Error(result.error);
		form.hidden = true;
		success.hidden = false;
		success.focus();
	} catch {
		error?.removeAttribute("hidden");
		submit.disabled = false;
	} finally {
		spinner?.setAttribute("hidden", "");
		if (status) status.textContent = "";
	}
});
