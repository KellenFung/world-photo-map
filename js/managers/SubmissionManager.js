//  code for the submission

import SubmissionMapManager from "./SubmissionMapManager.js";
import SubmissionService from "../services/SubmissionService.js";

export default class SubmissionManager {
    // get all the necessary info 
    constructor() {
        this.form = document.getElementById("submission-form");

        this.submissionType = document.getElementById("submission-type");

        this.existingFields = document.getElementById(
            "existing-landmark-fields"
        );

        this.newFields = document.getElementById(
            "new-landmark-fields"
        );

        this.landmarkSelect = document.getElementById("landmark-select");
        this.landmarkName = document.getElementById("landmark-name");
        this.latitude = document.getElementById("latitude");
        this.longitude = document.getElementById("longitude");

        this.coordinateStatus = document.getElementById(
            "coordinate-status"
        );

        this.submissionMap = new SubmissionMapManager(
            "submission-map",
            (latitude, longitude) => {
                this.updateCoordinates(latitude, longitude);
            }
        );

        this.photoInput = document.getElementById("photo");

        this.submitButton = document.getElementById("submit-button");

        this.status = document.getElementById("submission-status");

        this.submissionService = new SubmissionService();

        this.isSubmitting = false;

        this.initializeEvents();
        this.updateLandmarkFields();
    }

    // Whenever the visitor changes the landmark type, update the visible form fields
    initializeEvents() {
        this.submissionType.addEventListener("change", () => {
            this.updateLandmarkFields();
        });

        this.form.addEventListener("submit", (event) => {
            this.handleSubmission(event);
        });
    }

    populateLandmarks(landmarks) {
        this.landmarkSelect.replaceChildren();

        const defaultOption = document.createElement("option");

        defaultOption.value = "";
        defaultOption.textContent = "Select a landmark";

        this.landmarkSelect.appendChild(defaultOption);

        for (const landmark of landmarks) {
            const option = document.createElement("option");

            option.value = landmark.id;
            option.textContent = landmark.name;

            this.landmarkSelect.appendChild(option);
        }

        if (landmarks.length === 0) {
            defaultOption.textContent = "No landmarks available";
        }
    }

    updateLandmarkFields() {
        const isNew = this.submissionType.value === "new";

        this.existingFields.hidden = isNew;
        this.newFields.hidden = !isNew;

        this.landmarkSelect.disabled = isNew;
        this.landmarkSelect.required = !isNew;

        const newInputs = this.newFields.querySelectorAll(
            "input, textarea"
        );

        for (const input of newInputs) {
            input.disabled = !isNew;
        }

        this.landmarkName.required = isNew;

        if (isNew) {
            this.submissionMap.show();
        }
    }

    showLandmarkError() {
        this.landmarkSelect.replaceChildren();

        const option = document.createElement("option");

        option.value = "";
        option.textContent = "Unable to load landmarks";

        this.landmarkSelect.appendChild(option);
    }

    // Stores the actual coordinates in the hidden input fields.
    // Displays the selected coordinates to the visitor, rounded to five decimal places.
    updateCoordinates(latitude, longitude) {
    this.latitude.value = latitude;
    this.longitude.value = longitude;

    this.coordinateStatus.textContent =
        `Selected location: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
    }

    // Retrieves the photograph selected through the file input
    validatePhoto() {
        const photo = this.photoInput.files[0];

        if (!photo) {
            return "Please select a photograph.";
        }

        if (photo.size === 0) {
            return "The photograph is empty.";
        }

        const maxSize = 5 * 1024 * 1024;                     // Converts our file size limit into bytes because JavaScript's File.size property returns bytes.

        if (photo.size > maxSize) {
            return "The photograph must not exceed 5 MB.";
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(photo.type)) {          // Checks whether the selected photograph has an accepted MIME type.
            return "Only JPEG, PNG, and WebP are allowed.";
        }

        return "";
    }

    // The native required attribute accepts a text input containing only spaces.
    // this.landmarkName.value.trim() removes surrounding whitespace before checking whether the name is empty.
    // also, HTML does not support native required validation for hidden coordinate inputs. We must check those values ourselves.
    validateLandmark() {
        const isNew = this.submissionType.value === "new";

        if (isNew) {
            if (!this.landmarkName.value.trim()) {
                return "Please enter a landmark name.";
            }

            if (!this.latitude.value || !this.longitude.value) {
                return "Please select a location on the map.";
            }
        } else {
            if (!this.landmarkSelect.value) {
                return "Please select an existing landmark.";
            }
        }

        return "";
    }

    // Runs the browser's built-in form validation and displays its native validation messages.
    // For example, if the permission checkbox is unchecked, the browser will automatically ask the visitor to check it.
    validateForm() {
        if (!this.form.reportValidity()) {
            return false;
        }

        const landmarkError = this.validateLandmark();

        if (landmarkError) {
            this.status.textContent = landmarkError;
            return false;
        }

        const photoError = this.validatePhoto();

        if (photoError) {
            this.status.textContent = photoError;
            return false;
        }

        const turnstileError = this.validateTurnstile();

        if (turnstileError) {
            this.status.textContent = turnstileError;
            return false;
        }

        return true;
    }

    // frontend validation the Turnstile widget
    validateTurnstile() {
        const formData = new FormData(this.form);

        const token = formData.get("turnstileToken");

        if (!token) {
            return "Please complete the human verification.";
        }

        return "";
    }

    // submission method
    async handleSubmission(event) {
        event.preventDefault();

        if (this.isSubmitting) {         // Prevent simultaneous submissions
                                         // prevents the same form from initiating another request while an existing request is being processed
            return;
        }

        this.status.textContent = "";

        if (!this.validateForm()) {
            return;
        }

        const formData = new FormData(this.form);          // Collect the form data
                                                           // Selected landmark or new landmark information, Photograph file and metadata, Permission confirmation, and Turnstile verification token
        this.isSubmitting = true;
        this.submitButton.disabled = true;
        this.submitButton.textContent = "Submitting...";

        try {
            const result = await this.submissionService.submitPhoto(
                formData
            );

            this.status.textContent =
                result?.message || "Photograph submitted successfully.";

        } catch (error) {
            console.error("Submission failed:", error);

            this.status.textContent = error.message;

        } finally {                                                    // Restore the button
            this.isSubmitting = false;
            this.submitButton.disabled = false;
            this.submitButton.textContent = "Submit Photograph";

            if (window.turnstile) {                                   // Reset Turnstile
                window.turnstile.reset();
            }
        }
    }
}