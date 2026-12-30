# Diário TypeScript — Exercícios

Repositório de exercícios do **TypeScript Origins**, um diário de estudo
de fundamentos de TypeScript construído tijolo por tijolo, a partir do
documentário *TypeScript Origins: The Documentary* e da documentação
oficial da linguagem.

A ideia: cada dia de estudo (um "tijolo") termina com uma lista curta de
exercícios em código. O diário escrito guarda o entendimento; este
repositório guarda a prática provada — enunciado, resposta e prova pelo
avesso, rodando de verdade.

Frase-mãe do estudo: **o TypeScript é um contrato verificável sobre o
JavaScript** — o que o compilador sabe, o que ele não sabe, e onde é
preciso provar em runtime.

## Como rodar

Pré-requisito: Node.js instalado.

```bash
npm install
```

Executar um exercício isolado (apaga os tipos e roda, sem verificar):

```bash
npx tsx src/dia-05/exercicio-1.ts
```

Chamar o revisor no projeto inteiro (verifica os tipos, sem rodar):

```bash
npm run typecheck
```

Os dois comandos contam histórias diferentes: o `tsx` executa sem
verificar; o `typecheck` verifica sem executar. Exercício fechado é
exercício que passa nos dois — e cuja resposta está escrita no arquivo.

## Estrutura

```
src/
  dia-01/   Tijolo 1 — a frase-mãe: a fronteira entre o que o
            compilador sabe e o que se prova em runtime
  dia-05/   Tijolo 5 — estreitar é provar (narrowing): retorno
            antecipado, union discriminada com cobrança `never`,
            type guard como promessa × prova
```

Cada arquivo de exercício segue o mesmo molde:

1. **Enunciado** em comentário no topo — contexto e perguntas numeradas.
2. **Código** do exercício, executável.
3. **Minha resposta**, escrita nas palavras do aluno, com a prova pelo
   avesso quando der (apagar a checagem e registrar o erro do revisor).

O gabarito fica fora do arquivo: reler o exercício não entrega a
resposta de bandeja.

## Estado da coleção

| Dia | Tijolo | Tema | Exercícios |
|-----|--------|------|------------|
| 01 | 1 | A frase-mãe: contrato verificável sobre o JavaScript | em montagem |
| 02 | 2 | O chão e a camada: só o JavaScript roda | pendente |
| 03 | 3 | Tipos como conjuntos de valores | pendente |
| 04 | 4 | Formas nomeadas e funções como contratos | pendente |
| 05 | 5 | Estreitar é provar (narrowing) | 3 previsões fechadas |

Projeto de longo prazo, sem prazos: feito formiguinha, um tijolo por
vez. 🐜
