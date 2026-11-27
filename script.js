
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (query !== "") {
        window.location.href =
            "results.html?q=" + encodeURIComponent(query);
    }
});

function searchGoogle() {
    searchForm.requestSubmit();
}

function feelingLucky() {
    const query = searchInput.value.trim();

    if (query !== "") {
        window.location.href =
            "results.html?q=" + encodeURIComponent(query);
    }
}
