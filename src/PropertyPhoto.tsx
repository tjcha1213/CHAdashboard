import { useLanguage, translate } from "./i18n";
import { useState } from "react";
import type { Property } from "./properties";
export default function PropertyPhoto({
  property,
  compact = false,
}: {
  property: Property;
  compact?: boolean;
}) {
  const language = useLanguage();
  const t = (text: string) => translate(text, language);
  const [failed, setFailed] = useState(false);
  if (failed)
    return <span className="photo-unavailable">{t("Photo unavailable")}</span>;
  const image = (
    <img
      src={property.photo}
      alt={t(`${property.name} exterior`)}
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
        aria-label={t(`Open full photo of ${property.name}`)}
      >
        {image}
      </a>
      <figcaption>
        <a href={property.photoSource} target="_blank" rel="noreferrer">
          {t("Photo: Cambridge Housing Authority ↗")}
        </a>
      </figcaption>
    </figure>
  );
}
