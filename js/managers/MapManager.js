// Display landmarks on the map


export default class MapManager {

    constructor(containerId) {
        this.containerId = containerId;
        this.map = null;
        this.markerLayer = null;
    }

    initialize() {
        // lat and long of the center of New York City
        const nycCenter = [40.7128, -74.0060];
        const initialZoom = 11;

        // Create the Leaflet map
        this.map = L.map(this.containerId)
            .setView(nycCenter, initialZoom);       // Set the starting coordinates and zoom level to the center of New York City

        // Add OpenStreetMap tiles
        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution:
                    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
        ).addTo(this.map);

        // Create a separate layer for landmark markers
        this.markerLayer = L.layerGroup().addTo(this.map);
    }

    // Display a single landmark marker
    addLandmarkMarker(landmark, onSelect) {

        const marker = L.marker(            // L.marker() creates a geographic marker, taking in the landmark coords parameter
            landmark.getCoordinates()
        );

        // Create safe popup content
        const popupContent = document.createElement("div");

        const heading = document.createElement("strong");
        heading.textContent = landmark.name;

        const description = document.createElement("p");
        description.textContent = landmark.description || "";

        popupContent.append(heading, description);

        marker.bindPopup(popupContent);       // Attach a popup to a marker

        // Notify the application when a landmark is selected
        marker.on("click", () => {
            onSelect(landmark);
        });

        marker.addTo(this.markerLayer);
    }

    // Display all retrieved landmarks
    displayLandmarks(landmarks, onSelect) {

        this.clearMarkers();

        landmarks.forEach(landmark => {
            this.addLandmarkMarker(landmark, onSelect);
        });
    }

    // Remove existing landmark markers
    clearMarkers() {
        this.markerLayer.clearLayers();
    }
}