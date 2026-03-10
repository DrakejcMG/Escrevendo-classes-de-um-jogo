// Desafio de código do Boot Camp - Blip (Escrevendo as classes de um jogo)
// Algoritmo para realizar a classificação de um herói. 

const prompt = require("prompt-sync")();

console.log("Seja bem vindo ao sistema de classificação de heróis.");

let heroName = prompt("Digite o nome do herói: ");
let heroAge = prompt("Digite a idade do herói: ");
let heroClass = prompt("Digite a classe do herói: ");

function createNewHero(name, old, classe) {
    let personagem = new Heroi(name, old, classe);

    console.log(`O ${personagem.name}, ${personagem.old} anos, é um ${personagem.classe}`);

    personagem.attack();
}

class Heroi {
    constructor(heroName, heroAge, heroClasse) {
        this.name = heroName;
        this.old = heroAge;
        this.classe = heroClasse;
    }

    attack() {
        let weapon;

        switch (this.classe.toLowerCase()) {
            case "guerreiro":
                weapon = "Espada";
                break;

            case "mago":
                weapon = "Magia";
                break;

            case "monge":
                weapon = "Artes Marciais";
                break;

            case "ninja":
                weapon = "Shuriken";
                break;

            default:
                weapon = "Soco";
        }

        console.log(`O ${this.classe} ${this.name} ataca com ${weapon}!`);
        console.log("--------------------------------------------");
    }
}

createNewHero(heroName, heroAge, heroClass);