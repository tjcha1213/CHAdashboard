import { useLanguage, translate } from "./i18n";
import { useEffect, useRef, useState } from "react";
import * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { properties } from "./properties";
import type { Property } from "./properties";

type Props = {
  selectedId: string;
  counts?: Record<string, number>;
  onSelect: (id: string) => void;
  single?: boolean;
};
export default function PropertyMap({
  selectedId,
  counts,
  onSelect,
  single = false,
}: Props) {
  const language = useLanguage();
  const t = (text: string) => translate(text, language);
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const callback = useRef(onSelect);
  callback.current = onSelect;
  const [tileError, setTileError] = useState(false);
  const countsKey = JSON.stringify(counts ?? {});
  useEffect(() => {
    if (!container.current) return;
    const map = L.map(container.current, { scrollWheelZoom: false }).setView(
      [42.379, -71.112],
      13,
    );
    mapRef.current = map;
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      },
    ).addTo(map);
    tiles.on("tileerror", () => setTileError(true));
    const resize =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(() => map.invalidateSize());
    resize?.observe(container.current);
    return () => {
      resize?.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const group = L.layerGroup().addTo(map);
    const visible = single
      ? properties.filter((p) => p.id === selectedId)
      : properties;
    const values = JSON.parse(countsKey) as Record<string, number>;
    function drawMarkers() {
      group.clearLayers();
      const clusters: Property[][] = [];
      for (const property of visible) {
        const point = map!.project(
          [property.lat, property.lng],
          map!.getZoom(),
        );
        const near =
          !single && map!.getZoom() < 17
            ? clusters.find((cluster) =>
                cluster.some(
                  (p) =>
                    point.distanceTo(
                      map!.project([p.lat, p.lng], map!.getZoom()),
                    ) < 65,
                ),
              )
            : undefined;
        if (near) near.push(property);
        else clusters.push([property]);
      }
      clusters.forEach((cluster) => {
        if (cluster.length > 1) {
          const bounds = L.latLngBounds(
            cluster.map((p) => [p.lat, p.lng] as L.LatLngTuple),
          );
          const icon = L.divIcon({
            className: "property-cluster-wrapper",
            html: `<span class="property-cluster">${cluster.length}</span>`,
            iconSize: [44, 44],
            iconAnchor: [22, 22],
          });
          const marker = L.marker(bounds.getCenter(), {
            icon,
            title: t(`${cluster.length} properties · Zoom in to see address pins`),
            keyboard: true,
          }).addTo(group);
          const label = document.createElement("div");
          label.className = "property-hover";
          const heading = document.createElement("strong");
          heading.textContent = t(`${cluster.length} properties`);
          label.append(heading);
          for (const property of cluster) {
            const row = document.createElement("span");
            row.textContent = property.name;
            label.append(row);
          }
          const hint = document.createElement("small");
          hint.textContent = t("Click to zoom in and separate the pins.");
          label.append(hint);
          marker.bindTooltip(label, {
            direction: "top",
            className: "property-details-tooltip",
          });
          marker.on("click", () => {
            map!.fitBounds(bounds, {
              padding: [65, 65],
              maxZoom: 17,
              animate: false,
            });
            if (map!.getZoom() < 17)
              map!.setZoom(Math.min(17, map!.getZoom() + 1), {
                animate: false,
              });
          });
          return;
        }
        const p = cluster[0];
        const icon = L.divIcon({
          className: "address-pin-wrapper",
          html: `<svg class="address-pin ${p.id === selectedId ? "selected" : ""}" viewBox="0 0 30 42" aria-hidden="true"><path d="M15 42 C12 35 1 25 1 15 A14 14 0 1 1 29 15 C29 25 18 35 15 42Z" fill="currentColor" stroke="white" stroke-width="1.5"/><circle cx="15" cy="15" r="5" fill="white"/></svg>`,
          iconSize: [30, 42],
          iconAnchor: [15, 42],
          tooltipAnchor: [0, -38],
        });
        const marker = L.marker([p.lat, p.lng], {
          icon,
          title: `${p.name} · ${p.address}`,
          keyboard: true,
        }).addTo(group);
        const label = document.createElement("div");
        label.className = "property-hover";
        const heading = document.createElement("strong");
        heading.textContent = p.name;
        label.append(heading);
        const photo = document.createElement("img");
        photo.src = p.photo;
        photo.alt = t(`${p.name} exterior`);
        photo.className = "property-hover-photo";
        photo.decoding = "async";
        photo.addEventListener("error", () => {
          photo.remove();
          marker.getTooltip()?.update();
        });
        photo.addEventListener("load", () => marker.getTooltip()?.update());
        label.append(photo);
        const credit = document.createElement("small");
        credit.textContent = t("Photo: Cambridge Housing Authority");
        label.append(credit);
        const address = document.createElement("span");
        address.textContent = p.address;
        label.append(address);
        if (p.directoryAddress) {
          const directory = document.createElement("span");
          directory.textContent = t(`CHA listing: ${p.directoryAddress}`);
          label.append(directory);
        }
        if (!single) {
          const count = document.createElement("span");
          count.textContent = t(`${values[p.id] ?? 0} matching application(s)`);
          label.append(count);
        }
        const note = document.createElement("small");
        note.textContent = t(p.locationNote);
        label.append(note);
        const hint = document.createElement("small");
        hint.textContent = single
          ? t("Linked property")
          : t("Click to view linked applications.");
        label.append(hint);
        marker.bindTooltip(label, {
          direction: "auto",
          className: "property-details-tooltip",
          opacity: 1,
        });
        marker.on("click", () => callback.current(p.id));
        {
          const el = marker.getElement();
          el?.addEventListener("focus", () => marker.openTooltip());
          el?.addEventListener("blur", () => marker.closeTooltip());
        }
      });
    }
    drawMarkers();
    map.on("zoomend", drawMarkers);
    return () => {
      map.off("zoomend", drawMarkers);
      group.remove();
    };
  }, [selectedId, single, countsKey, language]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const selected = properties.find((p) => p.id === selectedId);
    if (selected)
      map.setView([selected.lat, selected.lng], Math.max(map.getZoom(), 17), {
        animate: false,
      });
    else
      map.fitBounds(
        properties.map((p) => [p.lat, p.lng] as L.LatLngTuple),
        { padding: [35, 35], animate: false },
      );
  }, [selectedId, single]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.eachLayer((layer) => {
      if (!(layer instanceof L.TileLayer)) return;
      const attribution = `&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ${t("contributors")}`;
      if (layer.options.attribution === attribution) return;
      if (layer.options.attribution) map.attributionControl.removeAttribution(layer.options.attribution);
      layer.options.attribution = attribution;
      map.attributionControl.addAttribution(attribution);
    });
    container.current?.querySelector(".leaflet-control-attribution a[title]")?.removeAttribute("title");
    const controls = container.current?.querySelectorAll<HTMLAnchorElement>(".leaflet-control-zoom a");
    controls?.forEach((control, index) => {
      control.title = t(index === 0 ? "Zoom in" : "Zoom out");
      control.setAttribute("aria-label", control.title);
    });
  }, [language]);
  return (
    <div className="property-map-shell">
      <div
        ref={container}
        className={`property-map ${single ? "single-map" : ""}`}
        role="region"
        aria-label={t("Cambridge CHA property map")}
      />
      {tileError && (
        <p className="helper" role="status">
          {t("Street tiles could not load. Property selection and the address list remain available.")}
        </p>
      )}
    </div>
  );
}
