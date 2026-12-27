export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_PHOTOS = 3;
export const MAX_PHOTO_MB = 5;

/** Returns why the chosen files cannot be used, or "" if they can. */
export function photoProblem(files) {
  if (files.length > MAX_PHOTOS) return `Choose up to ${MAX_PHOTOS} photos.`;
  if (files.some((file) => !PHOTO_TYPES.includes(file.type))) return "Photos must be JPG, PNG or WebP.";
  if (files.some((file) => file.size > MAX_PHOTO_MB * 1024 * 1024)) return `Each photo must be under ${MAX_PHOTO_MB} MB.`;
  return "";
}

const localDate = (date) => new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

/** `values` are form entries; returns { fieldName: message }, in form order. */
export function validateEnquiry(values, variant) {
  const get = (name) => String(values[name] ?? "").trim();
  const errors = {};
  const phone = get("phone");
  const email = get("email");

  if (!get("name")) errors.name = "Enter your full name.";
  if (!phone && !email) errors.phone = "Enter a phone number or an email address.";
  else if (phone && (phone.replace(/\D/g, "").length < 7 || /[^\d\s()+-]/.test(phone))) errors.phone = "Enter a valid phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";

  if (variant === "quote") {
    if (get("propertyType") === "commercial" && !get("company")) errors.company = "Enter your company name.";
    if (!get("service")) errors.service = "Choose a service.";
    if (!get("postcode")) errors.postcode = "Enter your location or postcode.";
    if (get("date") && get("date") < localDate(new Date())) errors.date = "Choose today or a later date.";
    if (!get("message")) errors.message = "Describe the problem.";
  } else if (!get("message")) {
    errors.message = "Enter your message.";
  }

  if (!values.privacy) errors.privacy = "Please confirm you have read the privacy notice.";
  return errors;
}
