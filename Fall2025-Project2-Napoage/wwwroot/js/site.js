$(document).ready(function () {
    const apiKey = "api-key";
    const baseUrl = "https://www.googleapis.com/customsearch/v1";
    const searchEngineId = "search-engine-id";

    $("#search-button").on("click", function () {
        const query = $("#query").val()?.trim();
        if (query) {
            const url = buildSearchUrl(query);
            performSearch(url);
        } else {
            $("#searchResults").html("<p>Please enter a search term.</p>");
        }
    });

    function buildSearchUrl(query) {
        const encodedQuery = encodeURIComponent(query);
        return `${baseUrl}?key=${apiKey}&cx=${searchEngineId}&q=${encodedQuery}`;
    }

    function performSearch(url) {
        $("#searchResults").hide().html("<p>Loading...</p>").fadeIn(); // hide, then show loading
        $.getJSON(url, function (data) {
            displayResults(data);
        }).fail(function () {
            $("#searchResults").hide().html("<p style='color:red;'>Error performing search. Please try again.</p>").fadeIn();
        });
    }

    function displayResults(data) {
        if (!data.items) {
            $("#searchResults").hide().html("<p>No results found.</p>").fadeIn();
            return;
        }

        let html = "";
        data.items.forEach(item => {
            html += `
            <div class="result-item">
                <h3><a href="${item.link}" target="_blank">${item.title}</a></h3>
                <p class="link">${item.link}</p>
                <p class="snippet">${item.snippet}</p>
            </div>
        `;
        });

        $("#results").hide().fadeIn();
        $("#searchResults").hide().html(html).fadeIn();
    }
});

const backgrounds = [
    "url(\"../yue-ma-XCwh6mdPGB4-unsplash.jpg\")",
    "url(\"../alex-gorey-uyC99j1niRQ-unsplash.jpg\")"
]
let currentBackgroundIndex = 0;

$("#Title").on("click", function () {
    currentBackgroundIndex = (currentBackgroundIndex + 1) % backgrounds.length;
    $("body").css("background-image", backgrounds[currentBackgroundIndex]);
});

// When the "Get Time" button is clicked
$("#current-time").on("click", function () {
    // Get the current time
    const now = new Date();

    // Format as HH:MM (24-hour)
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const formattedTime = `${hours}:${minutes}`;

    // Load the formatted time into the #time div
    $("#time").html(`<h2>Current Time</h2><p>${formattedTime}</p>`);

    // Display as a jQuery UI dialog box
    $("#time").dialog({
        modal: true,            // Makes background gray
        title: "Current Time",  // Title on the dialog box
        width: 300,
        show: { effect: "fade", duration: 300 },
        hide: { effect: "fade", duration: 300 }
    });
});
