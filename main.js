const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Carlos", nota: 5 },
  { nome: "Mariana", nota: 7 },
  { nome: "Pedro", nota: 4 },
  { nome: "Julia", nota: 9 }
];

function filtrarAprovados(lista) {
  return lista.filter(aluno => aluno.nota >= 6);
}

const aprovados = filtrarAprovados(alunos);

console.log("Alunos aprovados:");
aprovados.forEach(aluno => {
  console.log(`${aluno.nome} - Nota: ${aluno.nota}`);
});
