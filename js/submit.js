// submit.js 1


import SubmissionManager from "./managers/SubmissionManager.js";
import LandmarkService from "./services/LandmarkService.js";

const submissionManager = new SubmissionManager();
const landmarkService = new LandmarkService();

// reuse LandmarkService.js to retrieves landmarks from Supabase
async function initializeSubmissionPage() {
    try {
        const landmarks = await landmarkService.getAllLandmarks();

        submissionManager.populateLandmarks(landmarks);

    } catch (error) {
        console.error("Failed to load landmarks:", error);

        submissionManager.showLandmarkError();
    }
}

initializeSubmissionPage();