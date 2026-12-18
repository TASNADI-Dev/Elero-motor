// Contact form consent rules: the main consent text follows the chosen purpose, and phone marketing needs a phone number.
const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
const purpose = form?.querySelector<HTMLSelectElement>("#purpose");
const consent = form?.querySelector<HTMLInputElement>("#consent");
const consentTexts = form?.querySelectorAll<HTMLElement>("[data-consent-text]");
const phone = form?.querySelector<HTMLInputElement>("input[type=tel]");
const phoneConsent = form?.querySelector<HTMLInputElement>("[data-consent-phone]");

// A different purpose is a different consent, so the box is unticked whenever the text changes.
const syncConsentText = (resetConsent: boolean) => {
	if (!purpose) return;
	consentTexts?.forEach((text) => {
		text.hidden = text.dataset.consentText !== purpose.value;
	});
	if (resetConsent && consent) consent.checked = false;
};

const syncPhoneConsent = () => {
	if (!phone || !phoneConsent) return;
	const hasPhone = phone.value.trim() !== "";
	phoneConsent.disabled = !hasPhone;
	if (!hasPhone) phoneConsent.checked = false;
};

purpose?.addEventListener("change", () => syncConsentText(true));
phone?.addEventListener("input", syncPhoneConsent);
syncConsentText(false);
syncPhoneConsent();
