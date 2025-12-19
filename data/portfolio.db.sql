BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "login_attempts" (
	"ip_address"	TEXT,
	"attempts"	INTEGER DEFAULT 0,
	"last_attempt"	DATETIME DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY("ip_address")
);
CREATE TABLE IF NOT EXISTS "portfolio_entries" (
	"id"	INTEGER,
	"video_name"	VARCHAR(255) NOT NULL,
	"video_url"	TEXT,
	"description"	TEXT NOT NULL,
	"technologies"	VARCHAR(500),
	"project_type"	VARCHAR(50) DEFAULT 'personal',
	"created_at"	DATETIME DEFAULT CURRENT_TIMESTAMP,
	"updated_at"	DATETIME DEFAULT CURRENT_TIMESTAMP,
	"project_types"	VARCHAR(200) DEFAULT 'web',
	"priority"	VARCHAR(10) DEFAULT 'media',
	PRIMARY KEY("id" AUTOINCREMENT)
);
INSERT INTO "portfolio_entries" VALUES (9,'10 Erros 3D','https://badrng.net/Portifolio/Videos/10Erros3D.mp4','Jogo de 10 erros em 3D ressaltando erros em obras','Unity, C#','personal','2025-10-14 14:46:22','2025-10-14 14:46:22','web','baixa');
INSERT INTO "portfolio_entries" VALUES (10,'Apresentação Neostrata','https://badrng.net/Portifolio/Videos/ApresentacaoNeostrata.mp4','Interatividade AR usada em apresentação dos produtos em feira','Unity, C#','personal','2025-10-14 14:51:10','2025-10-14 14:51:34','web,feira','baixa');
INSERT INTO "portfolio_entries" VALUES (11,'Corrida Pecuária','https://badrng.net/Portifolio/Videos/Boizinho.mp4','Jogo estilo infinit runner com variações de cenário','Unity, C#','personal','2025-10-14 14:54:26','2025-10-14 14:54:26','web,feira','alta');
INSERT INTO "portfolio_entries" VALUES (12,'Um bonde passou aqui','https://badrng.net/Portifolio/Videos/BondeAR_EM.mp4','Projeto webAR desenvolvido para o jornal Estado de Minas','PlayCanvas','personal','2025-10-14 14:57:43','2025-10-14 14:57:43','web,ar','media');
INSERT INTO "portfolio_entries" VALUES (13,'Caco O Palhaço','https://badrng.net/Portifolio/Videos/CacoOPalhaco.mp4','Projeto de Realidade Aumentada adicionando interatividade a um quebra-cabeças para crianças','Unity, C#, EasyAR','personal','2025-10-14 15:01:02','2025-10-14 15:01:02','ar,app','baixa');
INSERT INTO "portfolio_entries" VALUES (14,'Cafés de Minas','https://badrng.net/Portifolio/Videos/CafesDeMinas.mp4','Projeto interativo com 2 interações, simulação de preparar café utilizando Finger tracking e jogo multiplayer onde os jogadores usam o proprio telefone para controlar os personagem na aplicação rodando no telão.','Unity, C#, Leap Motion','personal','2025-10-14 15:10:55','2025-10-14 15:10:55','ar,feira','media');
INSERT INTO "portfolio_entries" VALUES (15,'AR Casa de Juscelino','https://badrng.net/Portifolio/Videos/Casa_Juscelino.mp4','Projeto para a Casa de Juscelino utilizando AR para os visitantes tirarem fotos com JK','Unity, C#','personal','2025-10-14 15:14:07','2025-10-14 15:14:07','ar','media');
INSERT INTO "portfolio_entries" VALUES (16,'CASE IH - Agrishow 2024','https://badrng.net/Portifolio/Videos/CaseIH_Agrishow2024.mp4','Projeto VR para Quest 3 que utiliza de Spatial Anchors para adicionar interação via um tablet virtual e exibir características do trator. Controlável via controle ou com finger tracking.','Unity, C#, Quest3, Spatial Anchors','personal','2025-10-14 15:18:12','2025-10-14 15:22:41','vr,feira','alta');
INSERT INTO "portfolio_entries" VALUES (17,'AR Congresso diretores UNOi','https://badrng.net/Portifolio/Videos/CorpoHumano.mp4','Projeto que adiciona um layer AR em itens expostos para fins educativos.','','personal','2025-10-14 15:21:31','2025-10-14 15:21:31','ar,feira','baixa');
INSERT INTO "portfolio_entries" VALUES (18,'Demo Finger Tracking com Leap Motion','https://badrng.net/Portifolio/Videos/DemoFingerTracking.mp4','Demo de interatividade VR utilizando Finger tracking Leap Motion com óculos CardBoard','Unity, C#, Leap Motion','personal','2025-10-14 15:25:38','2025-10-14 15:25:38','vr','baixa');
INSERT INTO "portfolio_entries" VALUES (19,'EasyPresence','https://badrng.net/Portifolio/Videos/EasyPresence.mp4','Projeto de editor de apresentações holográficas onde o usuário pode adicionar elementos a um vídeo, preferencialmente com chromakey, e ajustar suas posições e tempos.

Minhas contribuições: Criação da demo para prova de conceito e me juntei novamente no final da primeira versão (presente no vídeo) reimplementando a timeline além da lógica de edição dos assets.','Unity, C#','personal','2025-10-14 15:35:05','2025-10-14 15:35:05','web,ar','media');
INSERT INTO "portfolio_entries" VALUES (20,'Arte Embaixo D''agua','https://badrng.net/Portifolio/Videos/FundoDoMar.mp4','Projeto para utilização em shopping onde crianças podiam colorir diferentes tipos de peixes e escanear os mesmos para aparecerem no telão representando o aquário','Unity, C#, EasyAR','personal','2025-10-14 15:38:55','2025-10-14 15:38:55','ar,feira','media');
INSERT INTO "portfolio_entries" VALUES (21,'Games Multitelas','https://badrng.net/Portifolio/Videos/GamesMultitelas.mp4','Compilado de projetos desenvolvidos com a ideia do usuário interagir com interações expostas utilizando o próprio telefone como controle','Unity, C#','personal','2025-10-14 15:42:08','2025-10-14 15:42:08','web,feira','alta');
INSERT INTO "portfolio_entries" VALUES (22,'Interações Sebrae','https://badrng.net/Portifolio/Videos/GamesPersonalizados.mp4','Jogos simples criados para feira do Sebrae','','personal','2025-10-14 15:43:47','2025-10-14 15:43:47','feira','baixa');
INSERT INTO "portfolio_entries" VALUES (23,'Desafio Genyx','https://badrng.net/Portifolio/Videos/Genyx_VR_PlacasSolares.mp4','Projeto VR onde o usuário utiliza as mãos para montar placas solares no telhado virtual com objetivo de ressaltar a ordem de montagem e os produtos utilizados','Unity, C#, Quest3, Finger Tracking','personal','2025-10-14 15:46:53','2025-10-14 15:46:53','vr,feira','alta');
INSERT INTO "portfolio_entries" VALUES (24,'Interação Hotmart','https://badrng.net/Portifolio/Videos/HotmartLigar.mp4','Projeto interativo rápido para feira com sorteio de brindes e controle de estoque','Unity, C#','personal','2025-10-14 15:49:07','2025-10-14 15:49:07','feira','baixa');
INSERT INTO "portfolio_entries" VALUES (25,'LEDMAN','https://badrng.net/Portifolio/Videos/LEDMAN.mp4','Jogo estilo PAC-MAN onde o usuário utiliza o próprio celular para jogar','Unity, C#','personal','2025-10-14 15:50:26','2025-10-14 15:50:26','web,feira','baixa');
INSERT INTO "portfolio_entries" VALUES (26,'Livro da Verdade','https://badrng.net/Portifolio/Videos/LivroDaVerdade.mp4','Projeto de AR visando adicionar interatividade a livros infantis.','','personal','2025-10-14 15:51:47','2025-10-14 15:51:47','ar,app','media');
INSERT INTO "portfolio_entries" VALUES (27,'Mãos Limpas','https://badrng.net/Portifolio/Videos/MaosLimpas.mp4','Aplicação com objetivo de ensinar sobre a forma correta de lavar as mãos com interatividade','Unity, C#','personal','2025-10-14 15:53:36','2025-10-14 15:53:36','app','baixa');
INSERT INTO "portfolio_entries" VALUES (28,'Elos do Patrimônio - Apresentação com finger tracking','https://badrng.net/Portifolio/Videos/Museu_ApresentacaoFingertracking.mp4','Interação para exposição temporária onde o usuário controla a apresentação utilizando movimentos com a mão','Unity, C#, Leap Motion','personal','2025-10-14 15:56:48','2025-10-14 15:56:48','feira','media');
INSERT INTO "portfolio_entries" VALUES (29,'Elos do Patrimônio - Guia virtual','https://badrng.net/Portifolio/Videos/Museu_GuiaAR.mp4','Utilizando realidade aumentada e reconhecimento de imagem, o aplicativo permite que os visitantes usem um tablet para ver informações sobre as obras de forma interativa','Unity, C#, EasyAR','personal','2025-10-14 16:35:53','2025-10-14 16:43:12','ar,feira','alta');
INSERT INTO "portfolio_entries" VALUES (30,'Nina a Bailarina','https://badrng.net/Portifolio/Videos/NinaBailarina2.mp4','O projeto adiciona interação por meio de realidade aumentada a um quebra-cabeças','Unity, C#, EasyAR','personal','2025-10-14 16:38:38','2025-10-14 16:38:38','ar,app','baixa');
INSERT INTO "portfolio_entries" VALUES (31,'Noite dos Duendes','https://badrng.net/Portifolio/Videos/NoiteDosDuendes.mp4','Primeiro projeto profissional feito em 2011 para uma campanha de natal. O jogo consistia de uma série de uma campanha principal além de um editor de fases onde usuários podiam criar seus próprios níveis e compartilhar em redes sociais com uma mensagem de natal','Unity, C#','personal','2025-10-14 16:42:26','2025-10-14 16:42:26','web','media');
INSERT INTO "portfolio_entries" VALUES (32,'RA Alvaro','https://badrng.net/Portifolio/Videos/RA_Alvaro.mp4','Layer de realidade aumentada utilizando tablet para apresentação interativa sobre os serviços','Unity, C#','personal','2025-10-14 16:46:09','2025-10-14 16:46:09','ar,feira','media');
INSERT INTO "portfolio_entries" VALUES (33,'RA Escala Industrial','https://badrng.net/Portifolio/Videos/RA_Transformador.mp4','Projeto de WebAR para exibir o transformador em tamanho real','','personal','2025-10-14 16:47:58','2025-10-14 16:47:58','web,ar','baixa');
INSERT INTO "portfolio_entries" VALUES (34,'Video em RA','https://badrng.net/Portifolio/Videos/RA_VideoChroma.mp4','Demo para demonstrar utilização de RA para levar videos com efeitos a casa de usuários','','personal','2025-10-14 16:50:32','2025-10-14 16:50:32','web,ar','media');
INSERT INTO "portfolio_entries" VALUES (35,'Coleção - Video em RA','https://badrng.net/Portifolio/Videos/RealidadeAumentada.mp4','Montagem de videos em RA com chroma e elementos 3D alinhados com o vídeo','Unity, C#','personal','2025-10-14 16:52:53','2025-10-14 16:52:53','web,ar','alta');
INSERT INTO "portfolio_entries" VALUES (36,'Realidade Mista GLP','https://badrng.net/Portifolio/Videos/RealidadeMistaGLP.mp4','Projeto de realidade mista para apresentação interativa em feira','Unity, C#, Quest3, Finger Tracking','personal','2025-10-14 16:54:43','2025-10-14 16:54:43','vr,feira','alta');
INSERT INTO "portfolio_entries" VALUES (37,'Realidade Virtual com Finger Tracking','https://badrng.net/Portifolio/Videos/RealidadeVirtual.mp4','Projeto antigo de apresentação utilizando realidade virtual e interação via finger tracking com Leap Motion','Unity, C#, Leap Motion','personal','2025-10-14 16:58:00','2025-10-14 16:58:00','vr,feira','baixa');
INSERT INTO "portfolio_entries" VALUES (38,'Roleta Lab-to-Lab','https://badrng.net/Portifolio/Videos/RoletaLabToLab.mp4','Interação para distribuição de brindes e controle de estoque','Unity, C#','personal','2025-10-14 16:59:34','2025-10-14 16:59:34','feira','baixa');
INSERT INTO "portfolio_entries" VALUES (39,'Sebrae Fator S','https://badrng.net/Portifolio/Videos/SebraeFatorS.mp4','Jogo de tabuleiro com variadas interações criadas para o Sebrae com objetivo de falar sobre o programa de aceleração de empresas','Unity, C#','personal','2025-10-14 17:02:00','2025-10-14 17:02:00','feira','media');
INSERT INTO "portfolio_entries" VALUES (40,'Liga da Gestão Sólides','https://badrng.net/Portifolio/Videos/SolidesLdG2.mp4','Jogo simples para feiras com cadastro integrado ao sistema de marketing do cliente e ranking para distribuição de prêmios','Unity, C#','personal','2025-10-14 17:04:41','2025-10-14 17:04:41','feira','media');
INSERT INTO "portfolio_entries" VALUES (41,'Sorrisometro','https://badrng.net/Portifolio/Videos/Sorrisometro.mp4','Aplicação que utiliza reconhecimento facial para detectar o sorriso dos usuários e acionar a roleta distribuindo prêmios com controle de estoque','Unity, C#, OpenCV','personal','2025-10-14 17:08:08','2025-10-14 17:08:08','feira','baixa');
INSERT INTO "portfolio_entries" VALUES (42,'Tabuleiro Sipat','https://badrng.net/Portifolio/Videos/TauleiroSamarco.mp4','Jogo web com minigames e quiz para treinamento de segurança','Unity, C#','personal','2025-10-14 17:11:03','2025-10-14 17:11:03','web','baixa');
INSERT INTO "portfolio_entries" VALUES (43,'Treinamento VR Vallourec','https://badrng.net/Portifolio/Videos/TreinamentoVR.mp4','Projeto para treinar funcionários em identificar diferentes tipos de defeitos','','personal','2025-10-14 17:14:31','2025-10-14 17:14:31','vr','baixa');
INSERT INTO "portfolio_entries" VALUES (44,'Tunel do Tempo','https://badrng.net/Portifolio/Videos/TunelDoTempo.mp4','Layer interativo em realidade aumentada para livro infantil','Unity, C#, EasyAR','personal','2025-10-14 17:15:38','2025-10-14 17:15:38','ar,app','media');
INSERT INTO "portfolio_entries" VALUES (45,'Maquete Virtual Usiminas','https://badrng.net/Portifolio/Videos/UsiminasMaqueteVirtual.mp4','Aplicativo AR/VR com intuito de apresentar o processo de produção com maquete e vídeos 360','Unity, C#','personal','2025-10-14 17:17:59','2025-10-14 17:17:59','vr,ar,app','media');
INSERT INTO "portfolio_entries" VALUES (46,'Velocidade maxima Vaccinar','https://badrng.net/Portifolio/Videos/VacinarVelocidadeMaxima.mp4','Projeto VR com Finger Tracking onde o usuário participa de uma corrida no estilo F1 controlando o carro com as mãos','Unity, C#','personal','2025-10-14 17:20:32','2025-10-14 17:20:32','vr,feira','alta');
INSERT INTO "portfolio_entries" VALUES (47,'Casa Inteligente Vivo','https://badrng.net/Portifolio/Videos/VivoCasaInteligente.mp4','Projeto que permite ao usuário controlar a sala virtual no telão utilizando seu próprio celular','','personal','2025-10-14 17:22:03','2025-10-14 17:22:03','web,feira','media');
INSERT INTO "portfolio_entries" VALUES (48,'Appian Safety Day 2024','https://badrng.net/Portifolio/Videos/AppianSafetyDay2024.mp4','Conjunto de 4 minigames inspirados nas olimpíadas com tema de segurança','','web','2025-10-14 19:25:08','2025-10-14 19:25:08','web','0');
INSERT INTO "portfolio_entries" VALUES (49,'Samarco 360','https://youtu.be/gSJYT4qecLY','Tour virtual 360 com opção de utilizar em mobile, cardoard e oculus quest','','vr','2025-10-17 19:28:48','2025-10-17 19:28:48','web','0');
CREATE INDEX IF NOT EXISTS "idx_created_at" ON "portfolio_entries" (
	"created_at"
);
CREATE INDEX IF NOT EXISTS "idx_priority" ON "portfolio_entries" (
	"priority"
);
CREATE INDEX IF NOT EXISTS "idx_project_type" ON "portfolio_entries" (
	"project_type"
);
CREATE INDEX IF NOT EXISTS "idx_project_types" ON "portfolio_entries" (
	"project_types"
);
COMMIT;
