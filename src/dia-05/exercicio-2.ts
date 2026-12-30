
// Dia 05 — Previsão 2: a etiqueta que estreita a forma inteira
//
// Contexto: `Resultado` é uma union discriminada — cada variante
// carrega uma etiqueta literal no campo `tipo`. Só a variante
// "encontrado" tem o campo `validade`.
//
// O exercício pede três respostas, nas suas palavras:
//
// 1. Dentro do ramo `if (r.tipo === "encontrado")`, o compilador
//    permite acessar `r.validade`? Por quê — qual linha provou o quê?
//
// 2. No ramo que sobrou (depois do if), o que restou de `r`?
//    O campo `validade` existe ali para o compilador?
//
// 3. Se amanhã entrar uma terceira variante na union e ninguém
//    tratar, quem avisa — e em que momento: no editor ou em produção?
//
// Prova pelo avesso (opcional): tente acessar `r.validade` fora do
// if e registre o erro que o revisor mostra.
//-------------------------------------------------------------------------------
// Minha resposta:
//1. Antes da checagem de (r.tipo === "encontrado") o  compilador não sabe se r.validade pode ser acessado pois ainda não ouve o estreitamento entre 
// r.tipo == 'encontrado' onde exisite r.validade e r.tipo === 'não encontrado" onde não existe r.validade. Como provar isso? Basta tentarmos acessar r.validade antes da checagem e vamos receber: Error: Property 'validade' does not exist on type 'Resultado'.
//   Property 'validade' does not exist on type '{ tipo: "nao-encontrado"; }'.
// Minha resposta:
//2. Após o estreitamento o compilador sabe que a etiqueta "não-encontrada" não possui o campo validade e neste caso r é só {tipo:"nao-encontrado"}
// Minha resposta:

type Resultado =
    | { tipo: "encontrado"; validade: string }
    | { tipo: "nao-encontrado" }
    | { tipo: "erro-de-leitura" };

function mostrar(r: Resultado): string {
    //const variante = r.validade;

    if (r.tipo === "encontrado") {
        // aqui: `r.validade` existe para o compilador? Por quê?
        return r.validade;
    }

    //   aqui: o que sobrou de `r`? E se amanhã entrar um terceiro caso na union?
    return "não achei";
}


//3. Caso a nova etiqueta não seja trata o compilador 
function mostrarResto(r: Resultado): string {
    if (r.tipo === "encontrado") {
        return r.validade;
    }
    if (r.tipo === "nao-encontrado") {
        return "não achei";
    }
    if (r.tipo === "erro-de-leitura") {
        return "erro ao ler";
    }

    const resto: never = r;
    return resto;
}

// Minha resposta: Aqui pode acontecer dois casos: 1- Ao adicionar uma nova etiqueta na union Resultado a função mostrar pode passar a receber 
// uma variante que ainda não foi tratada pela função. Neste caso o compilador conhece todas as etiquetas da union Resutlado
//porém a função não trata a nova etiqueta. Caso a função receba essa nova etiqueta esse erro só será visto em produção
//2- Nesse caso podemos usar o recurso do tipo never (conjunto vazio) ao definirmos resto:never estamos dizendo que resto passa ser um conjunto do tipo vazio e se após o final do estreitamento ainda sobra alguma etiqueta não tratada o erro aparece em tempo de compilação pois resto: never declara que ali só pode ser o conjunto vazio, não pode sobrar nada. Como sobrou uma etiqueta não tratada, ela não cabe no vazio, e o erro aparece.
