"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { EnquiryForm } from "./enquiry-form";

function ReadType({ onType }) {
  const type = useSearchParams().get("type") === "commercial" ? "commercial" : "residential";
  useEffect(() => onType(type), [type, onType]);
  return null;
}

/** Lets links such as /get-a-quote?type=commercial preselect the property type. */
export function QuoteForm(props) {
  const [linkType, setLinkType] = useState("residential");
  return (
    <>
      {/* Only the reading of the address waits. The form is never swapped out, so nothing typed is lost. */}
      <Suspense>
        <ReadType onType={setLinkType} />
      </Suspense>
      <EnquiryForm {...props} variant="quote" initialType={linkType} />
    </>
  );
}
