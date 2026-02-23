const cartes = document.querySelectorAll(".poke");

cartes.forEach(carte =>{
    const nom = carte.getAttribute("name");

    carte.addEventListener("click", ()=>{
        alert("salut ! mon nom est " + nom +" !");
     });
 });

class PokeBall extends HTMLElement {
    connectedCallback() {
        this.addEventListener('click', () => {
            let carte = this.parentElement;
            let nom = carte.getAttribute("name");
            let capture = document.getElementById("capture");
            if (capture) {
                capture.innerHTML = `
                    <strong>Nom : ${nom}</strong><br>
                    Type : elair<br>
                    Pv : 100 hp<br><br>
                    <button id="buttonn-capturer">Capturer</button>
                `;

                document.getElementById("button-capturer").onclick = () => {
                    capture.innerHTML = "Capturé ! bine jouer";
                };
            }
        });
    }
}
customElements.define("poke-ball", PokeBall);