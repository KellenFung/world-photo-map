// Temp test
/*
import MapManager from "./managers/MapManager.js";
import { supabase } from "./config/supabase.js";

// Initialize the interactive map
const mapManager = new MapManager("map");
mapManager.initialize();


// Testing the database conntion
async function testConnection() {

    const { data, error } = await supabase
        .from("landmarks")
        .select("*");

    if (error) {
        console.error("Supabase connection failed:", error);
        return;
    }

    console.log("Supabase connection successful!");
    console.log("Landmarks:", data);
}

testConnection();
*/


// main.js 1
/*
import MapManager from "./managers/MapManager.js";
import LandmarkService from "./services/LandmarkService.js";

// create the interactive map and the marking thing
const mapManager = new MapManager("map");
const landmarkService = new LandmarkService();

// Initialize app
async function initializeApp() {

    mapManager.initialize();

    try {
        // Retrieve approved landmarks from Supabase
        const landmarks =
            await landmarkService.getAllLandmarks();

        // Display landmark markers
        mapManager.displayLandmarks(
            landmarks,
            handleLandmarkSelection
        );

        console.log(
            `Loaded ${landmarks.length} landmarks.`
        );

    } catch (error) {
        console.error("Application error:", error);
    }
}

// Handle landmark marker clicks
function handleLandmarkSelection(landmark) {

    console.log("Selected landmark:", landmark);

}

initializeApp();
*/


/*
// main.js 2
import MapManager from "./managers/MapManager.js";
import GalleryManager from "./managers/GalleryManager.js";

import LandmarkService from "./services/LandmarkService.js";
import PhotoService from "./services/PhotoService.js";

// create the interactive map, the marking thing, gallery functions, and photo service
const mapManager = new MapManager("map");
const galleryManager = new GalleryManager();

const landmarkService = new LandmarkService();
const photoService = new PhotoService();

// Track the most recent gallery request
let galleryRequestId = 0;

// Initialize app
async function initializeApp() {

    mapManager.initialize();

    try {
        // Retrieve approved landmarks from Supabase
        const landmarks =
            await landmarkService.getAllLandmarks();

        // Display landmark markers
        mapManager.displayLandmarks(
            landmarks,
            handleLandmarkSelection
        );

        console.log(
            `Loaded ${landmarks.length} landmarks.`
        );

    } catch (error) {

        console.error("Application error:", error);

        galleryManager.showError(
            "Unable to load landmarks. Please refresh the page."
        );
    }
}

// Handle landmark marker clicks
async function handleLandmarkSelection(landmark) {

    const requestId = ++galleryRequestId;

    galleryManager.showLoading(landmark);

    try {

        const photos =
            await photoService.getPhotosByLandmark(
                landmark.id
            );

        // Ignore outdated requests
        if (requestId !== galleryRequestId) {
            return;
        }

        galleryManager.displayGallery(
            landmark,
            photos
        );

    // error check
    } catch (error) {

        if (requestId !== galleryRequestId) {
            return;
        }

        console.error("Gallery error:", error);

        galleryManager.showError(
            "Unable to load photographs. Please try again."
        );
    }
}

initializeApp();
*/



// main.js 3
import MapManager from "./managers/MapManager.js";
import GalleryManager from "./managers/GalleryManager.js";
import FilterManager from "./managers/FilterManager.js";

import LandmarkService from "./services/LandmarkService.js";
import PhotoService from "./services/PhotoService.js";

// create the interactive map, the marking thing, gallery functions, photo service, and filters
const mapManager = new MapManager("map");
const galleryManager = new GalleryManager();

const landmarkService = new LandmarkService();
const photoService = new PhotoService();

const filterManager = new FilterManager(
    handleFilterChange
);

// Track the most recent gallery request
let galleryRequestId = 0;

// Initialize app
async function initializeApp() {

    mapManager.initialize();

    try {
        // Retrieve approved landmarks from Supabase
        const landmarks =
            await landmarkService.getAllLandmarks();

        // Display landmark markers
        mapManager.displayLandmarks(
            landmarks,
            handleLandmarkSelection
        );

        console.log(
            `Loaded ${landmarks.length} landmarks.`
        );

    } catch (error) {

        console.error("Application error:", error);

        galleryManager.showError(
            "Unable to load landmarks. Please refresh the page."
        );
    }
}

// Handle landmark marker clicks
async function handleLandmarkSelection(landmark) {

    const requestId = ++galleryRequestId;

    // Reset and hide filters while loading
    filterManager.reset();
    filterManager.hide();

    galleryManager.showLoading(landmark);

    try {

        const photos =
            await photoService.getPhotosByLandmark(
                landmark.id
            );

        // Ignore outdated requests
        if (requestId !== galleryRequestId) {
            return;
        }

        galleryManager.displayGallery(
            landmark,
            photos
        );

        // Only show filters when photographs exist
        if (photos.length > 0) {
            filterManager.show();
        }
    // error check
    } catch (error) {

        if (requestId !== galleryRequestId) {
            return;
        }

        console.error("Gallery error:", error);

        galleryManager.showError(
            "Unable to load photographs. Please try again."
        );
    }
}

// Handle changes to the gallery filters
function handleFilterChange() {

    const filteredPhotos = filterManager.filterPhotos(
        galleryManager.photos
    );

    galleryManager.renderPhotos(filteredPhotos);
}

initializeApp();