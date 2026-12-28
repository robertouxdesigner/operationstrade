const SETUP_FAMILIAS = ["Price Action", "Continuação de alta", "Rompimento", "Reteste na alta", "Order Block", "Reversão de tendência"];
const SETUPS = [
{
"id": 1,
"familia": "Price Action",
"nome": "ROMPE E RETESTA",
"lado": "compra",
"sub": "A resistência rompida vira suporte.",
"img": "img/setup-01.jpg",
"lembrar": "Atravessar a porta, voltar para conferir se ela ficou aberta e seguir.",
"campos": [
[
"Como reconhecer",
"O preço rompe suporte/resistência, retorna ao nível e não consegue voltar para dentro da faixa."
],
[
"Gatilho de entrada",
"Entrada quando o reteste segura e surge candle de continuação na direção do rompimento."
],
[
"Stop lógico",
"Do outro lado do nível retestado, além do pavio do reteste."
],
[
"Armadilha",
"Entrar no primeiro toque sem esperar o preço provar que aceitou o novo lado."
],
[
"Exemplo no WIN",
"Resistência em 132.000: rompe, volta a 132.005, segura e retoma. Estudo de compra com stop abaixo de 131.980."
]
]
},
{
"id": 2,
"familia": "Price Action",
"nome": "PULLBACK",
"lado": "compra",
"sub": "A tendência respira e volta.",
"img": "img/setup-02.jpg",
"lembrar": "O corredor respira sem mudar de direção.",
"campos": [
[
"Como reconhecer",
"Após impulso, o preço corrige de forma ordenada até suporte, VWAP ou média, sem perder a estrutura."
],
[
"Gatilho de entrada",
"Retomada na direção original: candle de força ou rompimento da máxima/mínima da correção."
],
[
"Stop lógico",
"Além do extremo do pullback."
],
[
"Armadilha",
"Confundir reversão com pausa e comprar uma correção que continua caindo."
],
[
"Exemplo no WIN",
"WIN sobe até 132.200, corrige à VWAP em 132.080 e volta a subir; stop abaixo do fundo da correção."
]
]
},
{
"id": 3,
"familia": "Price Action",
"nome": "QUEBRA DE ESTRUTURA",
"lado": "venda",
"sub": "Perde a LTA e o último fundo.",
"img": "img/setup-03.jpg",
"lembrar": "A escada muda de sentido: os degraus passam a apontar para o outro lado.",
"campos": [
[
"Como reconhecer",
"Em tendência de alta, perde o último fundo relevante; em baixa, rompe o último topo relevante."
],
[
"Gatilho de entrada",
"Fechamento além do nível estrutural e, idealmente, follow-through ou reteste."
],
[
"Stop lógico",
"Além do topo/fundo que originou a quebra."
],
[
"Armadilha",
"Chamar qualquer oscilação pequena de mudança de estrutura."
],
[
"Exemplo no WIN",
"Fundos em 131.800 e 131.900; perder 131.900 com fechamento enfraquece a sequência de alta."
]
]
},
{
"id": 4,
"familia": "Price Action",
"nome": "FALSO ROMPIMENTO",
"lado": "venda",
"sub": "Varre o topo e volta pra dentro.",
"img": "img/setup-04.jpg",
"lembrar": "É o chute na trave: passa da linha, mas não vira gol.",
"campos": [
[
"Como reconhecer",
"O preço ultrapassa o nível, não aceita o novo lado e fecha de volta dentro da faixa."
],
[
"Gatilho de entrada",
"Entrada contrária após o retorno e confirmação de fraqueza do lado que rompeu."
],
[
"Stop lógico",
"Além do extremo do falso rompimento."
],
[
"Armadilha",
"Tentar adivinhar o topo/fundo antes de o preço voltar para dentro."
],
[
"Exemplo no WIN",
"WIN espeta 132.040 acima de 132.000, fecha em 131.970 e perde a mínima do candle: vendedores retomaram a porta."
]
]
},
{
"id": 5,
"familia": "Continuação de alta",
"nome": "TRIÂNGULO ASCENDENTE",
"lado": "compra",
"sub": "Fundos subindo contra o mesmo teto.",
"img": "img/setup-05.jpg",
"lembrar": "Uma fila empurrando uma porta que não cede: cada tentativa nasce mais perto dela.",
"campos": [
[
"Como reconhecer",
"Resistência horizontal e fundos cada vez mais altos."
],
[
"Gatilho de entrada",
"Fechamento acima da resistência com follow-through ou reteste bem-sucedido."
],
[
"Stop lógico",
"Abaixo do último fundo ascendente ou de volta sob a resistência."
],
[
"Armadilha",
"Comprar só porque o desenho parece bonito, antes do rompimento."
],
[
"Exemplo no WIN",
"Topos repetidos em 132.000 e fundos 131.800 → 131.880 → 131.940; a pressão compradora está subindo."
]
]
},
{
"id": 6,
"familia": "Continuação de alta",
"nome": "BANDEIRA DE ALTA",
"lado": "compra",
"sub": "Mastro forte, correção curta.",
"img": "img/setup-06.jpg",
"lembrar": "Um mastro forte e uma bandeira descansando antes de tremular de novo.",
"campos": [
[
"Como reconhecer",
"Impulso de alta seguido de correção curta, inclinada ou lateral, com volume menor."
],
[
"Gatilho de entrada",
"Rompimento da máxima da bandeira/correção."
],
[
"Stop lógico",
"Abaixo da mínima da correção."
],
[
"Armadilha",
"Correção longa e profunda demais: já pode ser outra estrutura."
],
[
"Exemplo no WIN",
"Sobe de 131.700 a 132.100 e corrige até 132.000 sem perder a VWAP; romper 132.060 reativa a compra."
]
]
},
{
"id": 7,
"familia": "Continuação de alta",
"nome": "XÍCARA E ALÇA",
"lado": "compra",
"sub": "Fundo redondo, alça curta, rompe.",
"img": "img/setup-07.jpg",
"lembrar": "Uma tigela que se enche devagar e uma alça curta antes de transbordar.",
"campos": [
[
"Como reconhecer",
"Queda arredondada, recuperação gradual até a antiga resistência e pequena correção (alça)."
],
[
"Gatilho de entrada",
"Rompimento da borda da xícara após a alça segurar."
],
[
"Stop lógico",
"Abaixo da mínima da alça."
],
[
"Armadilha",
"Forçar o padrão em qualquer curva, sem borda clara."
],
[
"Exemplo no WIN",
"Borda em 132.000, fundo arredondado em 131.600 e alça segurando 131.920; compra só após aceitar acima da borda."
]
]
},
{
"id": 8,
"familia": "Continuação de alta",
"nome": "CUNHA DESCENDENTE",
"lado": "compra",
"sub": "A correção estreita e rompe pra cima.",
"img": "img/setup-08.jpg",
"lembrar": "Uma mola sendo comprimida enquanto desce devagar.",
"campos": [
[
"Como reconhecer",
"Topos e fundos descendentes convergindo, com perda de força vendedora dentro de contexto maior de alta."
],
[
"Gatilho de entrada",
"Rompimento da linha superior da cunha e follow-through."
],
[
"Stop lógico",
"Abaixo do último fundo da cunha."
],
[
"Armadilha",
"Operar cunha contra uma tendência maior muito forte sem confirmação."
],
[
"Exemplo no WIN",
"WIN corrige de 132.200 a 131.950 em cunha; romper a linha superior mostra que a correção perdeu força."
]
]
},
{
"id": 9,
"familia": "Rompimento",
"nome": "PERDE O SUPORTE",
"lado": "venda",
"sub": "Topos caindo até o piso ceder.",
"img": "img/setup-09.jpg",
"lembrar": "O piso cede e o preço cai para o andar de baixo.",
"campos": [
[
"Como reconhecer",
"Suporte testado é perdido com fechamento abaixo e continuação."
],
[
"Gatilho de entrada",
"Venda no rompimento confirmado ou no reteste do suporte perdido."
],
[
"Stop lógico",
"Acima do suporte perdido."
],
[
"Armadilha",
"Vender no pavio abaixo, sem fechamento nem aceitação."
],
[
"Exemplo no WIN",
"Suporte 131.650; fecha em 131.610, tenta voltar e falha: o piso virou teto."
]
]
},
{
"id": 10,
"familia": "Rompimento",
"nome": "ROMPE A RESISTÊNCIA",
"lado": "compra",
"sub": "Fecha forte acima do teto.",
"img": "img/setup-10.jpg",
"lembrar": "O teto abre e o preço entra no andar de cima.",
"campos": [
[
"Como reconhecer",
"Resistência clara é rompida com fechamento acima e follow-through."
],
[
"Gatilho de entrada",
"Compra após aceitação acima ou reteste que segura."
],
[
"Stop lógico",
"Abaixo da resistência rompida."
],
[
"Armadilha",
"Perseguir candle esticado, longe do stop."
],
[
"Exemplo no WIN",
"Resistência 132.000; fecha 132.045 e o próximo candle não devolve o nível."
]
]
},
{
"id": 11,
"familia": "Rompimento",
"nome": "ROMPE E RETESTA",
"lado": "venda",
"sub": "O suporte rompido vira teto.",
"img": "img/setup-11.jpg",
"lembrar": "Depois de atravessar, o preço volta para testar se a porta continua aberta.",
"campos": [
[
"Como reconhecer",
"É a versão de rompimento do primeiro setup: nível rompido é revisitado e defendido."
],
[
"Gatilho de entrada",
"Continuação após o reteste segurar do lado novo."
],
[
"Stop lógico",
"Do outro lado do nível e do extremo do reteste."
],
[
"Armadilha",
"Achar que todo retorno ao nível é reteste; se fecha de volta, falhou."
],
[
"Exemplo no WIN",
"Rompe 132.000, retesta 132.005 e sobe. Se fechar em 131.960, a leitura compradora perde força."
]
]
},
{
"id": 12,
"familia": "Rompimento",
"nome": "PERDE E RECUPERA",
"lado": "compra",
"sub": "Fura o suporte e fecha de volta.",
"img": "img/setup-12.jpg",
"lembrar": "Cai no buraco, mas sai rápido: quem vendeu no fundo ficou preso.",
"campos": [
[
"Como reconhecer",
"Preço perde suporte, não aceita abaixo e recupera o nível com força."
],
[
"Gatilho de entrada",
"Compra após recuperar o suporte e confirmar com follow-through."
],
[
"Stop lógico",
"Abaixo da mínima da varrida."
],
[
"Armadilha",
"Comprar enquanto ainda está caindo, só porque ‘barateou’."
],
[
"Exemplo no WIN",
"Perde 131.650 até 131.600, fecha de volta em 131.690 e continua: a perda foi rejeitada."
]
]
},
{
"id": 13,
"familia": "Reteste na alta",
"nome": "RETESTE DA LTB",
"lado": "compra",
"sub": "Rompe a LTB e volta nela.",
"img": "img/setup-13.jpg",
"lembrar": "A ladeira que segurava a queda vira rampa de apoio.",
"campos": [
[
"Como reconhecer",
"LTB é a linha de tendência de baixa ligando topos descendentes. O preço rompe e volta a testá-la por cima."
],
[
"Gatilho de entrada",
"Compra quando o reteste da LTB segura e o preço retoma."
],
[
"Stop lógico",
"Abaixo da LTB retestada."
],
[
"Armadilha",
"Desenhar a linha onde convém, ligando pontos sem relevância."
],
[
"Exemplo no WIN",
"Topos 132.200, 132.050 e 131.950 formam a LTB; romper e segurar sobre ela muda o papel da linha."
]
]
},
{
"id": 14,
"familia": "Reteste na alta",
"nome": "RETESTE DO TOPO",
"lado": "compra",
"sub": "O último topo rompido segura.",
"img": "img/setup-14.jpg",
"lembrar": "O antigo teto vira piso.",
"campos": [
[
"Como reconhecer",
"Após romper um topo, o preço corrige até ele e encontra compradores."
],
[
"Gatilho de entrada",
"Retomada após defender o topo rompido."
],
[
"Stop lógico",
"Abaixo do topo retestado."
],
[
"Armadilha",
"Entrar antes de ver defesa; o preço pode atravessar de volta."
],
[
"Exemplo no WIN",
"Topo 132.000 rompido; correção para em 132.010 e volta a subir."
]
]
},
{
"id": 15,
"familia": "Reteste na alta",
"nome": "VARRIDA E RETESTE",
"lado": "compra",
"sub": "Varre o fundo e volta na zona.",
"img": "img/setup-15.jpg",
"lembrar": "Alguém sacode a árvore, recolhe as maçãs caídas e o preço volta.",
"campos": [
[
"Como reconhecer",
"Uma queda rápida busca stops abaixo de um fundo/suporte, recupera o nível e depois retesta com calma."
],
[
"Gatilho de entrada",
"Compra no reteste que segura após a recuperação."
],
[
"Stop lógico",
"Abaixo da mínima da varrida."
],
[
"Armadilha",
"Confundir varrida com início de queda forte; a recuperação rápida é a chave."
],
[
"Exemplo no WIN",
"WIN cai a 131.600 abaixo do suporte 131.650, recupera e retesta 131.660 sem perder."
]
]
},
{
"id": 16,
"familia": "Reteste na alta",
"nome": "ZONA DE DEMANDA",
"lado": "compra",
"sub": "Volta na base de onde saiu a alta.",
"img": "img/setup-16.jpg",
"lembrar": "Uma prateleira onde compradores já mostraram que aparecem.",
"campos": [
[
"Como reconhecer",
"Faixa de preço onde houve reação compradora forte anteriormente."
],
[
"Gatilho de entrada",
"Sinal de rejeição/retomada dentro da zona, não apenas o toque."
],
[
"Stop lógico",
"Abaixo da zona de demanda."
],
[
"Armadilha",
"Tratar a zona como parede garantida; ela pode falhar."
],
[
"Exemplo no WIN",
"Zona 131.800–131.850: WIN entra, deixa pavio inferior e fecha acima de 131.860."
]
]
},
{
"id": 17,
"familia": "Order Block",
"nome": "OB DE ALTA",
"lado": "compra",
"sub": "Último candle de baixa antes da alta.",
"img": "img/setup-17.jpg",
"lembrar": "A última sala onde os vendedores estavam antes de os compradores tomarem o prédio.",
"campos": [
[
"Como reconhecer",
"Último candle/faixa de baixa antes de impulso comprador que quebra estrutura. O retorno a essa faixa é a zona de interesse."
],
[
"Gatilho de entrada",
"Reação compradora ao revisitar o OB, com confirmação no candle."
],
[
"Stop lógico",
"Abaixo do OB."
],
[
"Armadilha",
"Marcar qualquer candle vermelho como OB, sem impulso nem quebra de estrutura depois."
],
[
"Exemplo no WIN",
"Candle de baixa entre 131.850–131.900 precede alta até 132.200; retorno a 131.890 com rejeição é o estudo."
]
]
},
{
"id": 18,
"familia": "Order Block",
"nome": "OB DE BAIXA",
"lado": "venda",
"sub": "Último candle de alta antes da queda.",
"img": "img/setup-18.jpg",
"lembrar": "A última sala dos compradores antes de os vendedores assumirem.",
"campos": [
[
"Como reconhecer",
"Último candle/faixa de alta antes de impulso vendedor que quebra estrutura."
],
[
"Gatilho de entrada",
"Rejeição vendedora ao revisitar o OB."
],
[
"Stop lógico",
"Acima do OB."
],
[
"Armadilha",
"Vender no toque sem sinal de rejeição."
],
[
"Exemplo no WIN",
"Candle de alta 132.050–132.100 precede queda; retorno a 132.080 com pavio superior sugere defesa vendedora."
]
]
},
{
"id": 19,
"familia": "Order Block",
"nome": "OB QUE FALHA",
"lado": "venda",
"sub": "Fechou abaixo do OB: invalidou.",
"img": "img/setup-19.jpg",
"lembrar": "A sala de defesa é invadida: quem esperava apoio precisa sair.",
"campos": [
[
"Como reconhecer",
"Preço retorna ao OB, atravessa a faixa e aceita do outro lado."
],
[
"Gatilho de entrada",
"Operar a falha após fechamento através do OB e follow-through, ou simplesmente ficar de fora."
],
[
"Stop lógico",
"Do outro lado do OB atravessado."
],
[
"Armadilha",
"Insistir na ideia porque ‘OB sempre segura’. Não segura."
],
[
"Exemplo no WIN",
"OB comprador 131.850–131.900 é perdido com fechamento em 131.820: a zona virou resistência potencial."
]
]
},
{
"id": 20,
"familia": "Order Block",
"nome": "PAUSA NA DEMANDA",
"lado": "compra",
"sub": "Consolida em cima da zona e segue.",
"img": "img/setup-20.jpg",
"lembrar": "Compradores param para respirar sobre uma base firme.",
"campos": [
[
"Como reconhecer",
"Após impulso, lateralização curta acima/na borda de uma zona de demanda, sem perder o fundo."
],
[
"Gatilho de entrada",
"Rompimento da máxima da pausa."
],
[
"Stop lógico",
"Abaixo da mínima da pausa/zona."
],
[
"Armadilha",
"Pausa longa demais pode virar distribuição, não continuação."
],
[
"Exemplo no WIN",
"WIN sobe a 132.150, pausa entre 132.040–132.120 e rompe a máxima da pausa."
]
]
},
{
"id": 21,
"familia": "Reversão de tendência",
"nome": "ROMPE A LTB",
"lado": "compra",
"sub": "Topos caindo até a LTB romper.",
"img": "img/setup-21.jpg",
"lembrar": "A ladeira de queda é atravessada para cima.",
"campos": [
[
"Como reconhecer",
"Preço rompe a linha que ligava topos descendentes, encerrando a sequência visual de baixa."
],
[
"Gatilho de entrada",
"Fechamento acima da LTB com follow-through ou reteste."
],
[
"Stop lógico",
"Abaixo da LTB rompida."
],
[
"Armadilha",
"Um pavio acima da linha não é reversão confirmada."
],
[
"Exemplo no WIN",
"LTB ligando 132.200 → 132.000; fechar acima dela e segurar muda o viés de curto prazo."
]
]
},
{
"id": 22,
"familia": "Reversão de tendência",
"nome": "FUNDO MAIS ALTO",
"lado": "compra",
"sub": "Para de cair e rompe o último topo.",
"img": "img/setup-22.jpg",
"lembrar": "A escada para de descer: o novo degrau fica acima do anterior.",
"campos": [
[
"Como reconhecer",
"Após fundo importante, a correção forma fundo acima do anterior e rompe o topo intermediário."
],
[
"Gatilho de entrada",
"Compra no rompimento do topo entre os fundos ou no reteste."
],
[
"Stop lógico",
"Abaixo do fundo mais alto."
],
[
"Armadilha",
"Comprar só pelo fundo mais alto, sem romper o topo intermediário."
],
[
"Exemplo no WIN",
"Fundos 131.500 e 131.650; romper 131.850 confirma a virada de estrutura."
]
]
},
{
"id": 23,
"familia": "Reversão de tendência",
"nome": "PERDE A LTA",
"lado": "venda",
"sub": "Fundos subindo até a LTA quebrar.",
"img": "img/setup-23.jpg",
"lembrar": "A rampa de subida quebra.",
"campos": [
[
"Como reconhecer",
"LTA liga fundos ascendentes. Perder essa linha com fechamento enfraquece a alta."
],
[
"Gatilho de entrada",
"Venda após perda confirmada ou reteste da LTA por baixo."
],
[
"Stop lógico",
"Acima da LTA perdida."
],
[
"Armadilha",
"Vender no primeiro pavio abaixo em tendência ainda forte."
],
[
"Exemplo no WIN",
"Fundos 131.600, 131.800 e 131.950; fechar abaixo da LTA e falhar ao tentar voltar acende alerta vendedor."
]
]
},
{
"id": 24,
"familia": "Reversão de tendência",
"nome": "TOPO MAIS BAIXO",
"lado": "venda",
"sub": "Para de subir e perde o último fundo.",
"img": "img/setup-24.jpg",
"lembrar": "A escada para de subir: o novo teto fica abaixo do anterior.",
"campos": [
[
"Como reconhecer",
"Após topo importante, a recuperação forma topo mais baixo e perde o fundo intermediário."
],
[
"Gatilho de entrada",
"Venda na perda do fundo entre os topos ou no reteste."
],
[
"Stop lógico",
"Acima do topo mais baixo."
],
[
"Armadilha",
"Vender só porque fez topo menor, sem perder o fundo intermediário."
],
[
"Exemplo no WIN",
"Topos 132.300 e 132.150; perder 131.950 confirma a virada para baixo."
]
]
}
];
