// code for the filter function in gallery


export default class FilterManager {

    constructor(onFilterChange) {

        this.container = document.getElementById(
            "gallery-filters"
        );

        this.seasonFilter = document.getElementById(
            "season-filter"
        );

        this.timeFilter = document.getElementById(
            "time-filter"
        );

        this.weatherFilter = document.getElementById(
            "weather-filter"
        );

        this.perspectiveFilter = document.getElementById(
            "perspective-filter"
        );

        this.resetButton = document.getElementById(
            "reset-filters"
        );

        this.onFilterChange = onFilterChange;

        this.initializeEvents();
    }

    // Listen for changes to the filters
    initializeEvents() {

        const filters = [
            this.seasonFilter,
            this.timeFilter,
            this.weatherFilter,
            this.perspectiveFilter
        ];

        filters.forEach(filter => {

            filter.addEventListener("change", () => {
                this.onFilterChange();
            });

        });

        this.resetButton.addEventListener("click", () => {

            this.reset();
            this.onFilterChange();

        });
    }

    // Retrieve the currently selected filter values
    getActiveFilters() {

        return {
            season: this.seasonFilter.value,
            timeOfDay: this.timeFilter.value,
            weather: this.weatherFilter.value,
            perspective: this.perspectiveFilter.value
        };
    }

    // Return photographs matching all active filters
    filterPhotos(photos) {

        const filters = this.getActiveFilters();

        return photos.filter(photo => {

            return (
                (!filters.season ||
                    photo.season === filters.season) &&

                (!filters.timeOfDay ||
                    photo.timeOfDay === filters.timeOfDay) &&

                (!filters.weather ||
                    photo.weather === filters.weather) &&

                (!filters.perspective ||
                    photo.perspective === filters.perspective)
            );

        });
    }

    // Restore all filters to their default values
    reset() {

        this.seasonFilter.value = "";
        this.timeFilter.value = "";
        this.weatherFilter.value = "";
        this.perspectiveFilter.value = "";
    }

    // Display the filter controls
    show() {
        this.container.hidden = false;
    }

    // Hide the filter controls
    hide() {
        this.container.hidden = true;
    }
}