// Retrieve photographs from the database and load their images from Supabase Storage


import { supabase } from "../config/supabase.js";
import Photo from "../models/Photo.js";

export default class PhotoService {

    constructor() {
        this.bucketName = "photos";

        // Signed URLs expire after 10 minutes maybe change
        this.urlExpiration = 600;
    }

    // Retrieve visible photographs for a landmark
    async getPhotosByLandmark(landmarkId) {

        const { data, error } = await supabase
            .from("photos")
            .select("*")
            .eq("landmark_id", landmarkId)
            .order("created_at", { ascending: false });

        if (error) {
            throw new Error(
                `Failed to retrieve photos: ${error.message}`
            );
        }

        // Convert records into Photo objects
        const photos = data.map(record => new Photo(record));

        // Generate image URLs concurrently
        await Promise.all(
            photos.map(async photo => {
                try {
                    photo.imageUrl = await this.getImageUrl(
                        photo.storagePath
                    );
                } catch (error) {
                    console.error(
                        "Failed to load photograph:",
                        photo.id,
                        error
                    );
                }
            })
        );

        return photos;
    }

    // Generate a temporary URL for a private image
    async getImageUrl(storagePath) {

        const { data, error } = await supabase.storage
            .from(this.bucketName)
            .createSignedUrl(
                storagePath,
                this.urlExpiration
            );

        if (error) {
            throw new Error(error.message);
        }

        return data.signedUrl;
    }
}