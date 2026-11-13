# AnaCode

<p align="center">
  <img src="./assets/logotipo_anacode.png" alt="Logo do AnaCode" width="280"/>
</p>

<p align="center">
  Aprenda. Programe. Evolua.
</p>

---

## 1. Visão Geral e Requisitos

O **AnaCode** é um aplicativo mobile educacional desenvolvido em **React Native**, com o objetivo de ensinar lógica de programação e Python para iniciantes, de forma leve, visual e gamificada.

A proposta do aplicativo é unir estudo, prática e motivação, utilizando uma identidade visual própria, uma mascote chamada **Naja** e mecânicas de progressão inspiradas em plataformas educacionais.

### Motivação

A motivação do projeto surgiu da ideia de tornar o aprendizado de programação mais acessível, amigável e interessante para quem está começando. Aprender a programar pode parecer difícil inicialmente, por isso o AnaCode busca reduzir essa barreira por meio de uma experiência interativa, com conteúdos organizados e atividades práticas.

### Objetivo

Oferecer uma plataforma de aprendizagem de programação para iniciantes, permitindo que o usuário estude conteúdos, pratique por meio de exercícios, acompanhe sua evolução e interaja com outros estudantes.

### Telas principais

O aplicativo possui sete telas principais:

1. **Biblioteca:** reúne os conteúdos disponíveis para estudo.
2. **Aulas:** apresenta os portfólios com explicações e exemplos de programação.
3. **Jornada:** organiza a sequência de atividades e o progresso do usuário.
4. **Lição:** apresenta exercícios interativos para praticar os conteúdos.
5. **Comunidade:** permite compartilhar dúvidas e interagir com outros estudantes.
6. **Conquistas:** apresenta os objetivos e recompensas desbloqueados.
7. **Perfil:** reúne informações pessoais e estatísticas de aprendizagem.

As telas de Login e Cadastro também fazem parte do aplicativo, mas não são contabilizadas entre as sete telas principais, conforme a orientação do professor.

### Armazenamento de dados

O aplicativo utiliza o **Firebase**, com Firebase Authentication para autenticação dos usuários e Firebase Realtime Database para armazenamento e sincronização dos dados.

O banco de dados permite armazenar e recuperar informações dos usuários, atualizar seu progresso e gerenciar publicações e comentários da comunidade.

A funcionalidade de Comunidade contempla as operações de CRUD:

- **Create:** criação de publicações e comentários.
- **Read:** leitura de publicações e comentários.
- **Update:** edição de publicações.
- **Delete:** exclusão de publicações.

### Interação com o dispositivo

Foi utilizado o atuador de vibração do celular por meio da biblioteca **Expo Haptics**, proporcionando feedback tátil durante determinadas interações, como respostas de exercícios e ações na comunidade.

---

## 2. Tecnologias Utilizadas

O projeto foi desenvolvido utilizando:

- **React Native:** desenvolvimento da aplicação mobile.
- **Expo:** ambiente de desenvolvimento e execução.
- **JavaScript:** linguagem de programação utilizada.
- **React Navigation:** gerenciamento da navegação entre telas.
  - Native Stack Navigator.
  - Bottom Tab Navigator.
- **Firebase Authentication:** autenticação dos usuários.
- **Firebase Realtime Database:** armazenamento e sincronização de dados.
- **Expo Haptics:** implementação de feedback tátil.
- **Expo Vector Icons:** utilização de ícones.
- **React Native Safe Area Context:** tratamento das áreas seguras do dispositivo.

---

## 3. Funcionalidades

### 4.1 Biblioteca

A Biblioteca funciona como o espaço central de acesso aos conteúdos educacionais.

Funcionalidades:

- Exibição dos portfólios disponíveis.
- Identificação de conteúdos bloqueados e liberados.
- Acesso aos materiais de estudo.
- Integração com a Jornada.
- Desbloqueio progressivo dos conteúdos conforme a evolução do usuário.

### 4.2 Aulas

As aulas apresentam os conteúdos teóricos que preparam o usuário para realizar as atividades.

Funcionalidades:

- Explicações sobre os conceitos de programação.
- Apresentação de exemplos de código Python.
- Demonstração das saídas dos códigos.
- Organização dos assuntos por aula.
- Dicas e mensagens da mascote Naja.
- Acesso direto à atividade correspondente.

### 4.3 Jornada

A Jornada organiza a progressão do usuário pelas atividades do aplicativo.

Funcionalidades:

- Exibição das lições disponíveis, concluídas e bloqueadas.
- Desbloqueio progressivo das atividades.
- Indicação visual do progresso.
- Identificação de atividades concluídas e gabaritadas.

A próxima atividade é liberada quando o usuário alcança pelo menos 3 acertos em 5 perguntas.

### 4.4 Lição

A tela de Lição permite que o usuário pratique os conteúdos estudados por meio de exercícios interativos.

Funcionalidades:

- Sorteio de cinco questões a partir de um banco de perguntas.
- Apresentação de alternativas.
- Verificação das respostas.
- Feedback visual para acertos e erros.
- Explicações após a verificação.
- Apresentação do resultado ao finalizar a atividade.
- Atualização de XP, nível, recordes e estatísticas.
- Possibilidade de refazer atividades.

O sistema preserva o melhor resultado obtido em cada lição, evitando que uma tentativa posterior com desempenho inferior apague o recorde anterior.

As atividades também possuem uma classificação especial para resultados perfeitos.

### 4.5 Comunidade

A Comunidade permite que os usuários compartilhem dúvidas e interajam com outros estudantes.

Funcionalidades:

- Criação de publicações.
- Visualização das publicações existentes.
- Edição das próprias publicações.
- Exclusão das próprias publicações.
- Inclusão de comentários.
- Visualização dos comentários.
- Identificação dos autores das publicações e interações.
- Atualização dos dados utilizando o Firebase.

### 4.6 Conquistas

A tela de Conquistas apresenta recompensas que incentivam o usuário a continuar estudando e praticando.

Funcionalidades:

- Exibição de conquistas bloqueadas e desbloqueadas.
- Classificação por raridade.
- Contabilização das conquistas obtidas.
- Desbloqueio baseado em XP, acertos, erros e atividades concluídas.
- Conquista especial de Platina ao completar todas as demais conquistas.

### 4.7 Perfil

O Perfil reúne informações pessoais e indicadores da evolução do usuário.

Funcionalidades:

- Exibição do nome e e-mail.
- Apresentação do nível atual.
- Exibição do XP acumulado.
- Quantidade de atividades concluídas.
- Estatísticas de acertos e erros.
- Acompanhamento do progresso.
- Opção de sair da conta.

### 4.8 Login e Cadastro

O aplicativo possui um sistema de autenticação integrado ao Firebase Authentication.

Funcionalidades:

- Cadastro utilizando nome, e-mail e senha.
- Login com uma conta existente.
- Validação dos campos.
- Mensagens amigáveis para erros de autenticação.
- Criação automática do perfil do usuário no Realtime Database.
- Recuperação dos dados durante novos acessos.

---

## 5. Identidade Visual

O AnaCode possui uma identidade visual própria, desenvolvida para proporcionar uma experiência agradável e intuitiva.

A interface utiliza um tema claro, com tons de verde, creme e grafite, mantendo consistência entre as telas e os componentes.

### Elementos visuais

- Logotipo próprio.
- Mascote original.
- Paleta de cores padronizada.
- Botões e componentes reutilizáveis.
- Ícones para identificação das funcionalidades.
- Feedback visual durante as interações.

---

## 6. Mascote do Projeto — Naja

A **Naja** é a mascote oficial do AnaCode. Sua personalidade combina humor, expressividade e incentivo, acompanhando o usuário durante o aprendizado.

Ela foi desenvolvida para tornar a experiência mais próxima e descontraída, aparecendo em diferentes situações do aplicativo.

### Expressões da Naja

As diferentes expressões permitem que a mascote reaja aos acontecimentos e transmita mensagens ao usuário.

<p align="center">
  <img src="./assets/naja/naja_feliz.png" width="130" alt="Naja feliz"/>
  <img src="./assets/naja/naja_professora.png" width="130" alt="Naja professora"/>
  <img src="./assets/naja/naja_orgulhosa.png" width="130" alt="Naja orgulhosa"/>
  <img src="./assets/naja/naja_empolgada.png" width="130" alt="Naja empolgada"/>
</p>

<p align="center">
  <img src="./assets/naja/naja_confusa.png" width="130" alt="Naja confusa"/>
  <img src="./assets/naja/naja_desconfiada.png" width="130" alt="Naja desconfiada"/>
  <img src="./assets/naja/naja_decepcionada.png" width="130" alt="Naja decepcionada"/>
  <img src="./assets/naja/naja_chocada.png" width="130" alt="Naja chocada"/>
</p>

---

## 7. Demonstração

Nesta seção serão adicionadas imagens e GIFs demonstrando as principais funcionalidades do aplicativo.

### Telas do aplicativo

#### Biblioteca
![Tela da Biblioteca](./assets/telasExemplos/biblioteca.jpeg)

#### Aulas
![Tela das Aulas](./assets/telasExemplos/aulas.jpeg)

#### Jornada
![Tela da Jornada](./assets/telasExemplos/jornada.jpeg)

#### Lição
![Tela da Lição](./assets/telasExemplos/licao.jpeg)

#### Comunidade
![Tela da Comunidade](./assets/telasExemplos/comunidade.jpeg)

#### Conquistas
![Tela de Conquistas](./assets/telasExemplos/conquistas.jpeg)

#### Perfil
![Tela de Conquistas](./assets/telasExemplos/perfil.jpeg)

### Demonstrações em GIF

#### Fluxo de estudo
![Demonstração do fluxo de estudo](./assets/telasExemplos/estudo.gif)

#### Realização de atividades
![Demonstração das atividades](./assets/telasExemplos/licoes.gif)

#### Interação na comunidade
![Demonstração da comunidade](./assets/telasExemplos/comunidade.gif)

---

## 8. Estrutura do Projeto

```text
anacode/
├── assets/
│   ├── naja/
│   └── logotipo_anacode.png
├── components/
│   ├── Botao.js
│   ├── BotaoVoltar.js
│   └── NajaMensagem.js
├── config/
│   └── config.js
├── data/
│   ├── aulas.js
│   └── questoes.js
├── screens/
│   ├── BibliotecaScreen.js
│   ├── ComunidadeScreen.js
│   ├── ConquistasScreen.js
│   ├── JornadaScreen.js
│   ├── LicaoScreen.js
│   ├── LoginScreen.js
│   └── PerfilScreen.js
├── App.js
└── README.md
```

---

## 9. Aprendizados

Durante o desenvolvimento do AnaCode, foram aplicados e aprimorados conhecimentos relacionados a:

- Desenvolvimento de interfaces mobile com React Native.
- Navegação entre telas com React Navigation.
- Utilização de componentes funcionais e Hooks.
- Integração com Firebase Authentication.
- Armazenamento e recuperação de dados com Realtime Database.
- Implementação de operações CRUD.
- Gerenciamento de estados e atualização de informações.
- Utilização de bibliotecas externas.
- Implementação de feedback tátil com Expo Haptics.
- Organização, modularização e refatoração de código.

O desenvolvimento também proporcionou experiência na integração de diferentes funcionalidades em uma única aplicação, mantendo a consistência visual e a organização do código.

---

## 10. Próximos Passos

Como possíveis evoluções futuras para o AnaCode, destacam-se:

- Ampliação do banco de questões.
- Inclusão de novos conteúdos e linguagens de programação.
- Implementação de recuperação de senha.
- Personalização do avatar do usuário.
- Expansão do sistema de conquistas.
- Implementação de ranking entre usuários.
- Inclusão de novas interações na comunidade.

---

## 11. Autor

**Davi Pinheiro Ferreira**

Projeto desenvolvido para a disciplina **CCP150 — Desenvolvimento de Aplicativos Móveis**.

