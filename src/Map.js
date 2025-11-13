import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import logoUniRV from './Logo-UniRV.png'; // Importando a logo

// Corrige o problema do ícone padrão com o webpack
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

const uniRVIcon = new L.Icon({
    iconUrl: logoUniRV,
    iconSize: [60, 60], // Tamanho do ícone
    iconAnchor: [30, 60], // Ponto do ícone que corresponderá à localização do marcador
    popupAnchor: [0, -60] // Ponto a partir do qual o popup deve abrir em relação ao iconAnchor
});

function DragController() {
  const map = useMap();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Control') {
        map.dragging.enable();
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Control') {
        map.dragging.disable();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    map.dragging.disable();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      map.dragging.enable();
    };
  }, [map]);

  return null;
}

const Map = () => {
  const position = [-17.786958, -50.961848]; // Coordenadas Corrigidas da Universidade de Rio Verde - Bloco 1

  return (
    <MapContainer 
      center={position} 
      zoom={17} 
      style={{ height: '100vh', width: '100%' }}
      zoomControl={false}
      scrollWheelZoom={false}
      doubleClickZoom={false}
    >
      <div className="map-info">
        Pressione Ctrl para arrastar o mapa
      </div>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={position} icon={uniRVIcon}>
        <Popup>
          Universidade de Rio Verde - Bloco 1
        </Popup>
      </Marker>
      <DragController />
    </MapContainer>
  );
}

export default Map;
