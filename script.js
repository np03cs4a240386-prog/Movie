const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');

// ---------------------------------------
// 1. FETCH & DISPLAY MOVIES
// ---------------------------------------
function fetchMovies() {
    fetch(API_URL)
        .then(response => response.json())
        .then(movies => {
            renderMovies(movies);
        })
        .catch(error => console.log("Error fetching movies:", error));
}

function renderMovies(movies) {
    movieListDiv.innerHTML = "";

    movies.forEach(movie => {
        const movieElement = document.createElement("div");
        movieElement.classList.add("movie");

        movieElement.innerHTML = `
            <h3>${movie.title}</h3>
            <p><strong>Genre:</strong> ${movie.genre}</p>
            <p><strong>Year:</strong> ${movie.year}</p>

            <button onclick="editMoviePrompt(${movie.id})">Edit</button>
            <button onclick="deleteMovie(${movie.id})">Delete</button>
        `;

        movieListDiv.appendChild(movieElement);
    });
}

// ---------------------------------------
// 2. SEARCH
// ---------------------------------------
searchInput.addEventListener("input", function () {
    const searchTerm = searchInput.value.toLowerCase();

    fetch(API_URL)
        .then(res => res.json())
        .then(movies => {
            const filtered = movies.filter(movie =>
                movie.title.toLowerCase().includes(searchTerm)
            );
            renderMovies(filtered);
        });
});

// ---------------------------------------
// 3. ADD MOVIE
// ---------------------------------------
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const newMovie = {
        title: document.getElementById("title").value,
        genre: document.getElementById("genre").value,
        year: document.getElementById("year").value
    };

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMovie)
    })
        .then(() => {
            form.reset();
            fetchMovies();
        });
});

// ---------------------------------------
// 4. EDIT MOVIE (PROMPT)
// ---------------------------------------
function editMoviePrompt(id) {
    const newTitle = prompt("Enter new title:");
    const newGenre = prompt("Enter new genre:");
    const newYear = prompt("Enter new year:");

    if (!newTitle || !newGenre || !newYear) return;

    const updatedMovie = {
        title: newTitle,
        genre: newGenre,
        year: newYear
    };

    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedMovie)
    }).then(() => fetchMovies());
}

// ---------------------------------------
// 5. DELETE MOVIE
// ---------------------------------------
function deleteMovie(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => fetchMovies());
}

// Initial load
fetchMovies();
