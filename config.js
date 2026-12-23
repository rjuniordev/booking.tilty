/* ============================================================
   TUDO QUE MUDA NO SITE FICA AQUI.

   MÚSICAS
   titulo:    nome da faixa
   detalhe:   estilo, participação, ano...
   lancamento: data que aparece no quadro (opcional)
   audio:     arquivo que toca no player (ex.: "musicas/minha-faixa.mp3")
   download:  (opcional) só preencha se quiser liberar a faixa para baixar. Aceita arquivo da pasta, Google Drive ou Dropbox.
              No Drive, o arquivo precisa estar como "Qualquer pessoa com o link".
   onda:      desenho da onda (opcional)
   ============================================================ */
window.SITE = {
  musicas: [
    { titulo: "Tá Pegando Fogo", detalhe: "Radio Original Mix", lancamento: "23/12", audio: "musicas/ta-pegando-fogo-previa.mp3", onda: [14,18,10,23,22,6,13,11,5,22,11,23,38,59,51,51,35,31,28,22,14,10,27,12,10,19,13,9,30,8,14,22,5,22,36,10,12,24,62,53,45,44,33,24,28,14,13,30,13,11,21,11,12,27,4,21,22,7,60,72,55,43,30,62,54,45,48,32,25,27,14,13,28,5,12,18,6,10,26,9,13,20,13,20,16,27,9,10,54,55,47,50,30,28,28,12,15,30,8,13,17,8,13,15,22,14,8,19,30,70,66,45,36,48,55,50,51,31,30,30,16,14,26,16,10,9,17,11,6,26,11,13,22,10,22,32,5,13,33,59,51,53,33,32,29,18,17,10,30,16,7,20,14,10,32,12,15,23,15,70,75,53,45,29,63,55,47,41,31,27,19,21,14,25,13,15,8,10,15,23,8,17,13,11,26,25,14,15,10,12,17,10,23,13,17,10,11,12,23,9,18,14,21,20,14,17,19,13,16,15,6,15,14,24,14,16,17,13,12,22,15,17,25,57,85,89,81,95,65,58,98,70,60,95,77,55,88,81,60,85,86,59,79,87,61,75,84,65,63,96,62,55,96,72,54,94,73,60,88,82,58,82,81,58,74,79,61,70,82,69,65,91,71,53,95,69,55,88,71,54,84,76,61,80,86,68,81,81,63,66,84,64,54,93,69,58,91,75,53,88,76,55,27,32,59,41,29,62,48,19,46,43,14,59,58,94,77,59,94,81,65,89,77,53,79,87,51,76,92,62,71,91,64,70,95,65,44,94,78,53,89,81,59,86,82,58,82,83,59,74,93,58,66,94,63,58,97,68,60,92,71,60,90,77,56,82,74,60,77,79,64,75,89,61,65,92,65,52,95,66,54,81,58,43,61,52,34,43,38,24,26,24,16,15,14,8,6,5,2,2] },
    { titulo: "Lost In The Club", detalhe: "Radio Original Mix", lancamento: "30/12", audio: "musicas/lost-in-the-club-previa.mp3", onda: [13,39,35,38,42,58,40,41,53,30,50,50,39,34,32,41,21,51,45,22,42,35,29,47,76,38,52,59,35,70,95,43,65,72,56,55,73,63,40,24,72,47,77,78,66,67,75,46,61,87,35,40,72,25,79,93,15,78,82,38,57,97,25,42,90,24,67,95,34,68,75,55,61,82,55,45,39,62,54,74,73,50,64,74,54,65,79,31,34,71,31,78,89,50,73,81,37,56,98,30,48,68,17,72,98,24,72,77,46,64,85,43,45,75,51,62,83,62,59,75,72,62,67,75,38,34,71,34,80,84,29,73,80,38,54,94,24,41,69,12,76,98,41,79,81,36,56,88,40,48,53,43,59,89,52,56,68,64,54,66,74,36,62,74,43,78,81,38,74,78,50,62,88,30,43,71,16,74,97,11,74,82,42,61,95,29,45,56,35,66,91,48,76,70,58,60,73,64,43,29,71,47,78,77,42,68,76,53,63,87,37,53,87,26,83,48,26,80,52,47,69,95,40,48,65,36,67,92,41,66,75,54,59,79,54,48,37,61,50,74,72,59,60,73,44,59,85,44,36,75,38,77,87,33,70,84,40,62,95,24,48,91,17,69,96,24,67,77,41,58,82,48,58,58,57,56,82,71,55,63,75,49,65,82,39,34,72,34,75,85,44,72,79,35,58,92,33,57,73,27,75,94,29,76,81,38,60,89,39,51,75,41,59,87,55,52,58,32,59,63,28,46,29,39,49,79,37,46,71,42,42,63,50,31,46,29,18,76,58,30,74,50,16,54,63,31,50,33,30,69,72,21,65,64,34,58,67,22,51,59,30,47,78,27,41,68,35,40,62,44,39,54,35,30,84,46,26,78,49,20,58,58,21,43,18,7,40,34,9,31,21,5,14,12,3,7,4,2,2,2] }
  ],

  /* AGENDA: "mapa" é o endereço que abre no Google Maps; "link" (opcional) é o dos ingressos */
  agenda: [
    { data: "26/12", dia: "Sábado", evento: "Maza Lounge", local: "Av. Amândio Cabral, 1078, Centro, Balneário Barra do Sul, SC", mapa: "Maza Lounge, Av. Amândio Cabral, 1078, Balneário Barra do Sul, SC" }
  ],

  /* FOTOS PARA FLYER: "arquivo" é a foto que o contratante baixa; "mini" é a versão leve que aparece no site. */
  fotos: {
    lista: [
      { nome: "Braços cruzados", arquivo: "fotos/tilty-bracos-cruzados.jpg", mini: "fotos/mini/tilty-bracos-cruzados.webp" },
      { nome: "Olhando de lado", arquivo: "fotos/tilty-olhando-de-lado.jpg", mini: "fotos/mini/tilty-olhando-de-lado.webp" },
      { nome: "Mãos juntas", arquivo: "fotos/tilty-maos-juntas.jpg", mini: "fotos/mini/tilty-maos-juntas.webp" },
      { nome: "Segurando o capuz 1", arquivo: "fotos/tilty-segurando-capuz-1.jpg", mini: "fotos/mini/tilty-segurando-capuz-1.webp" },
      { nome: "Segurando o capuz 2", arquivo: "fotos/tilty-segurando-capuz-2.jpg", mini: "fotos/mini/tilty-segurando-capuz-2.webp" },
      { nome: "Ajustando os óculos 1", arquivo: "fotos/tilty-ajustando-oculos-1.jpg", mini: "fotos/mini/tilty-ajustando-oculos-1.webp" },
      { nome: "Ajustando os óculos 2", arquivo: "fotos/tilty-ajustando-oculos-2.jpg", mini: "fotos/mini/tilty-ajustando-oculos-2.webp" }
    ],
    /* LOGO para baixar: "clara: true" mostra o quadro com fundo branco (para a logo preta aparecer) */
    logos: [
      { nome: "Logo branca", arquivo: "fotos/tilty-logo-branca.png" },
      { nome: "Logo preta", arquivo: "fotos/tilty-logo-preta.png", clara: true }
    ]
  },

  /* LABELS por onde as músicas saem */
  labels: [
    { nome: "House Lab", logo: "img/label-house-lab.png", link: "https://soundcloud.com/houselabrcds" },
    { nome: "Underxpression", logo: "img/label-underxpression.png", link: "https://soundcloud.com/underxpressionrec" }
  ],

  /* PLATAFORMAS: cole o link do seu perfil. A logo aparece sempre; com o link ela vira clicável */
  plataformas: {
    beatport: "",
    youtube: "",
    spotify: "",
    soundcloud: "https://soundcloud.com/tiltymusic"
  },

  /* CONTADOR do rodapé: "inicio" é de onde a contagem parte. Não mude a "chave": ela guarda o total, e trocar zera a contagem */
  contador: { inicio: 100, chave: "v0eb516285edd2fd0/visualizacoes" },

  /* CONTATO: o que ficar vazio não aparece no site */
  contato: {
    whatsapp: "554788640735",   // só números, com DDI e DDD
    email: "",
    instagram: "",  // sem @
    soundcloud: ""  // vazio = sem botão; o link fica na logo, em plataformas
  }
};
