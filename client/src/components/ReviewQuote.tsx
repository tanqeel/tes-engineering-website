import React from "react";
import type { ApprovedReview } from "@/content/reviews";

type ReviewQuoteProps = {
  review: ApprovedReview;
  className?: string;
  quoteClassName?: string;
  attributionClassName?: string;
  metadataClassName?: string;
  servicesClassName?: string;
  includeServices?: boolean;
};

export default function ReviewQuote({
  review,
  className = "",
  quoteClassName = "",
  attributionClassName = "",
  metadataClassName = "",
  servicesClassName = "",
  includeServices = false,
}: ReviewQuoteProps) {
  return (
    <figure className={className}>
      <blockquote className={quoteClassName}>“{review.quote}”</blockquote>
      <figcaption className={attributionClassName}>
        <span>{review.name}</span>
        {metadataClassName && (
          <span className={metadataClassName}>CLIENT REVIEW</span>
        )}
        {includeServices && (
          <p className={servicesClassName}>{review.services.join(" · ")}</p>
        )}
      </figcaption>
    </figure>
  );
}
