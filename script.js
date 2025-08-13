const map = L.map('map').setView([29.5, 77.0], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

fetch('tourist.json')
    .then(res => res.json())
    .then(data => {
        const geoLayer = L.geoJSON(data, {
            onEachFeature: (feature, layer) => {
                const name = feature.properties.name;
                const imageUrl = feature.properties.image
                const popupContent = `
          <h3>${name}</h3>
          <img src="${imageUrl}" width="300" alt="${name}" />
        `;
                layer.bindPopup(popupContent);
                layer.bindTooltip(name);
                addToSidebar(name, layer);
            },
            pointToLayer: (feature, latlng) => {
                return L.marker(latlng, {
                    color: "#000",
                });
            }
        }).addTo(map);
    });

function addToSidebar(name, layer) {
    const li = document.createElement('li');
    li.textContent = name;
    li.addEventListener('click', () => {
         setTimeout(() => {
       map.flyTo(layer.getLatLng(), 12);
        
        layer.openPopup();
    },1000);
})
    document.getElementById('location-list-north').appendChild(li);
};