/* ============================================================
   TUDO QUE MUDA NO SITE FICA AQUI.

   MÚSICAS
   titulo:    nome da faixa
   detalhe:   estilo, participação, ano...
   lancamento: data que aparece no quadro (opcional)
   audio:     arquivo que toca no player (ex.: "musicas/minha-faixa.mp3")
   download:  (opcional) só preencha se quiser liberar a faixa para baixar. Aceita arquivo da pasta, Google Drive, Dropbox ou o link da faixa no SoundCloud ou Beatport.
              No Drive, o arquivo precisa estar como "Qualquer pessoa com o link".
   onda:      desenho da onda (opcional)
   ============================================================ */
window.SITE = {
  musicas: [
    { titulo: "Tá Pegando Fogo", detalhe: "Radio Original Mix", lancamento: "23/12", audio: "musicas/ta-pegando-fogo.mp3", download: "https://www.beatport.com/pt/release/ta-pegando-fogo/7840464", onda: [29,34,22,27,36,68,55,38,32,28,22,33,27,40,39,65,54,36,34,29,24,33,39,77,59,67,46,34,29,26,30,23,33,32,51,64,43,33,34,24,32,25,53,70,61,63,44,27,34,23,31,30,28,33,59,60,44,26,35,28,33,32,70,65,66,57,40,36,26,24,28,27,39,25,27,30,26,31,26,33,30,27,25,30,30,28,29,66,92,85,89,89,84,83,83,88,87,85,79,80,89,88,86,81,77,85,88,85,82,78,82,90,88,81,79,79,87,86,52,62,66,48,53,88,84,85,84,87,87,83,84,80,88,87,86,82,79,88,88,86,82,79,88,85,84,84,80,83,86,84,83,84,80,85,85,85,82,79,34,34,26,39,32,72,47,30,25,50,64,21,19,21,58,73,45,31,19,60,58,28,35,79,89,66,43,29,19,69,44,20,21,23,73,62,41,31,21,72,43,22,52,86,83,59,37,26,23,80,34,30,36,52,75,60,45,33,38,76,35,36,66,90,80,57,38,34,39,75,25,17,22,51,73,51,35,26,39,72,31,18,78,85,66,46,29,19,22,19,16,12,17,14,11,15,14,18,17,11,14,15,15,13,20,16,14,18,13,16,17,23,24,20,20,17,20,22,21,23,30,30,25,73,84,84,89,90,90,85,87,84,89,87,85,86,81,88,87,86,86,77,88,87,85,83,79,85,88,84,84,77,82,87,84,84,81,79,52,53,56,69,62,88,89,90,84,87,85,89,90,85,83,83,90,89,83,83,81,90,88,87,80,81,89,88,87,82,84,85,88,86,83,83,83,87,88,56,38,29,33,30,75,81,80,85,87,87,79,83,82,87,86,82,80,80,88,87,85,80,81,87,83,83,83,80,85,84,82,85,86,83,83,85,85,84,80,52,52,53,56,26] },
    { titulo: "Lost In The Club", detalhe: "Radio Original Mix", lancamento: "30/12", audio: "musicas/lost-in-the-club-previa.mp3", onda: [13,39,35,38,42,58,40,41,53,30,50,50,39,34,32,41,21,51,45,22,42,35,29,47,76,38,52,59,35,70,95,43,65,72,56,55,73,63,40,24,72,47,77,78,66,67,75,46,61,87,35,40,72,25,79,93,15,78,82,38,57,97,25,42,90,24,67,95,34,68,75,55,61,82,55,45,39,62,54,74,73,50,64,74,54,65,79,31,34,71,31,78,89,50,73,81,37,56,98,30,48,68,17,72,98,24,72,77,46,64,85,43,45,75,51,62,83,62,59,75,72,62,67,75,38,34,71,34,80,84,29,73,80,38,54,94,24,41,69,12,76,98,41,79,81,36,56,88,40,48,53,43,59,89,52,56,68,64,54,66,74,36,62,74,43,78,81,38,74,78,50,62,88,30,43,71,16,74,97,11,74,82,42,61,95,29,45,56,35,66,91,48,76,70,58,60,73,64,43,29,71,47,78,77,42,68,76,53,63,87,37,53,87,26,83,48,26,80,52,47,69,95,40,48,65,36,67,92,41,66,75,54,59,79,54,48,37,61,50,74,72,59,60,73,44,59,85,44,36,75,38,77,87,33,70,84,40,62,95,24,48,91,17,69,96,24,67,77,41,58,82,48,58,58,57,56,82,71,55,63,75,49,65,82,39,34,72,34,75,85,44,72,79,35,58,92,33,57,73,27,75,94,29,76,81,38,60,89,39,51,75,41,59,87,55,52,58,32,59,63,28,46,29,39,49,79,37,46,71,42,42,63,50,31,46,29,18,76,58,30,74,50,16,54,63,31,50,33,30,69,72,21,65,64,34,58,67,22,51,59,30,47,78,27,41,68,35,40,62,44,39,54,35,30,84,46,26,78,49,20,58,58,21,43,18,7,40,34,9,31,21,5,14,12,3,7,4,2,2,2] },
    { titulo: "Stayin' Alive", detalhe: "Tilty Bootleg", audio: "musicas/stayin-alive-tilty-bootleg.mp3", download: "https://soundcloud.com/tiltymusic/stayin-alive-tilty-bootleg", onda: [73,73,73,73,71,70,68,66,72,73,73,73,72,71,69,66,70,73,73,73,72,71,70,67,68,73,73,73,73,71,71,59,17,17,85,84,86,86,86,84,83,84,88,84,85,85,88,83,83,84,87,86,84,86,85,86,83,83,85,88,84,85,85,87,83,82,86,86,38,29,29,32,46,32,38,37,35,28,30,27,49,36,34,34,37,39,34,33,36,43,43,43,51,34,45,42,57,37,42,29,27,32,80,83,86,85,84,82,88,84,88,84,85,85,86,80,85,87,86,86,84,86,84,84,83,89,86,88,86,87,85,85,81,87,50,51,87,84,86,84,83,85,88,84,86,79,83,83,83,83,89,88,85,69,69,68,64,65,72,71,71,70,69,64,29,27,28,23,22,24,80,84,85,82,83,86,87,85,87,84,85,83,84,84,87,87,86,89,86,86,83,87,88,90,88,89,86,86,85,86,87,88,59,55,89,86,84,83,88,88,90,88,90,85,85,83,87,86,86,87,86,51,37,36,36,36,39,39,36,35,30,30,32,32,28,35,43,29,48,36,38,26,38,34,31,30,39,45,38,41,35,34,31,33,39,42,38,36,36,46,35,39,32,37,45,35,34,35,40,40,42,37,38,25,29,33,31,28,26,28,51,83,82,85,87,86,86,87,86,87,80,84,86,88,85,86,86,85,81,83,86,88,86,87,88,85,86,81,86,87,89,86,72,57,68,80,85,86,87,87,87,87,85,84,81,86,86,88,85,86,87,84,80,86,85,87,86,86,87,83,83,82,86,86,88,84,72,54,62,80,86,85,86,85,85,86,82,83,84,85,86,87,83,86,85,79,19,19,19,19,19,20,19,19,15,19,19,20,18,20,19,19,19,17,17,17,17,16,17,17,17,12,17,17,17,16,17,17,17,16] },
    { titulo: "Set Contest", detalhe: "DJ Set", audio: "musicas/set-contest.mp3", onda: [22,22,22,21,22,22,24,27,34,35,32,38,42,57,58,59,58,60,57,58,59,59,58,48,30,52,37,30,30,29,32,34,38,59,59,58,59,58,59,57,60,58,44,18,33,43,33,60,72,74,74,71,75,59,72,73,72,66,75,72,40,20,23,21,29,31,27,32,31,33,36,39,41,37,14,16,31,74,73,72,74,74,75,58,70,73,60,32,37,34,37,40,21,47,74,73,64,73,73,57,39,44,41,44,53,40,45,11,11,26,75,75,71,71,75,76,59,75,74,64,74,76,70,54,55,54,46,34,32,36,42,42,40,50,45,35,27,22,55,70,67,70,69,67,66,31,12,45,50,48,51,37,40,42,45,42,38,24,22,46,66,61,63,71,70,71,67,54,49,74,95,93,84,95,94,76,93,95,80,32,32,36,40,41,40,37,30,29,25,78,93,94,82,93,76,47,26,33,31,29,75,75,74,74,74,75,59,73,74,69,22,21,22,25,26,25,29,32,30,46,72,74,74,75,74,71,64,70,59,32,28,29,29,27,24,64,74,74,75,79,74,66,75,78,79,56,45,39,36,30,32,33,28,28,26,65,75,73,72,78,73,71,80,85,91,90,53,23,26,35,39,41,39,28,84,79,84,81,84,82,73,13,22,27,30,33,43,42,38,26,88,80,85,82,80,85,78,87,75,86,77,67,67,73,75,60,77,75,74,34,27,28,43,17,12,37,25,24,14,30,16,21,21,71,77,61,68,51,39,37,34,27,87,87,83,75,86,87,70,89,86,52,87,87,67,20,18,24,28,34,33,31,28,21,14,69,88,85,56,53,61,48,32,32,27,55,82,77,77,77,80,76,75,79,80,56,37,38,34,30,27,25,33,38,38,38,39,40,50,26,26,23,66,79,77,77,79,80,72,7] }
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
    beatport: "https://www.beatport.com/pt/artist/tilty/2534633",
    youtube: "https://www.youtube.com/watch?v=-fAoQY3i5sw",
    spotify: "https://open.spotify.com/intl-pt/artist/68jso3IvyMuFpCkwFpBbX8",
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
