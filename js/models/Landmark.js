// 	Represent an individual landmark


export default class Landmark {

    constructor(data) {
        this.id = data.landmark_id;
        this.name = data.name;
        this.description = data.description;
        this.latitude = data.latitude;
        this.longitude = data.longitude;
        this.approvalStatus = data.approval_status;
        this.createdAt = data.created_at;
    }

    // Return coordinates in leaflet's expected format
    getCoordinates() {
        return [this.latitude, this.longitude];
    }
}