// organize all the photo details into a simple reusable JavaScript object


export default class Photo {

    constructor(data) {
        // photo detials on what landmark, photographer, title, description, and dateTaken
        this.id = data.photo_id;
        this.landmarkId = data.landmark_id;
        this.storagePath = data.storage_path;

        this.photographer = data.photographer;
        this.title = data.title;
        this.description = data.description;
        this.dateTaken = data.date_taken;

        // Photograph details for the filters on season, timeOfDay, weather, and perspective. also create time
        this.season = data.season;
        this.timeOfDay = data.time_of_day;
        this.weather = data.weather;
        this.perspective = data.perspective;

        this.approvalStatus = data.approval_status;
        this.createdAt = data.created_at;

        // the temporary image URL supabase generated
        this.imageUrl = null;
    }


}