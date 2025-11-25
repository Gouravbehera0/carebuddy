import React, { useMemo, useState } from "react";
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from "@react-google-maps/api";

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
  mapContainerStyle?: React.CSSProperties;
}

const defaultStyle: React.CSSProperties = { width: "100%", height: "450px", borderRadius: 8 };

export default function SiteGoogleMap({ center = { lat: 20.5937, lng: 78.9629 }, zoom = 12, markers = [], mapContainerStyle }: Props) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || "",
  });

  const [active, setActive] = useState<ProviderMarker | null>(null);

  const containerStyle = mapContainerStyle ?? defaultStyle;

  const initialCenter = useMemo(() => center, [center]);

  if (!apiKey) {
    return (
      <div className="p-4 bg-yellow-50 text-yellow-800 rounded">
        Google Maps API key not found. Set `VITE_GOOGLE_MAPS_API_KEY` in your environment.
      </div>
    );
  }

  if (loadError) {
    return <div className="p-4 bg-red-50 text-red-800 rounded">Failed to load Google Maps SDK.</div>;
  }

  if (!isLoaded) return <div className="p-4">Loading map…</div>;

  return (
    <div>
      <GoogleMap mapContainerStyle={containerStyle} center={initialCenter} zoom={zoom}>
        {markers.map((m) => (
          <Marker key={m.id} position={m.position} onClick={() => setActive(m)} />
        ))}

        {active && (
          <InfoWindow position={active.position} onCloseClick={() => setActive(null)}>
            <div style={{ maxWidth: 220 }}>
              <h4 className="font-semibold">{active.name}</h4>
              {active.type && <p className="text-sm text-muted-foreground">{active.type}</p>}
              {active.address && <p className="text-xs text-muted-foreground">{active.address}</p>}
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}
