// B.1 - Dados do catálogo
const catalogo = [
  {
    id: 1,
    titulo: "Homem-Aranha",
    tipo: "filme",
    ano: 2002,
    generos: ["ação", "aventura"],
    nota: 8.5,
    assistido: true
  },
  {
    id: 2,
    titulo: "Stranger Things",
    tipo: "serie",
    ano: 2016,
    generos: ["ficção", "terror"],
    nota: 9.0,
    assistido: true
  },
  {
    id: 3,
    titulo: "Toy Story",
    tipo: "filme",
    ano: 1995,
    generos: ["animação"],
    nota: 8.8,
    assistido: false
  },
  {
    id: 4,
    titulo: "The Last of Us",
    tipo: "serie",
    ano: 2023,
    generos: ["drama", "ação"],
    nota: 9.2,
    assistido: false
  },
  {
    id: 5,
    titulo: "Vingadores",
    tipo: "filme",
    ano: 2012,
    generos: ["ação", "heróis"],
    nota: 8.7,
    assistido: true
  },
  {
    id: 6,
    titulo: "Round 6",
    tipo: "serie",
    ano: 2021,
    generos: ["suspense", "drama"],
    nota: 8.6,
    assistido: false
  }
];

// B.2 - Acessando dados
console.log("Catálogo completo:");
console.log(catalogo);

console.log("Título do primeiro item:");
console.log(catalogo[0].titulo);

console.log("Ano do último item:");
console.log(catalogo[5].ano);

console.log("Segundo gênero do terceiro item:");

if (catalogo[2].generos[1]) {
  console.log(catalogo[2].generos[1]);
} else {
  console.log("Esse item não tem segundo gênero.");
}

// B.3.A - forEach
console.log("Lista de títulos:");

catalogo.forEach(function(item) {
  console.log("- [" + item.tipo + "] " + item.titulo + " (" + item.ano + ")");
});

// B.3.B - map
const titulosEmCaixaAlta = catalogo.map(function(item) {
  return item.titulo.toUpperCase();
});

console.log("Títulos em caixa alta:");
console.log(titulosEmCaixaAlta);

// B.3.C - filter
const naoAssistidos = catalogo.filter(function(item) {
  return item.assistido === false;
});

console.log("Quantidade de não assistidos:");
console.log(naoAssistidos.length);

// B.3.D - find
const itemNotaAlta = catalogo.find(function(item) {
  return item.nota >= 9;
});

if (itemNotaAlta) {
  console.log("Primeiro item com nota maior ou igual a 9:");
  console.log(itemNotaAlta.titulo + " - Nota: " + itemNotaAlta.nota);
} else {
  console.log("Nenhum item tem nota maior ou igual a 9.");
}

// B.3.E - reduce
const somaNotas = catalogo.reduce(function(total, item) {
  return total + item.nota;
}, 0);

const mediaGeral = somaNotas / catalogo.length;

const assistidos = catalogo.filter(function(item) {
  return item.assistido === true;
});

const somaNotasAssistidos = assistidos.reduce(function(total, item) {
  return total + item.nota;
}, 0);

const mediaAssistidos = somaNotasAssistidos / assistidos.length;

console.log("Média geral:");
console.log(mediaGeral.toFixed(2));

console.log("Média dos assistidos:");
console.log(mediaAssistidos.toFixed(2));

// B.3.F - some e every
const temItemAntigo = catalogo.some(function(item) {
  return item.ano < 2000;
});

const todosTemGenero = catalogo.every(function(item) {
  return item.generos.length > 0;
});

console.log("Existe algum item antes de 2000?");
console.log(temItemAntigo);

console.log("Todos têm pelo menos um gênero?");
console.log(todosTemGenero);

// B.4 - Mostrar na tela
const output = document.getElementById("output");

const filmes = catalogo.filter(function(item) {
  return item.tipo === "filme";
});

const series = catalogo.filter(function(item) {
  return item.tipo === "serie";
});

const copiaCatalogo = catalogo.slice();

copiaCatalogo.sort(function(a, b) {
  return b.nota - a.nota;
});

const rankingTop3 = copiaCatalogo.slice(0, 3);

output.innerHTML =
  "<h2>Resumo do Catálogo</h2>" +
  "<p>Total de itens: " + catalogo.length + "</p>" +
  "<p>Quantidade de filmes: " + filmes.length + "</p>" +
  "<p>Quantidade de séries: " + series.length + "</p>" +
  "<p>Quantidade de não assistidos: " + naoAssistidos.length + "</p>" +
  "<p>Média geral: " + mediaGeral.toFixed(2) + "</p>" +
  "<h3>Top 3 notas</h3>" +
  "<ol>" +
  "<li>" + rankingTop3[0].titulo + " - Nota: " + rankingTop3[0].nota + "</li>" +
  "<li>" + rankingTop3[1].titulo + " - Nota: " + rankingTop3[1].nota + "</li>" +
  "<li>" + rankingTop3[2].titulo + " - Nota: " + rankingTop3[2].nota + "</li>" +
  "</ol>";