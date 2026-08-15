import React, { useEffect, useRef } from 'react';
import { LocationData } from '../../types';
import type * as Leaflet from 'leaflet';

interface MapProps {
  location: LocationData;
  height?: string;
  isEmergency?: boolean;
  responderLocation?: LocationData | null;
  interactive?: boolean;
}

export const MapContainer: React.FC<MapProps> = ({
  location,
  height = '320px',
  isEmergency = false,
  responderLocation = null,
  interactive = true,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<Leaflet.Map | null>(null);
  const markerRef = useRef<Leaflet.Marker | null>(null);
  const responderMarkerRef = useRef<Leaflet.Marker | null>(null);
  const polylineRef = useRef<Leaflet.Polyline | null>(null);

  useEffect(() => {
    if (!mapRef.current || typeof window === 'undefined') return;

    let isMounted = true;

    const initMap = async () => {
      const leaflet = await import('leaflet');
      if (!isMounted || !mapRef.current) return;

      if (!mapInstanceRef.current) {
      // Initialize map
      mapInstanceRef.current = leaflet.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView([location.latitude, location.longitude], 16);

      // Add OSM Light tiles
      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);

      // Add attribution manually so it's small
      leaflet.control.attribution({ prefix: false }).addTo(mapInstanceRef.current);

      // User Marker (Red if emergency, else Blue)
      const userMarkerColor = isEmergency ? '#DC2626' : '#3B82F6';
      const userMarkerGlow = isEmergency ? 'rgba(220,38,38,0.4)' : 'rgba(59,130,246,0.4)';
      const userMarkerPulse = isEmergency ? 'rgba(220,38,38,0.15)' : 'rgba(59,130,246,0.15)';

      const pulseIcon = leaflet.divIcon({
        className: 'custom-pulse-marker',
        html: `
          <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
            <div style="
              position: absolute;
              width: 100%;
              height: 100%;
              background-color: ${userMarkerPulse};
              border-radius: 50%;
              animation: mapPulse 2s infinite;
            "></div>
            <div style="
              width: 40px;
              height: 40px;
              background-color: ${userMarkerColor};
              border: 3px solid #FFFFFF;
              border-radius: 50%;
              box-shadow: 0 2px 8px ${userMarkerGlow};
              z-index: 10;
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" viewBox="0 0 256 256"><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"></path></svg>
            </div>
            ${isEmergency ? `
              <div style="position: absolute; bottom: -24px; white-space: nowrap; font-size: 11px; font-weight: 700; background: rgba(0,0,0,0.7); color: white; padding: 2px 8px; border-radius: 999px;">
                Mama Ngozi
              </div>
            ` : ''}
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      markerRef.current = leaflet.marker([location.latitude, location.longitude], {
        icon: pulseIcon,
      }).addTo(mapInstanceRef.current);

    } else {
      // Update location
      if (markerRef.current) {
        markerRef.current.setLatLng([location.latitude, location.longitude]);
      }
      if (!responderLocation) {
        mapInstanceRef.current.setView([location.latitude, location.longitude], 16);
      }
    }

    // Handle Responder Location
    if (responderLocation && mapInstanceRef.current) {
      if (!responderMarkerRef.current) {
        const responderIcon = leaflet.divIcon({
          className: 'responder-marker',
          html: `
            <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
              <div style="
                position: absolute;
                width: 100%;
                height: 100%;
                background-color: rgba(59, 130, 246, 0.15);
                border-radius: 50%;
                animation: mapPulse 2s infinite;
              "></div>
              <div style="
                width: 40px;
                height: 40px;
                background-color: #3B82F6;
                border: 3px solid #FFFFFF;
                border-radius: 50%;
                box-shadow: 0 2px 8px rgba(59,130,246,0.4);
                z-index: 11;
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" viewBox="0 0 256 256"><path d="M240,112H224V96a16,16,0,0,0-16-16H180.4L156.68,44.36A15.9,15.9,0,0,0,143,36H64A16,16,0,0,0,48,52V112H32a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16H45.24a32,32,0,0,0,61.52,0h58.48a32,32,0,0,0,61.52,0H240a16,16,0,0,0,16-16V128A16,16,0,0,0,240,112ZM143,52l20.57,30.86A16,16,0,0,0,176.92,96H208v16H64V52Zm-67,148a16,16,0,1,1,16-16A16,16,0,0,1,76,200Zm120,0a16,16,0,1,1,16-16A16,16,0,0,1,196,200Zm44-32H226.76a32,32,0,0,0-61.52,0H106.76a32,32,0,0,0-61.52,0H32V128H240v40Z"></path></svg>
              </div>
              <div style="position: absolute; bottom: -24px; white-space: nowrap; font-size: 11px; font-weight: 700; background: rgba(59,130,246,0.9); color: white; padding: 2px 8px; border-radius: 999px;">
                Responder
              </div>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });

        responderMarkerRef.current = leaflet.marker([responderLocation.latitude, responderLocation.longitude], {
          icon: responderIcon,
        }).addTo(mapInstanceRef.current);
      } else {
        responderMarkerRef.current.setLatLng([responderLocation.latitude, responderLocation.longitude]);
      }

      // Draw polyline
      if (!polylineRef.current) {
        polylineRef.current = leaflet.polyline(
          [
            [location.latitude, location.longitude],
            [responderLocation.latitude, responderLocation.longitude],
          ],
          { color: '#3B82F6', weight: 3, opacity: 0.8, dashArray: '8, 6' }
        ).addTo(mapInstanceRef.current);
      } else {
        polylineRef.current.setLatLngs([
          [location.latitude, location.longitude],
          [responderLocation.latitude, responderLocation.longitude],
        ]);
      }

      // Fit bounds to show both pins
      const bounds = leaflet.latLngBounds([
        [location.latitude, location.longitude],
        [responderLocation.latitude, responderLocation.longitude]
      ]);
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
    };

    initMap();

    return () => {
      isMounted = false;
    };
  }, [location, responderLocation, isEmergency]);

  return (
    <>
      <div
        ref={mapRef}
        style={{
          width: '100%',
          height,
          borderRadius: '16px',
          border: '1px solid #E9ECEF',
          zIndex: 1, // Ensure leaflet doesn't overlap header
        }}
      />
      <style>
        {`
          @keyframes mapPulse {
            0% { transform: scale(0.5); opacity: 1; }
            100% { transform: scale(1.5); opacity: 0; }
          }
          .leaflet-container {
            font-family: inherit;
          }
          .leaflet-control-attribution {
            font-size: 10px !important;
            opacity: 0.6;
          }
        `}
      </style>
    </>
  );
};
