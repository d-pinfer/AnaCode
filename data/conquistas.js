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

  // id, nome, descrição, ícone, raridade, progresso, meta, secreta
  const lista = [
    ['primeiros-passos', 'Primeiros Passos', 'Conclua sua primeira lição.', 'footsteps', 'Bronze', concluidas, 1],
    ['errar-humano', 'Errar é Humano', 'Erre sua primeira pergunta.', 'heart-dislike', 'Bronze', e.erros || 0, 1],
    ['aquecendo-bits', 'Aquecendo os Bits', 'Conclua 3 lições.', 'flame', 'Bronze', concluidas, 3],
    ['na-mosca', 'Na Mosca!', 'Acerte sua primeira pergunta.', 'locate', 'Bronze', e.acertos || 0, 1],
    ['por-um-triz', 'Por Um Triz', 'Conclua uma lição com exatamente 3/5.', 'checkmark-circle', 'Bronze', c.porUmTriz ? 1 : 0, 1],

    ['explorador', 'Explorador do Vale', 'Conclua as 5 lições.', 'map', 'Prata', concluidas, 5],
    ['100xp', 'Primeiros 100 XP', 'Acumule 100 XP.', 'flash', 'Prata', xp, 100],
    ['persistencia', 'Persistência é Tudo', 'Reprove uma lição e depois conclua.', 'refresh', 'Prata', c.persistencia ? 1 : 0, 1],
    ['conhecimento', 'Conhecimento Acumulado', 'Acerte 25 perguntas no total.', 'school', 'Prata', e.acertos || 0, 25],
    ['perfeccionista', 'Perfeccionista', 'Melhore de 3/5 ou 4/5 para 5/5.', 'sparkles', 'Prata', c.perfeccionista ? 1 : 0, 1],

    ['gabaritei', 'Gabaritei!', 'Acerte 5/5 em uma lição.', 'star', 'Ouro', perfeitas, 1],
    ['mestre-vale', 'Mestre do Vale', 'Gabarite as 5 lições.', 'ribbon', 'Ouro', perfeitas, 5],
    ['ultimo-desafio', 'O Último Desafio', 'Gabarite a Aula 5.', 'trophy', 'Ouro', licoes[5] === 'perfeita' ? 1 : 0, 1],

    ['proposito', 'Isso Foi de Propósito?', 'Erre as 5 perguntas de uma tentativa.', 'help-circle', 'Secreta', c.proposito ? 1 : 0, 1, true],
    ['bugs', 'Colecionador de Bugs', 'Acumule 20 respostas incorretas.', 'bug', 'Secreta', e.erros || 0, 20, true]
  ];

  return lista.map(item => ({
    id: item[0],
    nome: item[1],
    descricao: item[2],
    icone: item[3],
    raridade: item[4],
    atual: item[5],
    meta: item[6],
    secreta: item[7] || false
  }));
}
