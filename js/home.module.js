import { Detailes } from "./detailes.module.js";
import { Ui } from "./ui.module.js";

export class Home {
  constructor() {
    this.ui = new Ui();
    
    this.loadIcone = document.querySelector(".loading");
    this.detailes = document.getElementById("detailes");
    this.games = document.getElementById("games");
    
    this.loadIcone.classList.remove("d-none");
    this.getGames("mmorpg")
      .then((dataCategory) =>{
        this.ui.displayGame(dataCategory);
        this.loadIcone.classList.add("d-none");
            //^ Set up card event listeners after displaying games
        this.setupCardEventListeners();
      })
      .catch((error) => {
        console.error(error);

        this.loadIcone.classList.add("d-none");
    
      });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", async (e) => {
        e.preventDefault();

        document
          .querySelector(".navbar-nav .active")
          .classList.remove("active");
        link.classList.add("active");
        const category = link.getAttribute("data-category");
        // ?Show loader before fetching data
        this.loadIcone.classList.remove("d-none");
        try {
          const dataCategory = await this.getGames(category);
          this.ui.displayGame(dataCategory);
          // ^Hide loader after data is received
          this.loadIcone.classList.add("d-none");
        //  ! Set up card event listeners after displaying new games
             this.setupCardEventListeners(); 
          
        } catch (error) {
          console.error(error);
          //& Hide loader even if there's an error
          this.loadIcone.classList.add("d-none");
        }
      });
    });
// Close button event listener
 

  }
  // *Method to set up card event listeners
  setupCardEventListeners() {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => {
        this.detailes.classList.remove("d-none");
        this.games.classList.add("d-none");
        new Detailes(card.getAttribute("data-id"));
        
      });
    });
  }

  async getGames(category) {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "d42d9e9db5msh536ed537d9f7dd7p19678fjsna1ece3c7fd4d",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = JSON.parse(await response.text());
     // &  HTML كده الداتا اضافت في ال  
      return result;
    } catch (error) {
      console.error(error);
      throw error; // Re-throw error to handle it in the caller
    }
   
  }
}
