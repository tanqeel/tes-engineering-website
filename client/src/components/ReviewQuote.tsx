import React from "react";
import type { ApprovedReview } from "@/content/reviews";

type ReviewQuoteProps = {
  review: ApprovedReview;
  className?: string;
  quoteClassName?: string;
  attributionClassName?: string;
  metadataClassName?: string;
  servicesClassName?: string;
  includeLocation?: boolean;
  includeServices?: boolean;
};

export default function ReviewQuote({
  review,
  className = "",
  quoteClassName = "",
  attributionClassName = "",
  metadataClassName = "",
  servicesClassName = "",
  includeLocation = true,
  includeServices = false,
}: ReviewQuoteProps) {
  const descriptor = [
    review.descriptor,
    includeLocation ? review.location : null,
  ]
    .filter(Boolean)
    .join(" · ")
    .toUpperCase();

  return (
    <figure className={className}>
      <blockquote className={quoteClassName}>“{review.quote}”</blockquote>
      <figcaption className={attributionClassName}>
        <span>{review.name}</span>
        {descriptor && <span className={metadataClassName}>{descriptor}</span>}
        {includeServices && (
          <p className={servicesClassName}>{review.services.join(" · ")}</p>
        )}
      </figcaption>
    </figure>
  );
}
