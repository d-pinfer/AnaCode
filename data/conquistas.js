export function obterConquistas(perfil) {
  const licoes = perfil?.licoes || {};
  const e = perfil?.estatisticas || {};
  const c = perfil?.conquistas || {};
  const xp = perfil?.xp || 0;

  const concluidas = [1, 2, 3, 4, 5].filter(id =>
    licoes[id] === 'concluida' || licoes[id] === 'perfeita'
  ).length;

  const perfeitas = [1, 2, 3, 4, 5].filter(id =>
    licoes[id] === 'perfeita'
  ).length;

  const lista = [
    ['Primeiros Passos', 'Conclua sua primeira lição.', 'footsteps', 'Bronze', concluidas, 1],
    ['Errar é Humano', 'Erre sua primeira pergunta.', 'heart-dislike', 'Bronze', e.erros || 0, 1],
    ['Aquecendo os Bits', 'Conclua 3 lições.', 'flame', 'Bronze', concluidas, 3],
    ['Na Mosca!', 'Acerte sua primeira pergunta.', 'locate', 'Bronze', e.acertos || 0, 1],
    ['Por Um Triz', 'Conclua uma lição com exatamente 3/5.', 'checkmark-circle', 'Bronze', c.porUmTriz ? 1 : 0, 1],

    ['Explorador do Vale', 'Conclua as cinco lições.', 'map', 'Prata', concluidas, 5],
    ['Primeiros 100 XP', 'Acumule 100 XP.', 'flash', 'Prata', xp, 100],
    ['Persistência é Tudo', 'Reprove uma lição e depois consiga passar.', 'refresh', 'Prata', c.persistencia ? 1 : 0, 1],
    ['Conhecimento Acumulado', 'Acerte 25 perguntas no total.', 'school', 'Prata', e.acertos || 0, 25],
    ['Perfeccionista', 'Melhore um recorde de 3/5 ou 4/5 para 5/5.', 'sparkles', 'Prata', c.perfeccionista ? 1 : 0, 1],

    ['Gabaritei!', 'Acerte 5/5 em uma lição.', 'star', 'Ouro', perfeitas, 1],
    ['Mestre do Vale', 'Gabarite as cinco lições.', 'ribbon', 'Ouro', perfeitas, 5],
    ['O Último Desafio', 'Gabarite a Aula 5.', 'trophy', 'Ouro', licoes[5] === 'perfeita' ? 1 : 0, 1],

    ['Isso Foi de Propósito?', 'Erre as cinco perguntas de uma tentativa.', 'help-circle', 'Secreta', c.proposito ? 1 : 0, 1],
    ['Colecionador de Bugs', 'Acumule 20 respostas incorretas.', 'bug', 'Secreta', e.erros || 0, 20],
  ];

  return lista.map((item, i) => ({
    id: i + 1,
    nome: item[0],
    descricao: item[1],
    icone: item[2],
    raridade: item[3],
    atual: item[4],
    meta: item[5],
    secreta: item[3] === 'Secreta',
  }));
}
