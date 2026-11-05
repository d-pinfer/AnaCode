export const aula1 = [
  {
    enunciado: 'Qual comando mostra uma mensagem na tela?',
    codigo: '',
    alternativas: ['print()', 'input()', 'int()'],
    correta: 'print()',
    explicacao: 'print() exibe informações na tela.'
  },
  {
    enunciado: 'Qual será a saída deste código?',
    codigo: 'print("Olá, mundo!")',
    alternativas: ['Olá, mundo!', 'print', 'Erro'],
    correta: 'Olá, mundo!',
    explicacao: 'print() exibe o texto escrito entre aspas.'
  },
  {
    enunciado: 'Complete o código para mostrar uma mensagem.',
    codigo: '_____("Bem-vindo!")',
    alternativas: ['print', 'input', 'float'],
    correta: 'print',
    explicacao: 'Utilizamos print() para exibir mensagens.'
  },
  {
    enunciado: 'Qual código mostra a palavra Python?',
    codigo: '',
    alternativas: ['print("Python")', 'input("Python")', 'Python()'],
    correta: 'print("Python")',
    explicacao: 'A função print() mostra o texto informado.'
  },
  {
    enunciado: 'O que acontece ao executar este código?',
    codigo: 'print("Anacode")',
    alternativas: ['Mostra Anacode', 'Cria uma variável', 'Pede uma resposta'],
    correta: 'Mostra Anacode',
    explicacao: 'O código mostra a palavra Anacode na tela.'
  },
  {
    enunciado: 'Qual símbolo inicia um comentário em Python?',
    codigo: '',
    alternativas: ['#', '//', '/*'],
    correta: '#',
    explicacao: 'Em Python, comentários de uma linha começam com #.'
  },
  {
    enunciado: 'O que será exibido?',
    codigo: 'print(5)',
    alternativas: ['5', '"5"', 'Nada'],
    correta: '5',
    explicacao: 'O número 5 é exibido na tela.'
  },
  {
    enunciado: 'Qual linha contém um erro de sintaxe?',
    codigo: '',
    alternativas: ['print("Oi")', 'print("Oi)', 'print(10)'],
    correta: 'print("Oi)',
    explicacao: 'O texto precisa ter aspas de abertura e fechamento.'
  },
  {
    enunciado: 'Complete o código para mostrar o número 10.',
    codigo: 'print(____)',
    alternativas: ['10', 'dez', 'print'],
    correta: '10',
    explicacao: 'Podemos passar diretamente um número para print().'
  },
  {
    enunciado: 'Qual será a saída?',
    codigo: 'print("2 + 3")',
    alternativas: ['2 + 3', '5', 'Erro'],
    correta: '2 + 3',
    explicacao: 'Como está entre aspas, Python mostra o texto, sem calcular.'
  }
];

export const aula2 = [
  {
    enunciado: 'Qual é o valor da variável idade?',
    codigo: 'idade = 18',
    alternativas: ['18', 'idade', '0'],
    correta: '18',
    explicacao: 'A variável idade recebeu o valor 18.'
  },
  {
    enunciado: 'Complete o código para armazenar o nome Ana.',
    codigo: 'nome = _____',
    alternativas: ['"Ana"', 'Ana', 'print(Ana)'],
    correta: '"Ana"',
    explicacao: 'Textos (strings) devem ser escritos entre aspas.'
  },
  {
    enunciado: 'Qual será a saída do código?',
    codigo: 'x = 10\nx = 20\nprint(x)',
    alternativas: ['10', '20', '30'],
    correta: '20',
    explicacao: 'A segunda atribuição substitui o valor anterior de x.'
  },
  {
    enunciado: 'Qual é o tipo de dado de preco?',
    codigo: 'preco = 19.90',
    alternativas: ['int', 'float', 'str'],
    correta: 'float',
    explicacao: 'Números decimais são representados pelo tipo float.'
  },
  {
    enunciado: 'Qual código armazena corretamente um número inteiro?',
    codigo: '',
    alternativas: ['quantidade = 5', 'quantidade == 5', '5 = quantidade'],
    correta: 'quantidade = 5',
    explicacao: 'Utilizamos = para atribuir um valor a uma variável.'
  },
  {
    enunciado: 'Qual será a saída?',
    codigo: 'nome = "Naja"\nprint(nome)',
    alternativas: ['nome', 'Naja', '"nome"'],
    correta: 'Naja',
    explicacao: 'print(nome) mostra o conteúdo da variável.'
  },
  {
    enunciado: 'Qual alternativa identifica o erro?',
    codigo: '2nome = "Ana"',
    alternativas: [
      'Variáveis não podem começar com números',
      'O texto deveria estar sem aspas',
      'Faltou usar print()'
    ],
    correta: 'Variáveis não podem começar com números',
    explicacao: 'Nomes de variáveis não podem começar com números.'
  },
  {
    enunciado: 'O que será exibido?',
    codigo: 'idade = 20\nprint(type(idade))',
    alternativas: ["<class 'int'>", "<class 'str'>", "<class 'float'>"],
    correta: "<class 'int'>",
    explicacao: 'type() identifica o tipo da variável. Nesse caso, int.'
  },
  {
    enunciado: 'Qual será o resultado?',
    codigo: 'numero = "10"\nprint(type(numero))',
    alternativas: ["<class 'int'>", "<class 'str'>", "<class 'float'>"],
    correta: "<class 'str'>",
    explicacao: 'Mesmo contendo números, "10" é uma string porque está entre aspas.'
  },
  {
    enunciado: 'Complete o código para converter um texto em inteiro.',
    codigo: 'idade = _____("18")',
    alternativas: ['int', 'str', 'float'],
    correta: 'int',
    explicacao: 'A função int() converte o texto "18" no número inteiro 18.'
  }
];

export const aula3 = [
  {
    enunciado: 'Qual operador utilizamos para somar dois números?',
    codigo: '',
    alternativas: ['+', '-', '*'],
    correta: '+',
    explicacao: 'O operador + realiza a soma de dois valores.'
  },
  {
    enunciado: 'Qual será a saída deste código?',
    codigo: 'print(5 + 3)',
    alternativas: ['8', '53', '2'],
    correta: '8',
    explicacao: 'O Python soma 5 + 3 e mostra o resultado 8.'
  },
  {
    enunciado: 'Complete o código para multiplicar dois números.',
    codigo: 'resultado = 4 _____ 3',
    alternativas: ['*', '+', '/'],
    correta: '*',
    explicacao: 'O operador * é utilizado para multiplicação.'
  },
  {
    enunciado: 'Qual será o resultado?',
    codigo: 'print(10 - 4)',
    alternativas: ['14', '6', '40'],
    correta: '6',
    explicacao: 'Subtraindo 4 de 10, obtemos 6.'
  },
  {
    enunciado: 'Qual operador realiza uma divisão?',
    codigo: '',
    alternativas: ['/', '*', '%'],
    correta: '/',
    explicacao: 'O operador / realiza a divisão entre valores.'
  },
  {
    enunciado: 'O que será exibido?',
    codigo: 'print(2 * 5)',
    alternativas: ['7', '10', '25'],
    correta: '10',
    explicacao: 'A multiplicação de 2 por 5 resulta em 10.'
  },
  {
    enunciado: 'Qual será o resultado da expressão?',
    codigo: 'print(2 + 3 * 4)',
    alternativas: ['20', '14', '24'],
    correta: '14',
    explicacao: 'A multiplicação acontece antes da soma: 3 * 4 = 12, depois 2 + 12 = 14.'
  },
  {
    enunciado: 'Qual operador calcula o resto de uma divisão?',
    codigo: '',
    alternativas: ['%', '/', '//'],
    correta: '%',
    explicacao: 'O operador % retorna o resto de uma divisão.'
  },
  {
    enunciado: 'O que será exibido neste código?',
    codigo: 'print(10 % 3)',
    alternativas: ['1', '3', '0'],
    correta: '1',
    explicacao: '10 dividido por 3 deixa resto 1.'
  },
  {
    enunciado: 'Qual será a saída?',
    codigo: 'x = 5\ny = 2\nprint(x ** y)',
    alternativas: ['10', '25', '7'],
    correta: '25',
    explicacao: 'O operador ** representa potência. Assim, 5 elevado a 2 resulta em 25.'
  }
];

export const aula4 = [
  {
    enunciado: 'Qual função permite receber uma informação do usuário?',
    codigo: '',
    alternativas: ['input()', 'print()', 'type()'],
    correta: 'input()',
    explicacao: 'A função input() permite que o usuário digite uma informação.'
  },
  {
    enunciado: 'O que este código faz?',
    codigo: 'nome = input("Seu nome: ")',
    alternativas: [
      'Pede o nome do usuário',
      'Mostra o nome Python',
      'Cria o número 10'
    ],
    correta: 'Pede o nome do usuário',
    explicacao: 'input() mostra a mensagem e espera uma resposta do usuário.'
  },
  {
    enunciado: 'Complete o código para pedir a idade.',
    codigo: 'idade = _____("Digite sua idade: ")',
    alternativas: ['input', 'print', 'float'],
    correta: 'input',
    explicacao: 'Usamos input() para receber a idade digitada pelo usuário.'
  },
  {
    enunciado: 'Qual tipo de dado a função input() retorna?',
    codigo: 'nome = input("Nome: ")',
    alternativas: ['str', 'int', 'float'],
    correta: 'str',
    explicacao: 'input() retorna o texto digitado como uma string.'
  },
  {
    enunciado: 'Qual código recebe um número inteiro?',
    codigo: '',
    alternativas: [
      'idade = int(input("Idade: "))',
      'idade = print("Idade: ")',
      'idade = str("Idade: ")'
    ],
    correta: 'idade = int(input("Idade: "))',
    explicacao: 'int() converte para inteiro o texto recebido pelo input().'
  },
  {
    enunciado: 'O usuário digitou Ana. O que será exibido?',
    codigo: 'nome = input("Nome: ")\nprint(nome)',
    alternativas: ['Ana', 'nome', 'input'],
    correta: 'Ana',
    explicacao: 'A variável nome guarda a resposta digitada e print() mostra seu conteúdo.'
  },
  {
    enunciado: 'O usuário digitou 5. Qual será a saída?',
    codigo: 'numero = int(input("Número: "))\nprint(numero + 2)',
    alternativas: ['7', '52', '5'],
    correta: '7',
    explicacao: 'int() converte o texto 5 em número. Depois, 5 + 2 resulta em 7.'
  },
  {
    enunciado: 'Qual função converte um texto em número decimal?',
    codigo: '',
    alternativas: ['float()', 'int()', 'print()'],
    correta: 'float()',
    explicacao: 'float() converte um valor válido em número decimal.'
  },
  {
    enunciado: 'O usuário digitou 10. Qual será o resultado?',
    codigo: 'x = input("Número: ")\nprint(x + "5")',
    alternativas: ['105', '15', 'Erro'],
    correta: '105',
    explicacao: 'input() retorna texto. Por isso, "10" + "5" resulta em "105".'
  },
  {
    enunciado: 'Complete o código para receber um preço decimal.',
    codigo: 'preco = _____(input("Preço: "))',
    alternativas: ['float', 'print', 'str'],
    correta: 'float',
    explicacao: 'float() permite converter a entrada em um número decimal válido.'
  }
];

export const aula5 = [
  {
    enunciado: 'Qual será a saída deste código?',
    codigo: 'nome = "Naja"\nprint("Olá, " + nome)',
    alternativas: ['Olá, Naja', 'Olá, nome', 'Naja + nome'],
    correta: 'Olá, Naja',
    explicacao: 'O operador + junta os dois textos, formando "Olá, Naja".'
  },
  {
    enunciado: 'Qual será o resultado?',
    codigo: 'x = 10\ny = 5\nprint(x + y * 2)',
    alternativas: ['30', '20', '25'],
    correta: '20',
    explicacao: 'Primeiro fazemos 5 * 2 = 10. Depois, 10 + 10 = 20.'
  },
  {
    enunciado: 'Complete o código para exibir o dobro de um número.',
    codigo: 'numero = 6\nprint(numero _____ 2)',
    alternativas: ['*', '+', '%'],
    correta: '*',
    explicacao: 'Multiplicar um número por 2 permite calcular seu dobro.'
  },
  {
    enunciado: 'Qual alternativa recebe uma idade inteira?',
    codigo: '',
    alternativas: [
      'idade = int(input("Idade: "))',
      'idade = print("Idade: ")',
      'idade = input(int("Idade: "))'
    ],
    correta: 'idade = int(input("Idade: "))',
    explicacao: 'input() recebe o valor digitado e int() o converte para inteiro.'
  },
  {
    enunciado: 'Qual será a saída?',
    codigo: 'a = 8\nb = 3\nprint(a % b)',
    alternativas: ['2', '5', '11'],
    correta: '2',
    explicacao: '8 dividido por 3 deixa resto 2.'
  },
  {
    enunciado: 'Qual é o tipo da variável resultado?',
    codigo: 'resultado = 10 / 2',
    alternativas: ['float', 'int', 'str'],
    correta: 'float',
    explicacao: 'Em Python 3, o operador / retorna um float, mesmo quando a divisão é exata.'
  },
  {
    enunciado: 'O usuário digitou 4. O que será exibido?',
    codigo: 'numero = int(input("Número: "))\nprint(numero ** 2)',
    alternativas: ['16', '8', '42'],
    correta: '16',
    explicacao: 'O número 4 é elevado ao quadrado, resultando em 16.'
  },
  {
    enunciado: 'Qual linha apresenta um nome de variável inválido?',
    codigo: '',
    alternativas: [
      'minha_idade = 20',
      '2idade = 20',
      'idade2 = 20'
    ],
    correta: '2idade = 20',
    explicacao: 'Uma variável em Python não pode começar com um número.'
  },
  {
    enunciado: 'Qual será o resultado?',
    codigo: 'x = "10"\ny = 5\nprint(int(x) + y)',
    alternativas: ['15', '105', 'Erro'],
    correta: '15',
    explicacao: 'int(x) converte o texto "10" em inteiro. Depois somamos 10 + 5.'
  },
  {
    enunciado: 'Qual será a saída do programa?',
    codigo: 'nome = "Ana"\nidade = 18\nprint(nome, idade)',
    alternativas: ['Ana 18', 'nome idade', 'Anaidade'],
    correta: 'Ana 18',
    explicacao: 'print() mostra os valores separados por um espaço quando usamos vírgula.'
  }
];

// Sorteia 5 questões da aula escolhida
export function sortearQuestoes(aula) {
  const questoes = [...aula];

  questoes.sort(() => Math.random() - 0.5);

  return questoes.slice(0, 5);
}
