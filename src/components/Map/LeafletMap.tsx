import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type LatLng = { lat: number; lng: number };

interface ProviderMarker {
  id: string;
  name: string;
  position: LatLng;
  address?: string;
  type?: string;
}

interface Props {
  center?: LatLng;
  zoom?: number;
  markers?: ProviderMarker[];
  mapStyle?: React.CSSProperties;
}

// Use CDN marker icons to avoid bundler image issues
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function Recenter({ center }: { center: LatLng }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView([center.lat, center.lng]);
  }, [center, map]);
  return null;
}

export default function LeafletMap({ center = { lat: 20.5937, lng: 78.9629 }, zoom = 12, markers = [], mapStyle }: Props) {
  const style = mapStyle ?? { width: "100%", height: "450px", borderRadius: 8 };

  return (
    <div>
      <MapContainer center={[center.lat, center.lng]} zoom={zoom} style={style} scrollWheelZoom={true}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
        <Recenter center={center} />
        {markers.map((m) => (
          <Marker key={m.id} position={[m.position.lat, m.position.lng]}>
            <Popup>
              <div style={{ maxWidth: 220 }}>
                <h4 className="font-semibold">{m.name}</h4>
                {m.type && <p className="text-sm text-muted-foreground">{m.type}</p>}
                {m.address && <p className="text-xs text-muted-foreground">{m.address}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
