
const statusEl = document.getElementById('status');

const map = new maplibregl.Map({
  container: 'map',
  style: 'https://tiles.openfreemap.org/styles/liberty',
  center: [101.6869, 3.139],
  zoom: 12,
  pitch: 0
});

map.addControl(new maplibregl.NavigationControl(), 'top-right');

map.on('load', () => {
  statusEl.textContent = 'TS MAP berjaya dimuatkan!';
  add3DBuildings();
});

function add3DBuildings() {
  try {
    map.addLayer({
      id: 'ts-3d-buildings',
      source: 'openmaptiles',
      'source-layer': 'building',
      type: 'fill-extrusion',
      minzoom: 14,
      paint: {
        'fill-extrusion-color': '#9aa8b8',
        'fill-extrusion-height': [
          'coalesce', ['get', 'render_height'], 8
        ],
        'fill-extrusion-base': [
          'coalesce', ['get', 'render_min_height'], 0
        ],
        'fill-extrusion-opacity': 0.75
      }
    });
  } catch (e) {
    console.log(e);
  }
}

document.getElementById('toggle3d').onclick = () => {
  const pitch = map.getPitch();
  map.easeTo({
    pitch: pitch > 0 ? 0 : 60,
    zoom: Math.max(map.getZoom(), 15)
  });
};

document.getElementById('locate').onclick = () => {
  navigator.geolocation.getCurrentPosition(
    position => {
      const coords = [
        position.coords.longitude,
        position.coords.latitude
      ];

      map.flyTo({ center: coords, zoom: 16 });

      new maplibregl.Marker({ color: 'green' })
        .setLngLat(coords)
        .addTo(map);

      statusEl.textContent = 'Lokasi anda dijumpai!';
    },
    () => {
      statusEl.textContent = 'GPS gagal. Benarkan akses lokasi.';
    },
    { enableHighAccuracy: true }
  );
};

async function searchPlace(query) {
  const url =
    'https://nominatim.openstreetmap.org/search?format=jsonv2&q=' +
    encodeURIComponent(query);

  const response = await fetch(url);
  const data = await response.json();

  if (!data.length) throw new Error('Tempat tidak dijumpai');

  return [
    Number(data[0].lon),
    Number(data[0].lat)
  ];
}

document.getElementById('find').onclick = async () => {
  try {
    const query = document.getElementById('search').value;
    statusEl.textContent = 'Sedang mencari...';

    const coords = await searchPlace(query);

    map.flyTo({ center: coords, zoom: 15 });

    new maplibregl.Marker()
      .setLngLat(coords)
      .addTo(map);

    statusEl.textContent = 'Lokasi dijumpai!';
  } catch (error) {
    statusEl.textContent = error.message;
  }
};

document.getElementById('route').onclick = async () => {
  try {
    const destination =
      document.getElementById('destination').value;

    const end = await searchPlace(destination);
    const start = map.getCenter();

    const url =
      `https://router.project-osrm.org/route/v1/driving/` +
      `${start.lng},${start.lat};${end[0]},${end[1]}` +
      '?overview=full&geometries=geojson';

    const response = await fetch(url);
    const data = await response.json();

    if (!data.routes.length) throw new Error('Laluan tiada');

    const route = data.routes[0];

    if (map.getSource('ts-route')) {
      map.getSource('ts-route').setData(route.geometry);
    } else {
      map.addSource('ts-route', {
        type: 'geojson',
        data: route.geometry
      });

      map.addLayer({
        id: 'ts-route-line',
        type: 'line',
        source: 'ts-route',
        paint: {
          'line-color': '#1677ff',
          'line-width': 5
        }
      });
    }

    statusEl.textContent =
      `Jarak: ${(route.distance / 1000).toFixed(1)} km | ` +
      `Masa: ${Math.round(route.duration / 60)} minit`;

  } catch (error) {
    statusEl.textContent = error.message;
  }
};

document.querySelectorAll('[data-report]').forEach(button => {
  button.onclick = () => {
    const coords = map.getCenter();

    new maplibregl.Marker({ color: 'orange' })
      .setLngLat(coords)
      .setPopup(
        new maplibregl.Popup().setText(button.dataset.report)
      )
      .addTo(map);

    statusEl.textContent = 'Laporan ditambah!';
  };
});
