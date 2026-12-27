import { expect, test } from "@playwright/test";
import { MAX_PHOTOS, MAX_PHOTO_MB, photoProblem, validateEnquiry } from "../src/lib/validate-enquiry";

const quote = {
  name: "Sam Carter", phone: "0161 496 0123", email: "", propertyType: "residential",
  service: "other", postcode: "M1 1AA", date: "", message: "Leak under the sink", privacy: "on",
};
const errorsFor = (changes, variant = "quote") => Object.keys(validateEnquiry({ ...quote, ...changes }, variant));

test("accepts a complete enquiry with either a phone number or an email", () => {
  expect(errorsFor({})).toEqual([]);
  expect(errorsFor({ phone: "", email: "sam@example.com" })).toEqual([]);
});

test("reports every missing quote field in form order", () => {
  expect(Object.keys(validateEnquiry({}, "quote"))).toEqual(["name", "phone", "service", "postcode", "message", "privacy"]);
});

test("rejects bad phone numbers, emails and past dates", () => {
  expect(errorsFor({ phone: "12345" })).toEqual(["phone"]);
  expect(errorsFor({ phone: "call me 0161496" })).toEqual(["phone"]);
  expect(errorsFor({ email: "sam@example" })).toEqual(["email"]);
  expect(errorsFor({ date: "2000-01-01" })).toEqual(["date"]);
  expect(errorsFor({ name: "   " })).toEqual(["name"]);
});

test("needs a company name for commercial quotes only", () => {
  expect(errorsFor({ propertyType: "commercial" })).toEqual(["company"]);
  expect(errorsFor({ propertyType: "commercial", company: "Cafe Ltd" })).toEqual([]);
});

test("contact form needs only name, a way to reply, message and privacy", () => {
  expect(errorsFor({ service: "", postcode: "" }, "contact")).toEqual([]);
});

test("limits photo count, type and size", () => {
  const photo = (type = "image/jpeg", size = 1000) => ({ type, size });
  expect(photoProblem([photo()])).toBe("");
  expect(photoProblem(Array(MAX_PHOTOS + 1).fill(photo()))).toContain("up to");
  expect(photoProblem([photo("application/pdf")])).toContain("JPG");
  expect(photoProblem([photo("image/png", MAX_PHOTO_MB * 1024 * 1024 + 1)])).toContain("under");
});
