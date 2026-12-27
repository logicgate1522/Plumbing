/** Loaded on first use so pages do not carry SweetAlert until it is needed. */
async function fire(options) {
  const { default: Swal } = await import("sweetalert2");
  return Swal.fire({
    buttonsStyling: false,
    customClass: { popup: "swal-premium", confirmButton: "btn btn-primary min-w-40" },
    ...options,
  });
}

export function showSuccess({ name, demo }) {
  return fire({
    icon: "success",
    title: `Thank you, ${name}!`,
    text: "Your enquiry has been submitted. This is not a confirmed booking: any appointment is confirmed with you first.",
    footer: demo ? "Demonstration site: nothing was sent or stored." : undefined,
    confirmButtonText: "Done",
  });
}

export function showFailure(phone) {
  return fire({
    icon: "error",
    title: "We could not send that",
    text: `Please call us on ${phone}. Your details are still in the form.`,
    confirmButtonText: "Close",
  });
}
