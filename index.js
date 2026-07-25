const API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e';

const tokenTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;
const tokenPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
const tokenUpComing = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;

const appendDiv = document.querySelector(".append");
const btns = document.querySelectorAll(".btns");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const title = document.querySelector(".title");

const searchInput = document.querySelector("#search");
const minPrice = document.querySelector("#min");
const maxPrice = document.querySelector("#max");
const scoreInput = document.querySelector("#score");

let movieType = "top_rated";
let allMovies = [];
let currentPage = parseInt(localStorage.getItem("title")) || 1;

// Ekranga kinolarni chiqarish funksiyasi
function displayMovies(movies) {
    appendDiv.innerHTML = "";

    if (!movies || movies.length === 0) {
        appendDiv.innerHTML = `<div class="no-results">Kinolari topilmadi...</div>`;
        return;
    }

    movies.forEach(movie => {
        const imagePath = movie.backdrop_path || movie.poster_path;
        const imgUrl = imagePath 
            ? `https://image.tmdb.org/t/p/w500/${imagePath}` 
            : 'https://via.placeholder.com/500x281/24274c/ffffff?text=Rasm+Mavjud+Emas';
        
        const rating = movie.vote_average ? Number(movie.vote_average).toFixed(1) : "N/A";
        const releaseDate = movie.release_date || "Nomalum";

        appendDiv.innerHTML += `
            <div class="movie">
                <img src="${imgUrl}" alt="${movie.title || 'Movie'}" loading="lazy">
                <div class="movie-info">
                    <h3>${movie.title || 'Nomsiz kino'}</h3>
                    <span class="orange">${rating}</span>
                </div>
                <span class="date">${releaseDate}</span> 
            </div>
        `;
    });
}

// Filtrlash funksiyasi
function filterMovies(movies) {
    const searchValue = searchInput.value.trim().toLowerCase();
    const minVal = parseFloat(minPrice.value) || 0;
    const maxVal = parseFloat(maxPrice.value) || 10;
    const scoreVal = scoreInput.value !== "" ? parseFloat(scoreInput.value) : null;

    const filtered = movies.filter(movie => {
        // 1. Qidiruv (nomi bo'yicha)
        const titleMatch = movie.title ? movie.title.toLowerCase().includes(searchValue) : false;
        
        // 2. Reyting di diapozoni (min-max)
        const vote = movie.vote_average || 0;
        const ratingMatch = vote >= minVal && vote <= maxVal;

        // 3. Aniq score (yaxlitlangan reyting mosligi)
        const scoreMatch = scoreVal !== null ? Math.floor(vote) === scoreVal : true;

        return titleMatch && ratingMatch && scoreMatch;
    });

    displayMovies(filtered);
}

// API orqali kinolarni olish
async function getMovies(type, page = 1) {
    try {
        appendDiv.innerHTML = `<div class="no-results">Yuklanmoqda...</div>`;
        
        const apiBase = type === "top_rated" ? tokenTop : type === "popular" ? tokenPopular : tokenUpComing;
        const api = `${apiBase}&page=${page}`; 

        const response = await axios.get(api);
        allMovies = response.data.results || [];
        
        currentPage = page;
        title.textContent = page;
        localStorage.setItem("title", page);
        
        // Prev tugmasini sahifa 1 da o'chirish
        prev.disabled = page <= 1;

        filterMovies(allMovies);
    } catch (error) {
        console.error("Kinolarni yuklashda xatolik yuz berdi:", error);
        appendDiv.innerHTML = `<div class="no-results">Xatolik yuz berdi! Qayta urinib ko'ring.</div>`;
    }
}

// Kategoriya tugmalari uchun eventlar
btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        btns.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        
        movieType = e.target.value;
        currentPage = 1;
        getMovies(movieType, 1);
    });
});

// Pagination tugmalari
next.addEventListener("click", () => {
    currentPage++;
    getMovies(movieType, currentPage);
});

prev.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        getMovies(movieType, currentPage);
    }
});

// Input filtrlari
[searchInput, minPrice, maxPrice, scoreInput].forEach(input => {
    input.addEventListener("input", () => {
        filterMovies(allMovies);
    });
});

// Dastlabki ishga tushirish
getMovies(movieType, currentPage);
