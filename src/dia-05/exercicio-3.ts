//O cenário do exercício:
type PokemonType = "normal" | "fire" | "water" | "electric";

function isPokemonType(x: string): x is PokemonType {  
  return true;
}

const nome: string = "eletricity";
if (isPokemonType(nome)) {
  console.log("aceito como PokemonType:", nome);
}

//PokemonType é o conjunto fechado do Dia 3: só quatro textos pertencem a ele. "eletricity" não pertence.
//isPokemonType é um type guard: a assinatura x is PokemonType é uma promessa ao compilador — "quando eu retornar true, pode tratar x como PokemonType".
//Mas o corpo da função é só return true; — ela não confere nada. Qualquer texto que entrar, ela aprova.
// /Mesmo assim, o compilador aceita o código sem reclamar, e o programa imprime que "eletricity" foi aceito como PokemonType.

//Perguntas:
// 1. O compilador passou a saber que o parâmetro x recebido está sendo
// tratado como um valor do tipo PokemonType, pois a função retornou
// true para qualquer string passada como parâmetro. O estreitamento
// aconteceu, mas sem prova: nas previsões 1 e 2, quem estreitou foi
// uma checagem que o compilador leu e conferiu; aqui, quem estreitou
// foi a palavra da função. Ao fazermos o type guard para "eletricity",
// o compilador não enxerga o erro, pois acreditou na promessa da
// assinatura x is PokemonType e deu a checagem como verdade — ele não
// confere o corpo do guard. Narrowing por checagem é prova; narrowing
// por guard é promessa, e a promessa só vale o que o corpo realmente
// confere.


//2.O que o corpo precisaria fazer para virar prova de verdade? Ou seja: em vez de return true para tudo, que conferência real a função teria que fazer antes de aprovar um texto como PokemonType? Pensa no guard que você mesmo escreveu no Adapter do PokeAgent, o isPokemonPayload — lá o corpo provava campo por campo. Aqui, qual seria o equivalente?

const TIPOS: PokemonType[] = ["normal", "fire", "water", "electric"];

function isPokemonTypeChecked(x: string): x is PokemonType {
  return TIPOS.includes(x as PokemonType);
};

const nomeCheck: string = "eletricity";
if (isPokemonTypeChecked(nomeCheck)) {
  console.log("aceito como PokemonType:", nomeCheck);
}else{
  console.log("não aceito como PokemonType", nomeCheck)
}

//Minha resposta: Agora o type guard primeiro checa o parâmetro recebido com todas as etiquetas de PokemonType caso o string recebida não esteja inclusa
// o type guard retorna false e o nome não é aceito.