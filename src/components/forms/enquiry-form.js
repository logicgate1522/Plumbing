"use client";

import { ImagePlus, Loader2, Send, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { showFailure, showSuccess } from "@/lib/alerts";
import { submitForm } from "@/lib/submit-form";
import { MAX_PHOTOS, MAX_PHOTO_MB, PHOTO_TYPES, photoProblem, validateEnquiry } from "@/lib/validate-enquiry";

function Field({ name, label, hint, error, className = "", as: Control = "input", children, ...props }) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");

  return (
    <div className={className}>
      <label htmlFor={name} className="font-semibold">{label}</label>
      <Control
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className="field aria-invalid:border-red-600"
        {...props}
      >
        {children}
      </Control>
      {hint && <p id={`${name}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}
      {error && <p id={`${name}-error`} className="mt-1 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

function Photos({ photos, onChange, error }) {
  return (
    <div className="sm:col-span-2">
      <p className="font-semibold">Photos (optional)</p>
      <label className="mt-1 flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-primary-line p-6 text-center focus-within:outline-3 focus-within:outline-primary hover:bg-primary-soft">
        <ImagePlus aria-hidden className="size-7 text-primary" />
        <span className="text-sm text-muted">
          Up to {MAX_PHOTOS} JPG, PNG or WebP images, {MAX_PHOTO_MB} MB each
        </span>
        <input
          type="file"
          multiple
          accept={PHOTO_TYPES.join(",")}
          aria-label="Add photos"
          className="sr-only"
          onChange={(event) => {
            onChange([...event.target.files]);
            event.target.value = "";
          }}
        />
      </label>
      {error && <p role="alert" className="mt-1 text-sm font-semibold text-red-700">{error}</p>}
      {photos.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {photos.map((photo, index) => (
            <li key={photo.url} className="relative">
              <Image src={photo.url} alt={photo.file.name} width={96} height={96} unoptimized className="size-24 rounded-xl object-cover" />
              <button
                type="button"
                aria-label={`Remove ${photo.file.name}`}
                onClick={() => onChange(photos.filter((_, i) => i !== index).map((item) => item.file), true)}
                className="absolute -right-2 -top-2 inline-flex size-7 items-center justify-center rounded-full bg-slate-900 text-white"
              >
                <X aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const noChanges = () => () => {};

/** `variant` is "quote" or "contact". */
export function EnquiryForm({ variant, demo, phone, services = [], initialType = "residential" }) {
  const quote = variant === "quote";
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [type, setType] = useState(initialType);
  const [linked, setLinked] = useState(initialType);
  if (linked !== initialType) {
    setLinked(initialType);
    setType(initialType);
  }
  // False in the page as served. Sending before the scripts run would reload it with the details in the address.
  const ready = useSyncExternalStore(noChanges, () => true, () => false);
  const [photos, setPhotos] = useState([]);
  const [photoError, setPhotoError] = useState("");
  const latest = useRef(photos);

  // Preview addresses hold the file in memory until released.
  useEffect(() => {
    latest.current = photos;
  }, [photos]);
  useEffect(() => () => latest.current.forEach((photo) => URL.revokeObjectURL(photo.url)), []);

  /** Adds newly chosen files, or replaces the list when removing one. */
  const changePhotos = (files, replace = false) => {
    const next = replace ? files : [...photos.map((photo) => photo.file), ...files];
    const problem = photoProblem(next);
    setPhotoError(problem);
    if (problem) return;
    photos.forEach((photo) => URL.revokeObjectURL(photo.url));
    setPhotos(next.map((file) => ({ file, url: URL.createObjectURL(file) })));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const found = validateEnquiry(values, variant);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.elements[first].focus();
      return;
    }

    setSending(true);
    try {
      await submitForm({ ...values, photos: photos.map((photo) => photo.file) }, { demo });
    } catch {
      setSending(false);
      await showFailure(phone);
      return;
    }
    form.reset();
    setType("residential");
    changePhotos([], true);
    setSending(false);
    await showSuccess({ name: values.name.trim().split(/\s+/)[0], demo });
  };

  /** Clears a field's error as soon as the visitor edits it. */
  const onChange = (event) => {
    const { name } = event.target;
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest);
  };

  return (
    <form noValidate onSubmit={onSubmit} onChange={onChange} className="grid gap-5 sm:grid-cols-2">
      <Field name="name" label="Full name" autoComplete="name" error={errors.name} className="sm:col-span-2" />
      <Field name="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} hint="Give a phone number or an email." />
      <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />

      {quote && (
        <>
          <Field as="select" name="propertyType" label="Property type" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </Field>
          <Field as="select" name="service" label="Service" defaultValue="" error={errors.service}>
            <option value="" disabled>Choose a service</option>
            {services.map((service) => <option key={service.value} value={service.value}>{service.label}</option>)}
            <option value="other">Something else or not sure</option>
          </Field>
          {type === "commercial" && (
            <Field name="company" label="Company name" autoComplete="organization" error={errors.company} className="sm:col-span-2" />
          )}
          <Field name="postcode" label="Location or postcode" autoComplete="postal-code" error={errors.postcode} />
          <Field name="date" label="Preferred date (optional)" type="date" error={errors.date} hint="A preference, not a confirmed appointment." />
        </>
      )}

      <Field
        as="textarea"
        name="message"
        label={quote ? "Describe the problem" : "Message"}
        rows={5}
        error={errors.message}
        className="sm:col-span-2"
      />

      {quote && <Photos photos={photos} onChange={changePhotos} error={photoError} />}

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="privacy"
            aria-invalid={errors.privacy ? true : undefined}
            aria-describedby={errors.privacy ? "privacy-error" : undefined}
            className="mt-1 size-5 accent-primary"
          />
          <span className="text-sm">
            I have read the <Link href="/privacy-policy" target="_blank" className="font-bold text-primary underline">privacy policy</Link> and
            agree to be contacted about this enquiry.
          </span>
        </label>
        {errors.privacy && <p id="privacy-error" className="mt-1 text-sm font-semibold text-red-700">{errors.privacy}</p>}
      </div>

      <button type="submit" disabled={!ready || sending} className="btn btn-primary text-base disabled:opacity-70 sm:col-span-2 sm:justify-self-start">
        {sending ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Send aria-hidden className="size-5" />}
        {sending ? "Sending…" : quote ? "Request a Quote" : "Send message"}
      </button>
    </form>
  );
}
