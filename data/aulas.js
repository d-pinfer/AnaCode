export const aulas = [
  {
    id: 1,
    titulo: 'Primeiros Passos',
    descricao: 'Introdução ao Python',
    introducao: 'Toda grande aventura começa com uma primeira linha de código! Nesta aula, você vai conhecer o Python e aprender a mostrar mensagens na tela.',
    topicos: [
      {
        titulo: 'O que é Python?',
        texto: 'Python é uma linguagem de programação. Usamos suas instruções para criar programas, automatizar tarefas e resolver problemas. Ela é bastante indicada para quem está começando porque seus comandos são fáceis de ler.',
        dica: 'A Naja avisa: Python é o nome da linguagem. Eu sou uma cobra, mas não sou uma linguagem de programação!'
      },
      {
        titulo: 'Seu primeiro comando: print()',
        texto: 'A função print() serve para mostrar uma informação na tela. Colocamos o que queremos exibir dentro dos parênteses. Quando o conteúdo é um texto, ele precisa estar entre aspas.',
        codigo: 'print("Olá, mundo!")',
        saida: 'Olá, mundo!'
      },
      {
        titulo: 'Textos e números',
        texto: 'Um texto é chamado de string. Ele pode ser escrito entre aspas simples ou duplas. Já um número pode ser escrito sem aspas. Os dois podem ser mostrados com print().',
        codigo: 'print("Anacode")\nprint(10)',
        saida: 'Anacode\n10',
        dica: '"10" é um texto; 10 é um número. Eles parecem iguais na tela, mas têm tipos diferentes.'
      },
      {
        titulo: 'Comentários no código',
        texto: 'Um comentário é uma anotação para explicar o programa. Em Python, um comentário de uma linha começa com #. O computador ignora essa parte durante a execução.',
        codigo: '# Minha primeira mensagem\nprint("Oi, Naja!")',
        saida: 'Oi, Naja!'
      },
      {
        titulo: 'Letras maiúsculas importam',
        texto: 'Python diferencia letras maiúsculas de minúsculas. Por isso, print() e Print() não são a mesma coisa. Escrever o comando corretamente é essencial.',
        codigo: 'print("Funcionou!")',
        saida: 'Funcionou!'
      }
    ],
    resumo: [
      'Python é uma linguagem de programação.',
      'print() exibe informações na tela.',
      'Strings são textos escritos entre aspas.',
      'Números não precisam de aspas.',
      'Comentários começam com #.',
      'Python diferencia maiúsculas e minúsculas.'
    ],
    dicaFinal: 'Agora você já conhece seus primeiros comandos. Que tal colocar esse conhecimento à prova?'
  },
  {
    id: 2,
    titulo: 'Mundo das Variáveis',
    descricao: 'Variáveis e tipos de dados',
    introducao: 'Imagine uma mochila na qual você guarda informações para usar depois. As variáveis funcionam mais ou menos assim dentro de um programa!',
    topicos: [
      {
        titulo: 'O que é uma variável?',
        texto: 'Uma variável é um nome que usamos para guardar um valor. Esse valor pode ser um número, um texto ou outra informação. Podemos usar a variável em diferentes partes do programa.',
        codigo: 'idade = 18\nprint(idade)',
        saida: '18'
      },
      {
        titulo: 'Criando variáveis',
        texto: 'Para criar uma variável, escolhemos um nome e usamos o sinal de igual (=) para atribuir um valor. Em Python, não precisamos declarar o tipo da variável antes de usá-la.',
        codigo: 'nome = "Naja"\nnivel = 1\nprint(nome)\nprint(nivel)',
        saida: 'Naja\n1'
      },
      {
        titulo: 'Tipos de dados',
        texto: 'Os tipos de dados indicam que espécie de informação estamos usando. Os principais tipos iniciais são str (texto), int (número inteiro), float (número decimal) e bool (verdadeiro ou falso).',
        codigo: 'nome = "Naja"\nidade = 5\naltura = 1.5\nestudando = True'
      },
      {
        titulo: 'Como descobrir o tipo?',
        texto: 'A função type() permite verificar o tipo de um valor ou variável. Ela é muito útil quando precisamos entender melhor os dados.',
        codigo: 'numero = 10\nprint(type(numero))',
        saida: "<class 'int'>"
      },
      {
        titulo: 'Nomes de variáveis',
        texto: 'Os nomes podem conter letras, números e underline (_), mas não podem começar por número. Também não devem conter espaços. Prefira nomes claros para facilitar a leitura.',
        codigo: 'nome_aluno = "Ana"\nnota1 = 9\nprint(nome_aluno)',
        saida: 'Ana',
        dica: 'Evite nomes como x1 ou abc quando um nome mais explicativo fizer sentido.'
      },
      {
        titulo: 'Alterando valores',
        texto: 'Uma variável pode receber um novo valor durante a execução. O valor anterior é substituído pelo novo.',
        codigo: 'pontos = 10\npontos = 20\nprint(pontos)',
        saida: '20'
      }
    ],
    resumo: [
      'Variáveis guardam valores para usar depois.',
      'O sinal = atribui um valor a uma variável.',
      'str representa texto.',
      'int representa número inteiro.',
      'float representa número decimal.',
      'bool representa True ou False.',
      'type() identifica o tipo de um valor.'
    ],
    dicaFinal: 'Variáveis são como mochilas de informações! Agora que você aprendeu a usá-las, pode seguir na Jornada.'
  },
  {
    id: 3,
    titulo: 'Calculando Ideias',
    descricao: 'Operadores matemáticos',
    introducao: 'Chegou a hora de transformar o Python em uma calculadora! Nesta aula, você aprenderá a realizar operações e guardar resultados.',
    topicos: [
      {
        titulo: 'Adição e subtração',
        texto: 'Usamos + para somar e - para subtrair valores. O resultado pode ser mostrado diretamente ou armazenado em uma variável.',
        codigo: 'print(5 + 3)\nprint(10 - 4)',
        saida: '8\n6'
      },
      {
        titulo: 'Multiplicação',
        texto: 'Em Python, usamos o asterisco (*) para multiplicar. Não usamos a letra x.',
        codigo: 'print(4 * 3)',
        saida: '12',
        dica: 'O símbolo de multiplicação é * e não x. A Naja já tentou usar x e ficou confusa!'
      },
      {
        titulo: 'Divisão',
        texto: 'Usamos / para dividir. Em Python, a divisão comum retorna um número do tipo float, mesmo quando o resultado é exato.',
        codigo: 'print(10 / 2)',
        saida: '5.0'
      },
      {
        titulo: 'Divisão inteira',
        texto: 'O operador // realiza a divisão inteira, descartando a parte fracionária em divisões com números positivos. Isso é útil quando queremos saber quantas unidades completas cabem em uma quantidade.',
        codigo: 'print(10 // 3)',
        saida: '3'
      },
      {
        titulo: 'Resto da divisão',
        texto: 'O operador % devolve o resto de uma divisão. Ele pode ser usado, por exemplo, para descobrir se um número é par.',
        codigo: 'print(10 % 3)\nprint(8 % 2)',
        saida: '1\n0'
      },
      {
        titulo: 'Potência',
        texto: 'Para calcular uma potência, usamos dois asteriscos (**). Por exemplo, 2 ** 3 representa dois elevado à terceira potência.',
        codigo: 'print(2 ** 3)',
        saida: '8'
      },
      {
        titulo: 'Ordem das operações',
        texto: 'Python respeita a prioridade matemática das operações. Parênteses podem ser usados para mudar a ordem do cálculo.',
        codigo: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
        saida: '14\n20'
      },
      {
        titulo: 'Calculando com variáveis',
        texto: 'Podemos guardar números em variáveis e utilizá-los em expressões matemáticas. Isso torna o programa mais fácil de modificar.',
        codigo: 'preco = 10\nquantidade = 3\ntotal = preco * quantidade\nprint(total)',
        saida: '30'
      }
    ],
    resumo: [
      '+ realiza adição.',
      '- realiza subtração.',
      '* realiza multiplicação.',
      '/ realiza divisão comum.',
      '// realiza divisão inteira.',
      '% calcula o resto da divisão.',
      '** calcula potências.',
      'Parênteses ajudam a controlar a ordem das operações.'
    ],
    dicaFinal: 'Muito bem! O Python já pode ser sua calculadora particular. Agora pratique os operadores na Jornada!'
  },
  {
    id: 4,
    titulo: 'Conversando com o Código',
    descricao: 'Entrada de dados e conversões',
    introducao: 'Até agora, nossos programas exibiam informações. Mas e se o programa pudesse conversar com quem está usando? É isso que você vai aprender!',
    topicos: [
      {
        titulo: 'Conhecendo input()',
        texto: 'A função input() permite receber informações digitadas pelo usuário. Podemos escrever uma mensagem dentro dos parênteses para orientar a resposta.',
        codigo: 'nome = input("Qual é o seu nome? ")\nprint(nome)',
        dica: 'O input() espera que alguém digite uma resposta e pressione Enter.'
      },
      {
        titulo: 'input() retorna texto',
        texto: 'Mesmo que a pessoa digite um número, o input() devolve uma string. Isso significa que precisamos converter o valor antes de realizar alguns cálculos.',
        codigo: 'idade = input("Sua idade: ")\nprint(type(idade))',
        saida: "<class 'str'>"
      },
      {
        titulo: 'Convertendo para inteiro',
        texto: 'A função int() transforma um texto numérico válido em um número inteiro. É útil quando precisamos realizar contas com valores digitados.',
        codigo: 'idade = int(input("Sua idade: "))\nprint(idade + 1)',
        dica: 'Se a pessoa digitar letras no lugar de um número, a conversão poderá gerar um erro.'
      },
      {
        titulo: 'Convertendo para decimal',
        texto: 'A função float() converte um texto numérico válido em um número decimal. Em Python, usamos ponto para separar as casas decimais.',
        codigo: 'preco = float(input("Preço: "))\nprint(preco * 2)'
      },
      {
        titulo: 'Convertendo para texto',
        texto: 'A função str() transforma um valor em texto. Isso é útil quando queremos juntar uma mensagem com um número usando o operador +.',
        codigo: 'idade = 18\nprint("Idade: " + str(idade))',
        saida: 'Idade: 18'
      },
      {
        titulo: 'Juntando textos',
        texto: 'Quando usamos + entre strings, o Python concatena os textos, ou seja, junta os conteúdos em uma única mensagem.',
        codigo: 'nome = "Ana"\nprint("Olá, " + nome + "!")',
        saida: 'Olá, Ana!'
      },
      {
        titulo: 'Um programa interativo',
        texto: 'Agora podemos combinar entrada, conversão, cálculo e saída em um único programa.',
        codigo: 'numero = int(input("Digite um número: "))\ndobro = numero * 2\nprint(dobro)',
        dica: 'Se o usuário digitar 5, o programa exibirá 10.'
      }
    ],
    resumo: [
      'input() recebe informações digitadas pelo usuário.',
      'O resultado de input() é sempre uma string.',
      'int() converte valores numéricos válidos para inteiro.',
      'float() converte valores numéricos válidos para decimal.',
      'str() transforma valores em texto.',
      'O operador + pode juntar strings.',
      'Podemos combinar entrada, processamento e saída.'
    ],
    dicaFinal: 'Agora seus programas conseguem conversar com as pessoas! A Naja quer ver você arrasando nos exercícios.'
  },
  {
    id: 5,
    titulo: 'Desafio Final',
    descricao: 'Revisão de Python',
    introducao: 'Você chegou à última etapa do Vale das Variáveis! Vamos revisar tudo que aprendemos e combinar os conceitos em exemplos práticos.',
    topicos: [
      {
        titulo: 'Revisão: print()',
        texto: 'A função print() mostra informações na tela. Ela pode exibir textos, números, valores de variáveis e resultados de operações.',
        codigo: 'print("Olá!")\nprint(5 + 5)',
        saida: 'Olá!\n10'
      },
      {
        titulo: 'Revisão: variáveis',
        texto: 'Variáveis guardam informações. Podemos criar uma variável usando = e alterar seu conteúdo ao longo do programa.',
        codigo: 'pontos = 10\npontos = pontos + 5\nprint(pontos)',
        saida: '15'
      },
      {
        titulo: 'Revisão: tipos de dados',
        texto: 'Os principais tipos estudados são str, int, float e bool. Eles representam textos, inteiros, decimais e valores lógicos.',
        codigo: 'nome = "Naja"\nidade = 5\nnota = 9.5\naprovado = True'
      },
      {
        titulo: 'Revisão: operadores',
        texto: 'Os operadores permitem realizar cálculos. É importante lembrar a diferença entre divisão comum (/), divisão inteira (//), resto (%) e potência (**).',
        codigo: 'print(7 + 3)\nprint(7 // 3)\nprint(7 % 3)\nprint(2 ** 3)',
        saida: '10\n2\n1\n8'
      },
      {
        titulo: 'Revisão: ordem das operações',
        texto: 'As multiplicações e divisões têm prioridade sobre somas e subtrações, exceto quando usamos parênteses para alterar a ordem.',
        codigo: 'resultado = (2 + 3) * 3\nprint(resultado)',
        saida: '15'
      },
      {
        titulo: 'Revisão: entrada de dados',
        texto: 'input() recebe uma resposta como texto. Quando precisamos de um número inteiro, usamos int(input(...)). Para transformar um valor em texto, usamos str().',
        codigo: 'idade = int(input("Idade: "))\nprint(idade)'
      },
      {
        titulo: 'Mini projeto: saudação da Naja',
        texto: 'Vamos juntar os conceitos em um pequeno programa: criar uma variável, guardar um texto e exibir uma mensagem personalizada.',
        codigo: 'nome = "Naja"\nprint("Olá, " + nome)',
        saida: 'Olá, Naja',
        dica: 'Se você entende cada linha desse exemplo, já percorreu um bom caminho no Python!'
      }
    ],
    resumo: [
      'print() exibe mensagens; input() recebe respostas.',
      'Variáveis guardam valores usando =.',
      'str é texto; int é inteiro; float é decimal; bool é lógico.',
      'Os operadores matemáticos permitem realizar cálculos.',
      'Variáveis podem ser atualizadas.',
      'Uma mesma atividade pode combinar vários conceitos.'
    ],
    dicaFinal: 'A Naja está orgulhosa! Revise o que precisar e encare o Desafio Final.'
  }
];

export function obterAula(id) {
  return aulas.find(aula => aula.id === Number(id));
}
