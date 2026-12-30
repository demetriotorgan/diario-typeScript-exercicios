//A pergunta que organiza tudo
// Dia 05 — Previsão 1: a prova que o retorno antecipado carrega
// Pergunta: na linha do return final, o que o compilador sabe sobre
// `lote`? Qual linha provou?

// Minha resposta 01:
//Na checagem o compilar já sabe o tipo recebido pelo parâmtro lote da função validade. Podemos provar isso se alteramos o tipo do parametro lote de string para number,
//com essa alteração o return já acusa erro em tempo de compilação pois o parâmetro que a função espera retornar é do tipo string.
//Neste caoso o compilador após a checagem já sabe que o tipo que irá retornar deve ser do tipo string.

// Minha resposta 02 correção:
//Neste caso o compilador deve fazer o estreitamento entre duas possibilidades. lote pode ser nulo ou lote é um objeto do tipo {validade:string}
//Após a checagem o compilador sabe que a possibilidade de lote ser nullo já está descartada e a função já retorna "sem lote"
//A partir disso o complilador já sabe que lote é um objeto do tipo {validade:srtring} e pode acessar lote.validade
//Como provar. Basta apagar a linha da checagem que vamos receber um erro em tempo de compilação dizendo:Error: 'lote' is possibly 'null'.

//1. A prova que o retorno antecipado carrega
function validadeDe(lote: { validade: string } | null): string {
  if (!lote) return "sem lote";  // <--------aqui: o que o compilador sabe sobre `lote`? Qual linha provou?
  return lote.validade;
}

console.log(validadeDe({ validade: "2026-12-31" }));
console.log(validadeDe(null));