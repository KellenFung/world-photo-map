// code for the map in the submission form 


export default class SubmissionMapManager {
    constructor(containerId, onLocationSelect) {
        this.containerId = containerId;
        this.onLocationSelect = onLocationSelect;

        this.map = null;
        this.marker = null;
    }

    // Initialize the map
    initialize() {
        this.map = L.map(this.containerId, {
            worldCopyJump: true
        }).setView(
            [40.7128, -74.0060],
            11
        );

        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
        ).addTo(this.map);

        this.map.on("click", (event) => {
            this.selectLocation(event.latlng);
        });
    }

    // Display only one marker
    // first click creates a marker
    // Subsequent clicks move that same marker instead of creating additional markers
    selectLocation(latlng) {
        if (this.marker) {
            this.marker.setLatLng(latlng);
        } else {
            this.marker = L.marker(latlng).addTo(this.map);
        }

        // callback allows our map class to communicate the selected coordinates without directly managing the submission form
        const wrappedLatlng = latlng.wrap();

        this.onLocationSelect(wrappedLatlng.lat, wrappedLatlng.lng);
    }

    // Handle the hidden map container
    // on a chance if Leaflet display incorrectly when initialized inside a hidden container
    // solve this by initializing the map only when the visitor first selects the new landmark option.
    show() {
        if (!this.map) {
            this.initialize();
        }

        this.map.invalidateSize();
    }
}
