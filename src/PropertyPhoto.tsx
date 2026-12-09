import { useState } from "react";
import type { Property } from "./properties";
export default function PropertyPhoto({
  property,
  compact = false,
}: {
  property: Property;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return <span className="photo-unavailable">Photo unavailable</span>;
  const image = (
    <img
      src={property.photo}
      alt={`${property.name} exterior`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
  if (compact) return <span className="property-thumbnail">{image}</span>;
  return (
    <figure className="property-photo">
      <a
        href={property.photo}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full photo of ${property.name}`}
      >
        {image}
      </a>
      <figcaption>
        <a href={property.photoSource} target="_blank" rel="noreferrer">
          Photo: Cambridge Housing Authority ↗
        </a>
      </figcaption>
    </figure>
  );
}
