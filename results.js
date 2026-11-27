
const params = new URLSearchParams(window.location.search);
const query = params.get("q") || "";

const searchInfo = document.getElementById("search-info");
const resultsContainer = document.getElementById("search-results");
const searchInput = document.getElementById("resultsSearchInput");
const searchForm = document.getElementById("resultsSearchForm");

searchInput.value = query;

searchInfo.textContent = "Search results for: " + query;

function createResult(title, description, url) {
    const result = document.createElement("div");
    result.className = "result";

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const heading = document.createElement("h2");
    heading.textContent = title;

    link.appendChild(heading);

    const website = document.createElement("p");
    website.className = "result-url";
    website.textContent = url;

    const details = document.createElement("p");
    details.textContent = description;

    result.appendChild(link);
    result.appendChild(website);
    result.appendChild(details);

    resultsContainer.appendChild(result);
}

if (query.trim() !== "") {

    const safeQuery = encodeURIComponent(query);

    createResult(
        "Search the web for " + query,
        "Click here to see real web search results for your query.",
        "https://www.google.com/search?q=" + safeQuery
    );

    createResult(
        "Explore more about " + query,
        "Find websites, articles, images, and information.",
        "https://www.bing.com/search?q=" + safeQuery
    );

    createResult(
        "Search privately for " + query,
        "Explore another search engine.",
        "https://duckduckgo.com/?q=" + safeQuery
    );

} else {

    searchInfo.textContent = "Please enter a search query.";

}

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newQuery = searchInput.value.trim();

    if (newQuery !== "") {
        window.location.href =
            "results.html?q=" + encodeURIComponent(newQuery);
    }

});
