import { useEffect, useRef, useState } from "react";
import * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { properties } from "./properties";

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
    visible.forEach((p) => {
      const count = values[p.id] ?? 0;
      const icon = L.divIcon({
        className: "property-marker-wrapper",
        html: `<span class="property-marker ${p.id === selectedId ? "selected" : ""}">${single ? "●" : count}</span>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });
      const marker = L.marker([p.lat, p.lng], {
        icon,
        title: `${p.name}${single ? "" : `: ${count} matching applications`}`,
        keyboard: true,
      }).addTo(group);
      const label = document.createElement("span");
      label.textContent = p.name;
      marker.bindTooltip(label).on("click", () => callback.current(p.id));
    });
    return () => {
      group.remove();
    };
  }, [selectedId, single, countsKey]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const selected = properties.find((p) => p.id === selectedId);
    if (selected)
      map.setView([selected.lat, selected.lng], single ? 15 : 14, {
        animate: false,
      });
    else
      map.fitBounds(
        properties.map((p) => [p.lat, p.lng] as L.LatLngTuple),
        { padding: [35, 35], animate: false },
      );
  }, [selectedId, single]);
  return (
    <div className="property-map-shell">
      <div
        ref={container}
        className={`property-map ${single ? "single-map" : ""}`}
        role="region"
        aria-label="Cambridge CHA property map"
      />
      {tileError && (
        <p className="helper" role="status">
          Street tiles could not load. Property selection and the address list
          remain available.
        </p>
      )}
    </div>
  );
}
