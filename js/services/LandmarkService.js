// Retrieve landmark data from supabase


import { supabase } from "../config/supabase.js";
import Landmark from "../models/Landmark.js";

export default class LandmarkService {

    // Retrieve all publicly visible landmarks
    async getAllLandmarks() {

        const { data, error } = await supabase
            .from("landmarks")                     // The database table
            .select("*")                           // get all columns
            .order("name", { ascending: true });   // Sorts

        if (error) {                                        // Error message
            throw new Error(
                `Failed to retrieve landmarks: ${error.message}`
            );
        }

        // Convert database records into landmark objects
        return data.map(record => new Landmark(record));
    }
}