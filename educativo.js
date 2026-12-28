const quiz = document.querySelector('#quiz-animal');
const resultado = document.querySelector('#quiz-resultado');
const respostas = { q1: 'b', q2: 'a', q3: 'c' };
quiz.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(quiz);
  const acertos = Object.entries(respostas).filter(([pergunta, correta]) => dados.get(pergunta) === correta).length;
  const comentario = acertos === 3 ? 'Excelente! Continue compartilhando esses cuidados.' : 'Continue aprendendo! Revise os cartões e tente novamente.';
  resultado.textContent = `Você acertou ${acertos} de 3 perguntas. ${comentario}`;
});
quiz.addEventListener('reset', () => { resultado.textContent = ''; });
