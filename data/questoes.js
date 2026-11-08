function q(enunciado, alternativas, correta, explicacao, codigo = '') {
  return { enunciado, alternativas, correta, explicacao, codigo };
}

export const aula1 = [
  q('O que é Python?',
    ['Uma linguagem de programação', 'Um navegador', 'Um sistema operacional', 'Um banco de dados'],
    'Uma linguagem de programação',
    'Python é uma linguagem usada para criar programas.'),

  q('Qual comando exibe uma mensagem na tela?',
    ['input()', 'print()', 'show()', 'write()'],
    'print()',
    'print() mostra informações na tela.'),

  q('Qual é a saída deste código?',
    ['Olá', 'print', 'Erro', 'Nada'],
    'Olá',
    'O comando print() exibe o texto entre aspas.',
    'print("Olá")'),

  q('Como escrevemos um comentário em Python?',
    ['// comentário', '# comentário', '<!-- comentário -->', '/* comentário */'],
    '# comentário',
    'Em Python, comentários de uma linha começam com #.'),

  q('Qual destas opções representa um texto?',
    ['42', '3.5', '"Python"', 'True'],
    '"Python"',
    'Textos são representados por strings, normalmente entre aspas.'),

  q('Qual símbolo é usado para iniciar uma string?',
    ['Aspas', 'Porcentagem', 'Hashtag', 'Asterisco'],
    'Aspas',
    'Strings podem ser escritas entre aspas simples ou duplas.'),

  q('Qual é a saída do código?',
    ['10', '"10"', 'print', 'Erro'],
    '10',
    'O número 10 é exibido na tela.',
    'print(10)'),

  q('Python diferencia letras maiúsculas de minúsculas?',
    ['Sim', 'Não', 'Somente em textos', 'Somente em números'],
    'Sim',
    'Python diferencia nomes como print e Print.'),

  q('Qual destas opções é um número inteiro?',
    ['"Oi"', '7', '2.5', 'False'],
    '7',
    'O número 7 é um valor inteiro.'),

  q('O que acontece ao executar print("Anacode")?',
    ['Mostra Anacode', 'Cria uma variável', 'Pede uma senha', 'Fecha o programa'],
    'Mostra Anacode',
    'print() exibe uma informação na tela.')
];

export const aula2 = [
  q('Para que serve uma variável?',
    ['Guardar valores', 'Desligar o programa', 'Abrir o navegador', 'Criar imagens'],
    'Guardar valores',
    'Variáveis armazenam informações que podemos utilizar no programa.'),

  q('Qual comando cria uma variável chamada idade?',
    ['idade = 18', '18 = idade', 'var idade: 18', 'idade == 18'],
    'idade = 18',
    'Em Python, usamos = para atribuir um valor.'),

  q('Qual será a saída?',
    ['5', 'x', '10', 'Erro'],
    '5',
    'A variável x guarda o número 5.',
    'x = 5\nprint(x)'),

  q('Qual tipo representa um texto em Python?',
    ['int', 'str', 'float', 'bool'],
    'str',
    'str representa uma string, ou seja, um texto.'),

  q('Qual tipo representa números inteiros?',
    ['float', 'str', 'int', 'bool'],
    'int',
    'int representa valores inteiros.'),

  q('Qual tipo representa números decimais?',
    ['float', 'str', 'bool', 'list'],
    'float',
    'float representa números com parte decimal.'),

  q('Qual alternativa contém um valor booleano?',
    ['"True"', 'True', '10.5', '"Sim"'],
    'True',
    'True e False são os dois valores booleanos em Python.'),

  q('Qual será a saída?',
    ['Ana', 'nome', 'Maria', 'Erro'],
    'Ana',
    'O print mostra o valor armazenado na variável.',
    'nome = "Ana"\nprint(nome)'),

  q('Qual nome de variável é válido em Python?',
    ['2idade', 'meu nome', 'minha_idade', 'nome-completo'],
    'minha_idade',
    'O caractere _ pode ser usado nos nomes das variáveis.'),

  q('O que significa = em uma atribuição?',
    ['Comparar dois valores', 'Guardar um valor', 'Multiplicar', 'Dividir'],
    'Guardar um valor',
    'O sinal = atribui um valor a uma variável.')
];

export const aula3 = [
  q('Qual operador realiza uma soma?',
    ['+', '-', '*', '/'],
    '+',
    'O sinal + realiza uma adição.'),

  q('Qual operador realiza uma multiplicação?',
    ['x', '*', '+', '%'],
    '*',
    'Em Python, usamos * para multiplicar.'),

  q('Qual é o resultado de 5 + 3?',
    ['2', '8', '15', '53'],
    '8',
    'Somando 5 e 3, temos 8.'),

  q('Qual é o resultado?',
    ['4', '6', '8', '12'],
    '8',
    'O operador * faz a multiplicação.',
    'print(4 * 2)'),

  q('Qual operador realiza uma divisão?',
    ['%', '//', '/', '**'],
    '/',
    'O operador / realiza uma divisão comum.'),

  q('Qual é o resultado de 10 - 4?',
    ['14', '6', '2', '40'],
    '6',
    'A subtração de 4 de 10 resulta em 6.'),

  q('Qual é o resultado de 2 ** 3?',
    ['6', '8', '9', '5'],
    '8',
    'O operador ** calcula potências. 2 elevado a 3 é 8.'),

  q('O que faz o operador %?',
    ['Multiplica', 'Retorna o resto da divisão', 'Eleva ao quadrado', 'Soma'],
    'Retorna o resto da divisão',
    'O operador % calcula o resto de uma divisão.'),

  q('Qual é a saída?',
    ['1', '2', '3', '4'],
    '2',
    '10 dividido por 5 resulta em 2.',
    'print(10 // 5)'),

  q('Qual operação é realizada primeiro?',
    ['A soma', 'A multiplicação', 'A subtração', 'Todas ao mesmo tempo'],
    'A multiplicação',
    'A multiplicação tem prioridade sobre a soma.',
    '2 + 3 * 4')
];

export const aula4 = [
  q('Qual função recebe dados digitados pelo usuário?',
    ['print()', 'input()', 'type()', 'int()'],
    'input()',
    'input() permite receber uma entrada digitada pelo usuário.'),

  q('O que faz este comando?',
    ['Mostra um número', 'Pede o nome do usuário', 'Apaga o nome', 'Fecha o programa'],
    'Pede o nome do usuário',
    'input() mostra a pergunta e aguarda uma resposta.',
    'nome = input("Seu nome: ")'),

  q('O que input() retorna normalmente?',
    ['Uma string', 'Um número inteiro', 'Uma lista', 'Um booleano'],
    'Uma string',
    'input() retorna texto, mesmo quando o usuário digita números.'),

  q('Como converter um texto para inteiro?',
    ['str()', 'int()', 'float()', 'print()'],
    'int()',
    'int() converte um valor válido para número inteiro.'),

  q('Qual função converte um valor para número decimal?',
    ['float()', 'bool()', 'input()', 'type()'],
    'float()',
    'float() permite converter valores numéricos para decimais.'),

  q('Qual comando mostra o valor digitado?',
    ['print(nome)', 'input(nome)', 'nome()', 'show(nome)'],
    'print(nome)',
    'A variável nome guarda a entrada e print() exibe esse valor.',
    'nome = input("Nome: ")'),

  q('Qual é a finalidade de str()?',
    ['Converter para texto', 'Somar números', 'Apagar dados', 'Multiplicar'],
    'Converter para texto',
    'str() converte um valor para string.'),

  q('Qual comando lê um número inteiro corretamente?',
    ['idade = int(input("Idade: "))', 'idade = print("Idade: ")', 'idade = str(18)', 'idade = 18()'],
    'idade = int(input("Idade: "))',
    'input() recebe o texto e int() o converte para inteiro.'),

  q('O que acontece com nome após o usuário digitar Ana?',
    ['Guarda "Ana"', 'Guarda 0', 'Guarda True', 'Fica vazio'],
    'Guarda "Ana"',
    'O valor digitado é armazenado na variável nome.',
    'nome = input("Digite seu nome: ")'),

  q('Para que servem print() e input()?',
    ['Ambos fazem a mesma coisa', 'print() exibe e input() recebe', 'Ambos fazem cálculos', 'Ambos encerram o programa'],
    'print() exibe e input() recebe',
    'print() mostra informações; input() recebe dados do usuário.')
];

export const aula5 = [
  q('Qual comando mostra uma mensagem?',
    ['input()', 'print()', 'float()', 'int()'],
    'print()',
    'print() é usado para exibir informações.'),

  q('Qual será a saída?',
    ['12', '7', '5', 'Erro'],
    '12',
    'Os valores são somados antes de serem exibidos.',
    'a = 7\nb = 5\nprint(a + b)'),

  q('Qual variável armazena um texto?',
    ['nome = "Naja"', 'nome = 10', 'nome = True', 'nome = 2.5'],
    'nome = "Naja"',
    'Um texto entre aspas é uma string.'),

  q('Qual é o resultado de 9 % 2?',
    ['4', '1', '2', '0'],
    '1',
    '9 dividido por 2 deixa resto 1.'),

  q('Qual função recebe uma resposta do usuário?',
    ['print()', 'input()', 'sum()', 'len()'],
    'input()',
    'input() permite digitar informações.'),

  q('Qual é a saída?',
    ['Python', '3', '6', 'Erro'],
    '6',
    'O valor da variável x é multiplicado por 2.',
    'x = 3\nprint(x * 2)'),

  q('Qual é o tipo do valor 4.5?',
    ['int', 'str', 'float', 'bool'],
    'float',
    'Um número com parte decimal é do tipo float.'),

  q('Qual comando utiliza uma variável corretamente?',
    ['print(idade)', 'print idade', 'idade(print)', 'print = idade'],
    'print(idade)',
    'print() recebe o valor a ser exibido entre parênteses.'),

  q('O que acontece neste código?',
    ['Aparece 15', 'Aparece 10', 'Aparece 5', 'Ocorre erro'],
    'Aparece 15',
    'O valor de x é atualizado antes do print.',
    'x = 10\nx = x + 5\nprint(x)'),

  q('Qual é a saída final?',
    ['Olá, Naja', 'nome', 'Olá, nome', 'Erro'],
    'Olá, Naja',
    'O texto é unido ao valor guardado na variável.',
    'nome = "Naja"\nprint("Olá, " + nome)')
];

export function sortearQuestoes(questoes) {
  return [...questoes]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);
}
