"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { EnquiryForm } from "./enquiry-form";

function FromLink(props) {
  const params = useSearchParams();
  const service = params.get("type") === "commercial" ? "commercial" : "residential";
  return <EnquiryForm key={service} {...props} variant="quote" initialType={service} />;
}

/** Lets links such as /get-a-quote?type=commercial preselect the property type. */
export function QuoteForm(props) {
  return (
    <Suspense fallback={<EnquiryForm {...props} variant="quote" />}>
      <FromLink {...props} />
    </Suspense>
  );
}
