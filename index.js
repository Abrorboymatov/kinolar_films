let API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e' ;

 

let tokenTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY} `

let tokenPopular =` https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY} `

let tokenUpComing =` https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`

const appendDiv = document.querySelector(".append");
const btns = document.querySelectorAll(".btns");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const title = document.querySelector(".title")

let movieType = "top_rated";


async function getMovies(movieType,page) {

    appendDiv.innerHTML = null;
let api = movieType == "top_rated" ? tokenTop : movieType == "popular" ? tokenPopular : tokenUpComing

    let movies = await axios.get(api)

    movies = movies.data.results;
  
    
    
    for (const movie of movies) {
    
        appendDiv.innerHTML += `
           <div class="movie">
                <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}" alt="Fast &amp; Furious Presents: Hobbs &amp; Shaw">
   
               <div class="movie-info">
                   <h3>${movie.title}</h3>
                   <span class="orange">${movie.vote_average}</span>
                </div>
                <span class="date">${movie.release_date}</span> 
                
            </div>
        
        `;
    }


    }


btns.forEach(btn => {
    btn.addEventListener("click",(e) => {
     movieType = e.target.value;
     getMovies(movieType)
     
    })
})



next.addEventListener("click", () => {
    let page = window.localStorage.getItem("title") || 1
    page = +page + 1
    title.textContent = page
    getMovies(movieType,page)

})

getMovies(movieType)