import { Ui } from "./ui.module.js";

export class Detailes {
   constructor(id) {
        document.getElementById("close").addEventListener("click", () => {
      document.getElementById("detailes").classList.add("d-none");
      document.getElementById("games").classList.remove("d-none");
    });
      this.loadIcone = document.querySelector(".loading");
    this.getDetailes(id)
   }
      

 async getDetailes(id){
   this.loadIcone.classList.remove("d-none");

     const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'd42d9e9db5msh536ed537d9f7dd7p19678fjsna1ece3c7fd4d',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};

       const api =  await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,options)
       const response=   await api.json();
        this.loadIcone.classList.add("d-none");
       console.log(response);
       new Ui().displayDetailes(response)
       

       
 }
}