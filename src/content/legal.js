/**
 * Editable templates. They are a starting point, not legal advice: each client,
 * or their adviser, must review them before publication.
 * {business}, {email}, {phone} and {address} are filled from the site config.
 */
export const legal = {
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "2026-12-27",
    sections: [
      { heading: "Who we are", paragraphs: ["{business} is responsible for the personal information you give us. Contact us at {email}, on {phone} or at {address}."] },
      { heading: "What we collect", paragraphs: ["When you send an enquiry we ask for your name, a phone number or email address, your location or postcode, details of the work and any photos you choose to add."] },
      { heading: "Why we use it", paragraphs: ["We use it to reply to your enquiry, prepare a quotation, arrange and carry out work and keep the records the law requires."] },
      { heading: "Sharing", paragraphs: ["We share information only with those who help us provide the service, or where the law requires it. We do not sell it."] },
      { heading: "How long we keep it", paragraphs: ["Sample: state the client's retention periods for enquiries and job records."] },
      { heading: "Your rights", paragraphs: ["Depending on where you live, you may ask to see, correct or delete your information, or object to how it is used. You may also complain to your data protection authority."] },
      { heading: "Cookies and browser storage", paragraphs: ["Sample: list the cookies, analytics and maps the live site uses. The demonstration toolbar saves your colour and font choice in your own browser."] },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    updated: "2026-12-27",
    sections: [
      { heading: "About these terms", paragraphs: ["These terms apply to your use of this website and to enquiries made through it. The website is provided by {business}."] },
      { heading: "Website information", paragraphs: ["Information and articles here are general guidance and are not a substitute for an assessment of your property."] },
      { heading: "Enquiries and appointments", paragraphs: ["Sending an enquiry does not create a contract or a booking. An appointment is confirmed only when we agree it with you."] },
      { heading: "Quotations", paragraphs: ["The scope and price of work are set out in a quotation for you to approve before work begins."] },
      { heading: "Payment", paragraphs: ["Sample: state the client's payment methods, deposits and due dates."] },
      { heading: "Guarantees and liability", paragraphs: ["Sample: state the client's guarantee terms and any limits permitted by law. Nothing here affects your statutory rights."] },
      { heading: "Contact", paragraphs: ["Questions about these terms can be sent to {email}."] },
    ],
  },
};
