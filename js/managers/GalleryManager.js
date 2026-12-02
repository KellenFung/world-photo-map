// main code for gallery functions


export default class GalleryManager {

    constructor() {

        // Gallery details
        this.title = document.getElementById("gallery-title");
        this.description = document.getElementById(
            "gallery-description"
        );
        this.status = document.getElementById("gallery-status");
        this.photoGrid = document.getElementById("photo-grid");

        // Photograph viewer details
        this.dialog = document.getElementById("photo-dialog");
        this.dialogImage = document.getElementById("dialog-image");
        this.dialogTitle = document.getElementById("dialog-title");
        this.dialogDetails = document.getElementById(
            "dialog-details"
        );

        // Store the currently selected gallery
        this.currentLandmark = null;
        this.photos = [];

        this.initializeEvents();
    }

    // Configure photograph viewer controls
    initializeEvents() {

        const closeButton = document.getElementById(
            "close-photo-dialog"
        );

        closeButton.addEventListener("click", () => {
            this.dialog.close();
        });

    }

    // Prepare the gallery while photographs are loading
    showLoading(landmark) {

        this.currentLandmark = landmark;
        this.photos = [];

        this.title.textContent = landmark.name;
        this.description.textContent = landmark.description || "";

        this.photoGrid.replaceChildren();
        this.status.textContent = "Loading photographs...";
    }

    // Display the selected landmark and its photographs
    displayGallery(landmark, photos) {

        this.currentLandmark = landmark;
        this.photos = photos;

        this.title.textContent = landmark.name;
        this.description.textContent = landmark.description || "";

        this.renderPhotos(photos);
    }

    // Render a collection of photographs
    renderPhotos(photos) {

        this.photoGrid.replaceChildren();

        if (photos.length === 0) {

            if (this.photos.length === 0) {

                this.status.textContent =
                    "No photographs available.";

            } else {

                this.status.textContent =
                    "No photographs match the selected filters.";

            }

            return;
        }

        // clear messege
        this.status.textContent = "";

        photos.forEach(photo => {

            const item = this.createPhotoItem(photo);

            this.photoGrid.appendChild(item);

        });
    }

    // Create a clickable photograph for the gallery
    createPhotoItem(photo) {

        const item = document.createElement("button");

        item.type = "button";
        item.className = "photo-item";

        item.setAttribute(
            "aria-label",
            `View ${photo.title || "photograph"}`
        );

        if (photo.imageUrl) {

            const image = document.createElement("img");

            image.src = photo.imageUrl;
            image.alt = photo.title || this.currentLandmark.name;
            image.loading = "lazy";

            image.addEventListener("error", () => {
                const message = document.createElement("p");

                message.className = "photo-unavailable";
                message.textContent = "Image unavailable";

                image.replaceWith(message);
                item.disabled = true;
            });

            item.appendChild(image);

        } else {

            const message = document.createElement("p");

            message.className = "photo-unavailable";
            message.textContent = "Image unavailable";

            item.appendChild(message);
            item.disabled = true;
        }

        // Open the photograph and its information when clicked
        item.addEventListener("click", () => {
            this.openPhoto(photo);
        });

        return item;
    }

    // Display an enlarged photograph and its details
    openPhoto(photo) {

        if (!photo.imageUrl) {
            return;
        }

        this.dialogImage.src = photo.imageUrl;

        this.dialogImage.alt =
            photo.title || this.currentLandmark.name;

        this.dialogTitle.textContent =
            photo.title || "Untitled photograph";

        this.dialogDetails.replaceChildren();

        const details = [
            ["Photographer", photo.photographer],
            ["Description", photo.description],
            ["Date taken", photo.dateTaken],
            ["Season", photo.season],
            ["Time of day", photo.timeOfDay],
            ["Weather", photo.weather],
            ["Perspective", photo.perspective]
        ];

        details.forEach(([label, value]) => {

            if (!value) {
                return;
            }

            const paragraph = document.createElement("p");
            const heading = document.createElement("strong");

            heading.textContent = `${label}: `;

            paragraph.append(
                heading,
                document.createTextNode(value)
            );

            this.dialogDetails.appendChild(paragraph);
        });

        this.dialog.showModal();
    }

    // Error check
    // Display a gallery loading error
    showError(message) {

        this.photos = [];
        this.photoGrid.replaceChildren();
        this.status.textContent = message;
    }
}