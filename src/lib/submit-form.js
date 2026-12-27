/**
 * The single exit point for every form. Connect the backend here.
 *
 * Nothing is sent or stored yet. The demo pretends to succeed. A live site
 * must not, or visitors would believe their enquiry had reached the business.
 */
export async function submitForm(values, { demo }) {
  await new Promise((resolve) => setTimeout(resolve, 700));
  if (!demo) throw new Error("Form delivery is not connected.");
}
