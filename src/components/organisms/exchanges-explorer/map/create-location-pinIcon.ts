interface createLocationPinIconProps {
  L: any;
  isActive: boolean;
}
export const createLocationPinIcon = ({
  L,
  isActive,
}: createLocationPinIconProps) => {
  const size = isActive ? 36 : 28;
  const color = isActive ? "#ff0000" : "#10b981";

  return L.divIcon({
    className: "custom-location-pin",
    html: `
      <svg
        width="${size}"
        height="${size}"
        viewBox="0 0 24 24"
        fill="${color}"
        stroke="#ffffff"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
        style="filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.3));"
      >
        <path d="M12 21s-6-5.35-6-11a6 6 0 1 1 12 0c0 5.65-6 11-6 11z" />
        <circle cx="12" cy="10" r="2.3" fill="#ffffff" stroke="none" />
      </svg>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
  });
};
