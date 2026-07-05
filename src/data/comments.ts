export type CommentItem = {
  id: number;
  author: string;
  date: string;
  avatar: string;
  text: string;
  replies?: CommentItem[];
};

export const commentsBySlug: Record<string, CommentItem[]> = {
  "print-europe-imprimeur-oracle-auto-edition": [
    {
      "id": 1307,
      "author": "Être JE SUIS",
      "date": "30 janvier 2024 à 5h34",
      "avatar": "https://secure.gravatar.com/avatar/69f18b4c7154f2b83a8e5f558a43a951d2f87fc294037443eddc8476ff4de621?s=96&d=mm&r=g",
      "text": "Bonjour à vous,\n\nJe me permets de vous adresser un grand MERCI pour vos précieux conseils dans l’élaboration de l’outil d’apprentissage que je prépare depuis un an.\n\nEn effet, étant dans l’inspiration de nouveaux outils pour les Êtres en éveil ++ et les praticiens de l’énergétique (chaîne YouTube Être Je Suis), ça m’a beaucoup aidé.\n\nJe vous souhaite une très belle continuation et vous renouvelle ma gratitude.\n\nTiaré",
      "replies": [
        {
          "id": 1326,
          "author": "Caroline",
          "date": "2 février 2024 à 11h08",
          "avatar": "",
          "text": "Bonjour et MERCI beaucoup pour votre message.\n\nJe suis heureuse de savoir qu’un bel outil voit le jour avec vous!\n\nMa boutique en ligne va bientôt ouvrir ses portes, n’hésitez pas à m’écrire par email (hello@carolineverdier.com) si vous souhaitez qu’il y soit présenté.\n\nTrès belle continuation!\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 1310,
      "author": "Esperance",
      "date": "30 janvier 2024 à 18h59",
      "avatar": "https://secure.gravatar.com/avatar/ce9c9fc853e99f260a9b2e9493ebc5f2f1c0aaf76c4933fe7c895eea5c596b82?s=96&d=mm&r=g",
      "text": "Hello, merci pour ce retour d’avis sur Print Europe. Est ce que la découpe des angles arrondis est bien réalisée et homogène sur tout le paquet de cartes ? Ma question peut être surprenante, mais je viens d’essayer une grosse déception après avoir fait imprimé 250 exemplaires de mon oracle chez un imprimeur qui ne gèrent visiblement pas la découpe des angles. Après m’être plus renseigné, il s’avère qu’il peut être compliqué pour les imprimeurs de faire une découpe d’un seul bloque du jeu sans que les dernières cartes du jeu aient un angles arrondis moins arrondis que les premières cartes (la découpe des angles fait comme une diagonale avec les premières cartes bien arrondis et les dernières beaucoup moins).\n\nMerci par avance pour ton retour.\n\nEspérance",
      "replies": [
        {
          "id": 1328,
          "author": "Caroline",
          "date": "2 février 2024 à 11h33",
          "avatar": "",
          "text": "Bonjour Espérance,\n\nMerci pour ton message. Je suis désolée que tu ne sois pas contente du résultat de l’impression de ton oracle. J’espère que ton imprimeur pourra refaire la découpe nécessaire.\n\nJ’ai pris le jeu imprimé par Print Europe entre mes mains pour te répondre. Les coins sont arrondis exactement tous de la même manière. Il n’y a aucune différentre entre les cartes.\n\nCaroline",
          "replies": [
            {
              "id": 1329,
              "author": "Espérance",
              "date": "2 février 2024 à 12h58",
              "avatar": "https://secure.gravatar.com/avatar/ce9c9fc853e99f260a9b2e9493ebc5f2f1c0aaf76c4933fe7c895eea5c596b82?s=96&d=mm&r=g",
              "text": "Merci Caroline pour ton retour. Merci d’avoir pris le temps de regarder cet aspect et de m’avoir répondu. Si j’avais vu ton blog avant, ça m’aurait épargné d’investir chez le mauvais imprimeur 😅. Ce type de retour est précieux 💖.\n\nEspérance",
              "replies": []
            }
          ]
        }
      ]
    }
  ],
  "cree-ton-oracle-temoignage-donatienne": [],
  "guide-complet-sur-les-codes-isbn-comment-en-obtenir-un-pour-ton-oracle": [
    {
      "id": 4671,
      "author": "mariechristine lacoumette",
      "date": "4 novembre 2024 à 11h05",
      "avatar": "https://secure.gravatar.com/avatar/5f1da77167ceaa1b55e6327e93fe428bcbac007c9fafb18b0eccfb579f8335ba?s=96&d=mm&r=g",
      "text": "bonjour, apparemment il n’y a pas de code ISBM pour un oracle même avec livret , c’est un code GTIM commercial qui semble indiqué avec une redevance annuelle qui débute à 99euros auprès de l’organisme qui les attribue . Est ce exact ?",
      "replies": [
        {
          "id": 5045,
          "author": "Caroline",
          "date": "21 novembre 2024 à 14h39",
          "avatar": "",
          "text": "Bonjour,\n\nOui en effet il semble que c’est maintenant un code GTIN qui est nécessaire pour les jeux de cartes oracle.\n\nJe vais me renseigner et je mettrais mon article à jour.\n\nMerci beaucoup!\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 4774,
      "author": "FRideloux marlene",
      "date": "8 novembre 2024 à 12h35",
      "avatar": "https://secure.gravatar.com/avatar/bd7a6b234f37a1ff17f78c1a5030c6a08469a0d2090898f74bd7fec2cfecd5fd?s=96&d=mm&r=g",
      "text": "Bonjour Caroline\n\nJe suis assez étonnée de l’info par rapport à l’ISBN. En effet sur le site français, les oracles ne sont pas pris en compte. Il faut apparement générer un GTIN qui bien sûr coute beaucoup plus cher ! En fait, ce sont les gros éditeurs qui font des demandent d’ISBN sans renseigner que c’est un oracle. L’AFNIL m’a bien expliquer tout ça. Alors comment faire si on veut distribuer sans avoir de code …est ce possible ?",
      "replies": [
        {
          "id": 5046,
          "author": "Caroline",
          "date": "21 novembre 2024 à 14h40",
          "avatar": "",
          "text": "Bonjour Marlène\n\nOui en effet il semble que c’est maintenant un code GTIN qui est nécessaire. Je vais me renseigner puis je mettrais mon article à jour.\n\nJ’imagine qu’il est encore possible de distribuer sans code si cela est fait en direct. Je vais vérifier !\n\nMerci\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 5148,
      "author": "mariechristine lacoumette",
      "date": "25 novembre 2024 à 17h47",
      "avatar": "https://secure.gravatar.com/avatar/5f1da77167ceaa1b55e6327e93fe428bcbac007c9fafb18b0eccfb579f8335ba?s=96&d=mm&r=g",
      "text": "Bonjour Caroline,\n\nvoici le mail de l’AFNIL Un jeu de cartes ne reçoit pas d’ISBN, qui est un identifiant spécifique au produit Livre.\n\nPour tout identifiant hors livres, tel que rappelé sur le site de l’AFNIL https://www.afnil.org/agence/\n\net https://www.afnil.org/services/, il convient de vous adresser au GS1 France pour obtenir le bon identifiant (GTIN)\n\nhttps://www.gs1.fr/\n\nSincères salutations,\n\nElodie Lemaire\n\nAFNIL (Agence ISBN France)\n\nhttp://www.afnil.org\n\nhttp://www.lespetitsediteurs.fr\n\nPar contre est il possible d’obtenir un ISBN uniquement pour le livret ?\n\nMERCI",
      "replies": []
    }
  ],
  "eliette-oracle-cesam": [],
  "tarot-queer-de-samantha-rook-avis-et-presentation": [],
  "comment-choisir-un-oracle": [],
  "hutte-de-sudation-temazcal-notre-experience": [],
  "identifier-et-guerir-la-blessure-de-la-sorciere": [],
  "utiliser-jeux-de-cartes-oracle": [],
  "comment-creer-et-vendre-son-oracle-auto-edition": [
    {
      "id": 352,
      "author": "Jennifer",
      "date": "12 août 2022 à 14h15",
      "avatar": "https://secure.gravatar.com/avatar/4da9043e6a28b75a6d2fa0b9333c810d904c5e994c4b5518384d4487cad44bb7?s=96&d=mm&r=g",
      "text": "Bonjour\n\nJ’ai créer mon oracle, les cartes sont prête et pour le moment faites mains..\n\nElles parlent énormément d’où mon envie de l’éditer.\n\nJe me pose une question faut il déposer son oracle comme on dépose une marque ?\n\nMerci beaucoup",
      "replies": [
        {
          "id": 353,
          "author": "Caroline Verdier",
          "date": "12 août 2022 à 16h00",
          "avatar": "",
          "text": "Bonjour Jennifer,\n\nBravo pour ton oracle !\n\nLe dépôt de marque n’est pas obligatoire, c’est un choix que tu peux faire ou pas.\n\nJ’envisage de regrouper des personnes qui en sont à cette étape d’éditer un oracle, estce que tu voudrais en discuter?\n\nSi c’est le cas, écrismoi à hello{@}carolineverdier.com\n\nBelle journée\n\nCaroline",
          "replies": []
        },
        {
          "id": 541,
          "author": "Ribiere",
          "date": "18 janvier 2023 à 14h24",
          "avatar": "https://secure.gravatar.com/avatar/4efbc2c3cf8ceaffc9b779b3fd687a262ab0e345b43a1ebf01934789ebd631b1?s=96&d=mm&r=g",
          "text": "Bonjour,\n\nSur quel logiciel puisje faire mes oracles ??",
          "replies": [
            {
              "id": 746,
              "author": "Caroline Verdier",
              "date": "3 mars 2023 à 18h52",
              "avatar": "",
              "text": "Bonjour,\n\nCela dépend de l’étape où tu en es.\n\nPour créer? scanner? faire les documents pour l’imprimeur?\n\nJ’ai principalement travaillé avec la suite Affinity, sur Mac.",
              "replies": []
            }
          ]
        },
        {
          "id": 885,
          "author": "Alex",
          "date": "19 avril 2023 à 18h15",
          "avatar": "https://secure.gravatar.com/avatar/45bb6e890cb0323f08c8df178ce25ad2a900ed06ad19e3cd22e1ed152016756b?s=96&d=mm&r=g",
          "text": "Bonsoir Jennifer !\n\nJe serais ravie de savoir comment tu passes du dessin à la ‘belle ilage’ avant qu’elle soit imprimée car les scanners ternissent les couleurs ! Bien à toi\n\nAlex",
          "replies": [
            {
              "id": 903,
              "author": "Caroline Verdier",
              "date": "25 avril 2023 à 15h47",
              "avatar": "",
              "text": "Bonjour,\n\nIl est également possible de prendre en photo les illustrations, en lumière naturelle, pour garder au mieux les couleurs d’origine.\n\nDe mon côté, j’ai testé de scanner les aquarelles sur différents scanners et j’ai gardé celui qui me donnait le rendu le plus proche des originaux.\n\nBeau projet à toi!",
              "replies": []
            }
          ]
        },
        {
          "id": 1101,
          "author": "John",
          "date": "5 juillet 2023 à 20h21",
          "avatar": "https://secure.gravatar.com/avatar/6fd6585f1690c70ee31889a365e9c460a28ca27070042789aa0507e913f21297?s=96&d=mm&r=g",
          "text": "Bonjour:)\n\nJ’ai eu l’idée aujourd’hui\n\nEt ça m’a donné un gros frisson\n\nUn oracle thème en lien avec la nature…\n\nJour1",
          "replies": []
        }
      ]
    },
    {
      "id": 363,
      "author": "Francine",
      "date": "21 août 2022 à 0h33",
      "avatar": "https://secure.gravatar.com/avatar/d82aec0b0104a007b9c2d4eb5fcc671d8b3be4e756125350caf49782ec99e0ee?s=96&d=mm&r=g",
      "text": "Bonjour, je suis en train de travailler sur un jeu de cartes oracle. Il y a tellement longtemps que j’y pensais et la pandémie m’a permis de prendre enfin le temps pour m’y consacrer. Dernièrement, tout en révisant la liste des cartes, une autre idée intéressante m’a frappée pour ce même projet, idée que je garderai pour moi pour l’instant. Je trouve ton article très intéressant puisque tu y aborde tous les points importants sauf un, bien précis. Combien peuton s’attendre à dépenser pour l’impression et la mise en marché d’un oracle ? J’ai déjà publié à compte d’auteur par le passé un livre dans un tout autre domaine et je dois dire que l’investissement financier a été bien audelà du retour. Malgré tout, je suis fière de l’avoir fait. C’était aussi un de mes grands rêves que de partager ces connaissances. Et puis il y a aussi le problème qu’il ne faut pas négliger, la mise en marché en librairie pour les auteurs indépendants. Nous sommes littéralement boudés par le milieu. Merci",
      "replies": [
        {
          "id": 366,
          "author": "Caroline Verdier",
          "date": "24 août 2022 à 11h54",
          "avatar": "",
          "text": "Bonjour, merci beaucoup pour ton retour sur mon article!\n\nC’est un magnifique projet que cet oracle, bravo!\n\nAu niveau des dépenses pour l’impression, malheureusement la réponse est « ça dépend ». En effet, cela dépend des choix qui sont fait (nombre d’exemplaires, type d’oracle et de boîte et de livret, lieu d’impression et frais de transport, imprimé à la demande ou en avance, etc etc…). De mon expérience et de celles de certaines personnes que je connais cela peut aller de 500 à 8000 euros… la fourchette est donc grande.\n\nEt oui, la partie marketing , visibilité, faire connaître l’oracle (ou le livre) est toujours à notre charge en tant qu’autrices indépendantes.\n\nBelle journée\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 377,
      "author": "Jessy",
      "date": "15 septembre 2022 à 16h39",
      "avatar": "https://secure.gravatar.com/avatar/bbf0c9b3322dc82d602730df16176d2fe932c8560fc25630ad8c5fd90460a550?s=96&d=mm&r=g",
      "text": "Bonjour, je vous remercie sincèrement pour cette article qui m’a donner ce coup de souffle,\n\nqui m’entraîne à aller de l’avant. Je souhaiterais savoir ou estce que je pourrais faire imprimer\n\nmon projet oracle car je souhaiterais avoir une boîte refermable mais non en cloche.\n\nAvezvous uniquement l’exemple dans votre article (Make Playing Cards) ?\n\nMerci d’avance,\n\nRespectueusement",
      "replies": [
        {
          "id": 381,
          "author": "Caroline Verdier",
          "date": "19 septembre 2022 à 11h44",
          "avatar": "",
          "text": "Bonjour,\n\nMerci pour votre commentaire !\n\nJ’ai travaillé avec la société IMAGO en Angleterre, qui ellemême travaille avec plusieurs imprimeurs dans le monde.\n\nTrès belle journée et belle naissance de votre oracle!\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 380,
      "author": "Laurence B",
      "date": "19 septembre 2022 à 11h39",
      "avatar": "https://secure.gravatar.com/avatar/9b74066474e555ac86092de6720a5629785239c669c7699fcfd26551c9b38e09?s=96&d=mm&r=g",
      "text": "Bonjour et merci pour cet article. Je viens de finaliser la réalisation de mon oracle, tout est prêt pour contacter des maisons d’éditions, mais je réfléchis également à l’autoéditer en attendant ! Auraistu des adresses intéressantes où imprimer des prototypes ? Merci beaucoup !",
      "replies": [
        {
          "id": 382,
          "author": "Caroline Verdier",
          "date": "19 septembre 2022 à 11h45",
          "avatar": "",
          "text": "Bonjour!\n\nMerci. J’ai imprimé le prototype sur le site de Make Playing Cards.\n\nLa qualité n’est pas idéale, mais ça permet de commencer à utiliser le jeu!\n\nBelle journée\n\nCaroline",
          "replies": [
            {
              "id": 808,
              "author": "FLAMANT VERONIQUE",
              "date": "25 mars 2023 à 13h57",
              "avatar": "https://secure.gravatar.com/avatar/4f03631c973b7cf6f15693f04cd8c7572a3d89347d74a536e1e8af21dc18e88c?s=96&d=mm&r=g",
              "text": "bonjour caroline,\n\nje viens de faire imprimer mon jeu par eux, et la qualité des cartes est très belle.",
              "replies": [
                {
                  "id": 823,
                  "author": "Caroline Verdier",
                  "date": "30 mars 2023 à 12h41",
                  "avatar": "",
                  "text": "Bonjour Véronique!\n\nGénial merci pour ton message.\n\nJe suis en pleine création d’une boutique en ligne pour les oracles autoédités – si tu veux en discuter pour voir si ton oracle pourrait en faire partie, écrismoi un email!\n\nMerci et à très bientôt\n\nCaroline",
                  "replies": []
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 393,
      "author": "David",
      "date": "2 octobre 2022 à 18h32",
      "avatar": "https://secure.gravatar.com/avatar/00c38dfaea6b1423e4327958f7c31d4502422ff18d7e3e23908a6622b346313d?s=96&d=mm&r=g",
      "text": "Bonjour et merci pour votre article.\n\nJe cherche désespérément un imprimeur pour mon oracle de 52 cartes mon soucis c’est que j’aimerais une boîte en cloche pour chacun avec le livret explicatif à l’intérieur mais je ne trouve rien en France. Plusieurs créateurs impriment en chine.\n\nJe connaît que le site de MPC mais ils ne proposent pas cet ensemble cartes + livret + boîte cloche. Si tu as des tuyaux j’en serais ravis. Merci 🙏",
      "replies": [
        {
          "id": 394,
          "author": "Caroline Verdier",
          "date": "4 octobre 2022 à 9h24",
          "avatar": "",
          "text": "Bonjour,\n\nJ’ai travaillé avec le groupe Imago en Angleterre qui luimême travaille avec des imprimeurs dans le monde. Mon oracle D’une Rive à l’Autre a été imprimé en Turquie et je suis régulièrement félicitée pour sa qualité.\n\nVoici le site internet d’Imago: https://imagogroup.com/\n\nBelle journée\n\nCaroline",
          "replies": [
            {
              "id": 403,
              "author": "Lali",
              "date": "14 octobre 2022 à 12h08",
              "avatar": "https://secure.gravatar.com/avatar/1dd2fd93c1cc99bdf6031dea9fba02a5d52d8cd89f98d644c2c3eded958bc59a?s=96&d=mm&r=g",
              "text": "Bonjour,\n\nMerci pour cet article intéressant! Serait il possible d’avoir le nom de l’imprimeur en Turquie?\n\nMerci à vous!",
              "replies": [
                {
                  "id": 412,
                  "author": "Caroline Verdier",
                  "date": "17 octobre 2022 à 10h13",
                  "avatar": "",
                  "text": "Bonjour Aurore\n\nJ’ai travaillé avec un intermédiaire, la société Imago et qui se trouve en Angleterre et a fait le lien entre l’imprimeur en Turquie et moi.\n\nBelle journée\n\nCaroline",
                  "replies": []
                }
              ]
            },
            {
              "id": 1100,
              "author": "Elodie LAURENT",
              "date": "5 juillet 2023 à 10h09",
              "avatar": "https://secure.gravatar.com/avatar/39aefbcd324dd2a3413550bfcae67bcf9571e37113d5ca89f89eb1de5569ff70?s=96&d=mm&r=g",
              "text": "Bonjour,\n\nJ’ai trouvé cet imprimeur en Alsace, France :\n\nhttps://jeuxdecartes.printeurope.fr/?gclid=CjwKCAjwqZSlBhBwEiwAfoZUIOFe2Glnbu8bXKyAc63JQP7gzOFO2bwZsxIDaPedfBuoz8v0rzzIxoCW24QAvDBwE\n\nbelle journée,\n\nElodie",
              "replies": [
                {
                  "id": 1107,
                  "author": "Caroline Verdier",
                  "date": "11 juillet 2023 à 14h46",
                  "avatar": "",
                  "text": "Merci pour ce partage très intéressant.\n\nSi quelqu’un a un avis / retour sur ce fournisseur, je serais heureuse d’avoir des informations pour aider ceux qui cherchent un imprimeur pour des petites quantités.",
                  "replies": []
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 405,
      "author": "Ohanessian Audidier Caroline",
      "date": "14 octobre 2022 à 21h25",
      "avatar": "https://secure.gravatar.com/avatar/e56594ad8258f0087ce3d196a4f6e1f50c069dd3deaad2c45d358a58fd221a0d?s=96&d=mm&r=g",
      "text": "Bonsoir et merci pour cet article.\n\nje suis illustratrice et j’ai conçu le visuel d’un oracle avec mon amie qui est magnetiseuse et médium, les carte sont prêtes le prototype est en impression, mon amie avait besoin des cartes pour finaliser le livret, le moment de l’impression arrive, mais où le faire imprimer ? la question de le vendre aussi quand on est 2 auteurs quel statu opter?\n\nCaroline",
      "replies": [
        {
          "id": 413,
          "author": "Caroline Verdier",
          "date": "17 octobre 2022 à 10h18",
          "avatar": "",
          "text": "Bonjour Caroline\n\nLe choix de l’imprimeur dépend de plusieurs critères : le rendu final que vous souhaitez, la quantité voulue, le capital disponible au début de l’aventure, etc…\n\nEn ce qui concerne le statut, c’est un choix à faire ensemble et avec lequel je vous conseille d’être toutes les deux satisfaites. En tant qu’illustratrice, veuxtu être rémunérée une fois (dans ce cas là tu factures ta prestation en tant que freelance), ou sur les ventes? (et dans ce cas ça pourrait être de créer une société ensemble pour la vente de l’oracle qui sera aussi la société qui va prendre les frais à sa charge – impression, marketing si nécessaire, etc…).\n\nJe vous invite à avoir cette discussion avec un.e coach pour prévoir la suite ensemble.\n\nSi vous voulez faire avec moi, vous pouvez m’écrire à hello@carolineverdier.com pour réserver une séance.\n\nBelle journée\n\nCaroline",
          "replies": [
            {
              "id": 416,
              "author": "Ohanessian-Audidier Caroline",
              "date": "19 octobre 2022 à 14h36",
              "avatar": "https://secure.gravatar.com/avatar/e56594ad8258f0087ce3d196a4f6e1f50c069dd3deaad2c45d358a58fd221a0d?s=96&d=mm&r=g",
              "text": "Bonjour et merci pour ton retour, effectivement ton aide serai certainement utile, on se vois bientôt avec mon amie pour justement discuter de cela. Je t’envoie un mail.\n\nCaroline",
              "replies": []
            }
          ]
        }
      ]
    },
    {
      "id": 461,
      "author": "JM",
      "date": "20 décembre 2022 à 16h48",
      "avatar": "https://secure.gravatar.com/avatar/73f5bffb3809fa6e16691e15e6d9ba6feeedc1fcf9767325c8883794f1064fb1?s=96&d=mm&r=g",
      "text": "Bonjour,\n\nJe souhaiterais savoir comment procéder pour obtenir un code ISBN ?\n\nJ’ai créé un oracle en auto édition, je dois m’en procurer un.\n\nBien cordialement\n\nJennifer Maurice",
      "replies": [
        {
          "id": 745,
          "author": "Caroline Verdier",
          "date": "3 mars 2023 à 18h52",
          "avatar": "",
          "text": "Bonjour Jennifer\n\nLe Code ISBN c’est une demande que tu peux faire en ligne.\n\nBravo pour ton oracle!\n\nJe vais lancer une boutique en ligne pour les créatrices en autoédition. Si tu souhaites que j’y référence ton oracle, écrismoi à hello@carolineverdier.com\n\nBonne fin de journée\n\nCaroline",
          "replies": []
        },
        {
          "id": 1133,
          "author": "Caroline",
          "date": "19 août 2023 à 8h47",
          "avatar": "",
          "text": "Bonjour! J’ai écrit un guide concernant les codes ISBN pour les oracles, le voici:\n\nhttps://lacommunautedeloracle.com/guidecompletsurlescodesisbncommentenobtenirunpourtonoracle/\n\nJ’espère que tu y trouveras ta réponse!\n\nCaroline",
          "replies": []
        },
        {
          "id": 5682,
          "author": "mariechristine lacoumette",
          "date": "11 décembre 2024 à 15h34",
          "avatar": "https://secure.gravatar.com/avatar/5f1da77167ceaa1b55e6327e93fe428bcbac007c9fafb18b0eccfb579f8335ba?s=96&d=mm&r=g",
          "text": "bonjour , tu ne pourras pas obtenir un code ISBN auprès de l’ADIL à moins que tu biaises et le fasse passer pour un livre, ne pas parler d’oracle et de jeu sinon le code te sera refusé et on t’orientera vers un code GTIM ou autre , plus coûteux sembletil car redevance annuelle",
          "replies": []
        }
      ]
    },
    {
      "id": 561,
      "author": "Audrey Langlois",
      "date": "22 janvier 2023 à 10h17",
      "avatar": "https://secure.gravatar.com/avatar/8594494dfcbafc3d0e610e1e3f372b2d89d149ac9bdd2d55812a5e50e53f5f0b?s=96&d=mm&r=g",
      "text": "Bonjour\n\nJ ai également fait un oracle , il me manque simplement à paufiner des détails du livret.\n\nAvez vous ouvert un espace pour les personnes qui en sont là.\n\nJe vous remercie\n\nAudrey L",
      "replies": [
        {
          "id": 747,
          "author": "Caroline Verdier",
          "date": "3 mars 2023 à 18h54",
          "avatar": "",
          "text": "Bonjour Audrey\n\nOui ! J’ouvre un espace pour cela qui va bientôt ouvrir.\n\nSi ce n’est pas encore fait, je t’invite à remplir ce questionnaire pour être tenue au courant : https://forms.gle/LLcWYrVEiS2CzGC86\n\nA très vite!\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 654,
      "author": "LEPAULMIER Carine",
      "date": "6 février 2023 à 17h35",
      "avatar": "https://secure.gravatar.com/avatar/d12d90a2b062148f380e453c862b7e70e36681d4d98b34d61a6e6dfbfd2ae405?s=96&d=mm&r=g",
      "text": "Bonjour\n\nJ’ai créer un oracle\n\nqui peux l’éditer et le vendre ?\n\nCordialement\n\nCarine",
      "replies": [
        {
          "id": 748,
          "author": "Caroline Verdier",
          "date": "3 mars 2023 à 18h55",
          "avatar": "",
          "text": "Bonjour Carine\n\nEcrismoi à hello(AT)carolineverdier.com, je suis en train de créer un espace pour cela!\n\nA très vite\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 700,
      "author": "Gaëlle B",
      "date": "11 février 2023 à 18h05",
      "avatar": "https://secure.gravatar.com/avatar/637f2e4035668c1126f68050ea4df26f2bdd90701d8c71db4f33b4d22d34d52d?s=96&d=mm&r=g",
      "text": "Bonjour j’ai adoré vous lire. Merci\n\nVous avez protegé votre oeuvre comment ? (Copyright/droit d’auteur) je n’y connais rien mais ça me questionne du coup. Car je n’ose faire quoi que ce soit de l’oracle que j’ai créé.",
      "replies": [
        {
          "id": 749,
          "author": "Caroline Verdier",
          "date": "3 mars 2023 à 18h56",
          "avatar": "",
          "text": "Bonjour Gaëlle,\n\nJe n’ai pas protégé mon oracle. Il me semble qu’il est possible de protéger le nom en le déposant en tant que marque. Pour les illustrations je ne sais pas. C’est une question intéressante pour les personnes qui veulent le faire, je vais chercher l’information et j’en ferais un article!\n\nDe mon côté je vais créer une boutique en ligne pour les créatrices indépendantes, si cela t’intéresse écrismoi par email !\n\nA très vite\n\nCAroline",
          "replies": []
        },
        {
          "id": 1143,
          "author": "Lijana K",
          "date": "16 septembre 2023 à 10h49",
          "avatar": "https://secure.gravatar.com/avatar/aa2a74f56192ec675d606177bfc09c19d8d6af19df901afd28609ebd4c168a6b?s=96&d=mm&r=g",
          "text": "Bonjour Caroline,\n\nJe suis tombée sur votre site par hasard (le hasard n’existant pas bien sur 😉) en cherchant les réponses en lien avec l’édition/l’impression de mon oracle en format tarot. Je l’ai conçu en anglais et en français (étant bilingue cela me parait logique). J’attends mon prototype en français que j’ai commandé chez make your playing cards. C’est un oracle pratique plustot que divinatoire, du coup pas de livret et en sac en velour comme option. Mais peut etre je vais inclure une brochure pour obtenire le fameux isbn pour vente sur amazon car j’ai un compte auteur grace à coécriture d’un livre pour les empathes, qui été publié aux Etats Unis. Je suis également en train de travailler sur 2 autres oracles… Personnellement j’aimerais tester la print on demand du au couac financier sur le moment.\n\nGrace à votre article je reprends mes esprits là pour ne pas abandonner mes projets. Merci à vous Caroline.",
          "replies": [
            {
              "id": 1144,
              "author": "Caroline",
              "date": "20 septembre 2023 à 11h32",
              "avatar": "",
              "text": "Bonjour!\n\nOh merci pour ce message. Je suis heureuse de savoir que mon article vous a redonné de la motivation.\n\nJe suis en train de tester un imprimeur en France qui fait des petites quantités (5 oracles), et je vais bientôt publier un article à ce sujet.\n\nJe n’ai pas encore testé de printondemand, mais j’aimerais volontiers le faire pour en parler sur mon site. Avezvous un prestataire qui fait cela?\n\nMerci et belle suite d’aventure!\n\nCaroline",
              "replies": []
            }
          ]
        }
      ]
    },
    {
      "id": 859,
      "author": "Ren A",
      "date": "13 avril 2023 à 10h34",
      "avatar": "https://secure.gravatar.com/avatar/7be10c0659ae8396c0913b42f9ccea282de82c7dd04944872ad9ae9512c879f1?s=96&d=mm&r=g",
      "text": "Bonjour !\n\nC’est juste pour vous remercier pour cet article, car je suis en train de finir mon oracle et toutes les questions que vous avez abordées sont utiles.\n\nJe vais contacter IMAGO, je pense. Je ne trouve pas en France de boîtes chez le même imprimeur que les cartes et le livret.\n\nBravo pour votre projet et ce partage !",
      "replies": [
        {
          "id": 902,
          "author": "Caroline Verdier",
          "date": "25 avril 2023 à 15h46",
          "avatar": "",
          "text": "Bonjour, merci beaucoup pour votre message!\n\nJe suis heureuse de savoir qu’un nouvel oracle voit bientôt le jour.\n\nJe suis très contente de la qualité de la boîte et du livret de mon oracle et je vous souhaite de trouver votre bonheur également.\n\nBravo aussi 😉",
          "replies": [
            {
              "id": 1157,
              "author": "IRINA BASQUIN",
              "date": "25 octobre 2023 à 19h59",
              "avatar": "https://secure.gravatar.com/avatar/7be10c0659ae8396c0913b42f9ccea282de82c7dd04944872ad9ae9512c879f1?s=96&d=mm&r=g",
              "text": "Bonjour !\n\nJ’ai édité finalement mon oracle avec une boîte en Chine et c’était génial ! Une super qualité, indeed. Vous pouvez allez yeux fermés : https://meijingindustry.com/.\n\nJ’ai édité 200 exemplaires, avec la livraison en France ça m’a coûté 11€/exemplaire. Ils sont top ! Le feedback rapide et efficace, tout le temps en train de vous rassurer/préciser des détails. C’est extra.\n\nJ’ai une amie qui a fait la mise en page, c’est ultra pro (au cas où si vous souhaitez son contact). Je suis très heureuse du résultat.\n\nMerci à Caroline pour ses conseils précieux et les infos très importantes !",
              "replies": [
                {
                  "id": 1294,
                  "author": "Caroline",
                  "date": "24 janvier 2024 à 17h36",
                  "avatar": "",
                  "text": "Salut, bravo ! Et merci beaucoup pour ton retour!\n\nJe suis en pleine mise en place de ma boutique en ligne, si tu souhaites que ton oracle y soit présenté, écrismoi un email!",
                  "replies": []
                }
              ]
            }
          ]
        },
        {
          "id": 916,
          "author": "Helenita Ambroise",
          "date": "2 mai 2023 à 10h35",
          "avatar": "https://secure.gravatar.com/avatar/e36a32947cc97ff3c252b43d0e2de4646be44ffee0835095e6bb410c721214bf?s=96&d=mm&r=g",
          "text": "Bonjour, merci beaucoup pour cet article.\n\nJ ai eu une idée de créer un oracle car je fait des dessins de mandala.\n\nJe me vois mal interpréter ou écrire le livret mais peut être commencer par créer et l intuition viendra ?\n\nPar la suite je pense que le scan reste la meilleure option. Je vais faire de l acrylique, du feutre et de l aquarelle et voir ce qui rend le mieux…\n\nDes petites pistes en plus pour me guider ?\n\nBien à vous,\n\nHelenita",
          "replies": [
            {
              "id": 939,
              "author": "Caroline Verdier",
              "date": "8 mai 2023 à 15h52",
              "avatar": "",
              "text": "Bonjour,\n\nSuperbe idée!\n\nOui en commençant à créer, les étapes suivantes se dessinent d’ellesmêmes.\n\nBelle création à vous",
              "replies": []
            }
          ]
        }
      ]
    },
    {
      "id": 935,
      "author": "Louiselle",
      "date": "7 mai 2023 à 22h08",
      "avatar": "https://secure.gravatar.com/avatar/6c638410268f893d0caa1d4e9db7dca99788ad85677d93c03a64df4f73dec2a7?s=96&d=mm&r=g",
      "text": "Intéressant !! J’ai terminé mon jeu d’oracle, je suis rendue à l’impression. LA Question du jour ?? Estce que je fais affaire avec un Éditeur ou non.",
      "replies": [
        {
          "id": 940,
          "author": "Caroline Verdier",
          "date": "8 mai 2023 à 15h56",
          "avatar": "",
          "text": "Bonjour Louiselle\n\nOui c’est une question qui se pose et je prévois de faire un article à ce sujet, avec les questions à se poser. Les avantages et les inconvénients de travailler avec un éditeur et d’être en autoédition.\n\nJe crois que votre oracle peut vous guider à choisir la meilleure voie pour vous/lui 😉",
          "replies": []
        }
      ]
    },
    {
      "id": 981,
      "author": "Geneviève wery",
      "date": "16 mai 2023 à 19h18",
      "avatar": "https://secure.gravatar.com/avatar/fa866b98a0fe9a6b00296160a941b4fb761322bae9c02b0dd37bae7b9695acea?s=96&d=mm&r=g",
      "text": "gewery@gmail.com",
      "replies": []
    },
    {
      "id": 982,
      "author": "Geneviève wery",
      "date": "16 mai 2023 à 19h20",
      "avatar": "https://secure.gravatar.com/avatar/fa866b98a0fe9a6b00296160a941b4fb761322bae9c02b0dd37bae7b9695acea?s=96&d=mm&r=g",
      "text": "bonjour, merci pour ton article très intéressant, je suis en phase de finir mon oracle et puis viendra la phase de l’édition ..\n\nj’ai reçu en canalsiation l’oracle\n\nmerci je reviendrais surement avec des questions précises",
      "replies": [
        {
          "id": 1083,
          "author": "Caroline Verdier",
          "date": "24 juin 2023 à 0h07",
          "avatar": "",
          "text": "Avec plaisir. Oui biensûr, reviens poser des questions si tu en as!",
          "replies": []
        }
      ]
    },
    {
      "id": 1052,
      "author": "Celine",
      "date": "10 juin 2023 à 14h59",
      "avatar": "https://secure.gravatar.com/avatar/e00461bb6a57f7139aad1f1ff1b6942d65965b05053bab55bd8375f8b7e8444b?s=96&d=mm&r=g",
      "text": "Bonjour mon oracle est terminé il a plus qu’à être imprimé. Mon oracle sera différent des aires car il n’a pas de livret tout est déjà écrit sur les cartes. C’est un oracle qui partage des messages un peu doudou si je peux dire. Hâte de le faire imprimer ☺️",
      "replies": [
        {
          "id": 1082,
          "author": "Caroline Verdier",
          "date": "24 juin 2023 à 0h06",
          "avatar": "",
          "text": "Félicitations!",
          "replies": []
        }
      ]
    },
    {
      "id": 1061,
      "author": "CHADLI",
      "date": "13 juin 2023 à 9h03",
      "avatar": "https://secure.gravatar.com/avatar/11f11a03fba998b8e4a245dccca9a4fc064469fcc77aa02c7052bb442a4a91bb?s=96&d=mm&r=g",
      "text": "bonjour ,\n\nj’ai créé mon oracle et mon livret mais ne sais ou l’imprimer",
      "replies": [
        {
          "id": 1081,
          "author": "Caroline Verdier",
          "date": "24 juin 2023 à 0h06",
          "avatar": "",
          "text": "Le choix de l’impression dépends de plusieurs paramètres : le nombre d’exemplaires à imprimer, avec ou sans boîte, avec ou sans livret, etc…",
          "replies": []
        }
      ]
    },
    {
      "id": 1062,
      "author": "lila",
      "date": "13 juin 2023 à 22h26",
      "avatar": "https://secure.gravatar.com/avatar/11f11a03fba998b8e4a245dccca9a4fc064469fcc77aa02c7052bb442a4a91bb?s=96&d=mm&r=g",
      "text": "Bonjour,\n\nj’ai fait un oracle ainsi que son livret d’appoint et aimerait les imprimer..",
      "replies": [
        {
          "id": 1080,
          "author": "Caroline Verdier",
          "date": "24 juin 2023 à 0h05",
          "avatar": "",
          "text": "Bravo !",
          "replies": []
        }
      ]
    },
    {
      "id": 1109,
      "author": "Isa",
      "date": "13 juillet 2023 à 11h56",
      "avatar": "https://secure.gravatar.com/avatar/5d63b2c7c9dc082e35d8d1982341dd71521619824bf1fad527979837c719ad6e?s=96&d=mm&r=g",
      "text": "Bonjour Caroline,\n\nMerci pour cet article clair et précis ! Une aide précieuse quant on est appelé à creér son oracle.",
      "replies": []
    },
    {
      "id": 1137,
      "author": "CHADLI leila",
      "date": "29 août 2023 à 11h04",
      "avatar": "https://secure.gravatar.com/avatar/11f11a03fba998b8e4a245dccca9a4fc064469fcc77aa02c7052bb442a4a91bb?s=96&d=mm&r=g",
      "text": "bonjour,\n\nje reviens vers vous,. J’ai terminé la conception de mon oracle ainsi qu’un livret d’accompagnement.. Mais je ne sais ou m’adresser pour imprimer mon travail? j’aimerais avoir déja la vision d’un seul exemplaire imprimé, mais estce possible car la plupart des imprimantes impriment à partir d’une trentaine d’exemplaires.\n\nMerci de votre réponse",
      "replies": [
        {
          "id": 1138,
          "author": "Caroline",
          "date": "29 août 2023 à 13h50",
          "avatar": "",
          "text": "Bonjour Leila\n\nWow génial! Bravo pour ton travail.\n\nOui biensûr je conseille toujours d’imprimer un exemplaire prototype, même si l’intention est d’en faire imprimer une plus grande quantité ensuite.\n\nJ’ai imprimé mon exemplaire chez http://www.makeplayingcards.com . C’était suffisant même si la qualité est plus proche d’un jeu de cartes de belote qu’un oracle!\n\nJe teste en ce moment l’impression d’un exemplaire chez Print on demand qui est en France. Quand ce sera fait, j’écrirais un article avec toutes les étapes de l’impression du prototype et également un retour sur la qualité de leur produit. Je pense que cela va me prendre un mois ou deux pour le faire.\n\nJe sais aussi qu’on peut utiliser les sites comme VistaPrint pour imprimer des cartes postales et utiliser cette fonctionnalité pour un premier oracle.\n\nJ’espère t’avoir aidé.\n\nBelle journée!\n\nCaroline",
          "replies": [
            {
              "id": 18154,
              "author": "Gaia",
              "date": "29 octobre 2025 à 13h58",
              "avatar": "https://secure.gravatar.com/avatar/ada429d51ad1317635145559d71098da744b95ec7d5ec9323f355aea8bfcd223?s=96&d=mm&r=g",
              "text": "Bonjour,\n\nMerci pour l’idée de vista print cartes postales ! Quand vous parlez de Print on Demand, vous pensez auquel en particulier ? Je n’arriva pas à en trouver un pour ça. Et pour la boîte et le livret vous faites comment ?\n\nMerci par avance 🙂\n\nGaia",
              "replies": [
                {
                  "id": 19618,
                  "author": "Caroline",
                  "date": "26 janvier 2026 à 13h01",
                  "avatar": "",
                  "text": "Bonjour,\n\nJe ne connais pas d’imprimer Print on Demand directement. Je travaille avec Print Europe en général pour les petites quantités.\n\nTrès bonne journée\n\nCaroline",
                  "replies": []
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 1146,
      "author": "Christelle",
      "date": "25 septembre 2023 à 16h20",
      "avatar": "https://secure.gravatar.com/avatar/4131ec726abec4f3e1d0b82313d15c98bb96030fec155a2ba09a2b92e065ad2d?s=96&d=mm&r=g",
      "text": "Bonjour, comment se déclarer au niveau de l’ursaff svp , je dessine mes propres oracles et les imprimes de chez moi . Cordialement. Christelle",
      "replies": [
        {
          "id": 1147,
          "author": "Caroline",
          "date": "26 septembre 2023 à 10h07",
          "avatar": "",
          "text": "Bonjour Christelle\n\nMerci pour ton commentaire. Je n’ai pas de réponse précise à te donner parce que je ne vis pas en France mais en Suisse.\n\nJe suis déclarée en tant qu’indépendante et je déclare mon chiffre d’affaires chaque année.\n\nDe ce que je vois sur le site de l’ursaff, si tu vends tes oracles et que tu touches un revenu, c’est une activité professionnelle à déclarer. Soit en microentrepreneur ou en travailleur indépendant, selon les revenus engendrés par ton activité professionnelle.\n\nVoici la page que j’ai trouvée à ce sujet: https://www.urssaf.fr/portail/home/espacesdedies/activitesrelevantdeleconomie/quellesactivites/laventedebiens.html\n\nJ’espère que cela va t’aider.\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 1259,
      "author": "Marc tavian",
      "date": "6 janvier 2024 à 20h52",
      "avatar": "https://secure.gravatar.com/avatar/9f63e297b7835f57a8de4d5237aa647327fe7519f5e77ebaf834f8774942a68d?s=96&d=mm&r=g",
      "text": "Bonjour Caroline,\n\nJ’ai créé dernièrement un oracle, le premier d’une peutêtre suite à venir 🙂\n\nIl se nomme l’Oracle de l’Intégration.\n\nC’est une magnifique aventure que de m’être lancé dans la réalisation de jeu. De manière étrange, cela a été plutôt facile de le créer (contenu et production), donc pour ma part aucune grosse difficulté de ce côté…\n\nVous pouvez retrouver le jeu sur mon site (tarologiecoaching.com)\n\nLe problème principal que je rencontre est la visibilité. C’est un jeu vraiment très complet, d’une grande beauté et avec un haut potentiel en utilisation. Les personnes dans mon secteur le trouve vraiment top (particuliers ou professionnels).\n\nApparemment vous avez une boutique de difussion d’oracles. Pouvezvous m’en dire davantage ?\n\nMerci par avance.\n\nA bientôt,\n\nMarc",
      "replies": [
        {
          "id": 1295,
          "author": "Caroline",
          "date": "24 janvier 2024 à 17h37",
          "avatar": "",
          "text": "Bonjour Marc\n\nEcris moi un email et nous pourrons échanger au sujet de la boutique en ligne qui arrive tout bientôt!\n\nMerci et à très vite",
          "replies": []
        }
      ]
    },
    {
      "id": 1462,
      "author": "Emilie",
      "date": "3 mars 2024 à 14h43",
      "avatar": "https://secure.gravatar.com/avatar/2d8b5991ee164b0f92fef084b647e98ecaf570d602d31473537af810daa3c489?s=96&d=mm&r=g",
      "text": "Bonjour Caroline,\n\nj’ai créé un oracle pour une diffusion limitée (livret sans ISBN) et je me demande si, s’agissant d’un petit format (8.5 par 5.5cm, comme les cartes), l’ISBN est nécessaire tout de même, pour une diffusion à plus large échelle?\n\nMerci d’avance pour votre réponse,\n\nEmilie",
      "replies": [
        {
          "id": 1523,
          "author": "Caroline",
          "date": "18 mars 2024 à 10h42",
          "avatar": "",
          "text": "Bonjour Emilie\n\nIl me semble que l’ISBN est obligatoire lorsqu’on souhaite imprimer et vendre plus de 100 exemplaires d’un livre. Je considère un jeu oracle comme un livre 😉\n\nEt aussi si tu souhaites le diffuser en librairie ou sur des sites de vente en ligne professionnel.\n\nTrès bonne journée\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 1564,
      "author": "BENOIT Annick",
      "date": "27 mars 2024 à 18h51",
      "avatar": "https://secure.gravatar.com/avatar/7d424974c6ec763e8a96ba08f62ca6c716fc1dd9dcfdb5341d3a49bcc43ac580?s=96&d=mm&r=g",
      "text": "Bonsoir Madame,\n\nJe souhaiterais créer un oracle comment faire je suis débutante. Et un livre pour enfants connaissezvous des associations sur paris ? j’ai déjà essayé les éditeurs sans résultats ne me répondent pas.\n\nJe vous remercie d’avance pour la réponse.\n\nJ’habite le 95\n\nJe vous prie d’agréer, Madame, l’expression de mes salutation distinguées.\n\nBA",
      "replies": [
        {
          "id": 1666,
          "author": "Caroline",
          "date": "22 avril 2024 à 16h02",
          "avatar": "",
          "text": "Bonjour Madame\n\nCréer ses cartes oracle est une très belle exploration spirituelle que je conseille à toutes.\n\nJe ne connais pas d’accompagnatrice en France (95), ni pour les cartes oracle, ni pour les livres pour enfants. Je suis désolée de ne pouvoir vous aider plus.\n\nTrès bonne journée\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 3398,
      "author": "frideloux",
      "date": "27 septembre 2024 à 12h11",
      "avatar": "https://secure.gravatar.com/avatar/d5e39e1188578ba65308112dba83d657fe611a33a0cea7c132afa33e13f9db74?s=96&d=mm&r=g",
      "text": "Bonjour,\n\nTout d’abord, un grand merci pour tous ces échanges qui font avancer à plus grand pas.\n\nJ’ai crée mon oracle mais j’ai utilisé Powerpoint, mais à la conversion en pdf, c’est carrément pourri !!! Je suis découragée de devoir tout refaire sur un autre logiciel. Connaitriez vous un logiciel gratuit pour les créations ? Merci beaucoup…",
      "replies": [
        {
          "id": 3400,
          "author": "Caroline",
          "date": "27 septembre 2024 à 13h21",
          "avatar": "",
          "text": "Bonjour et merci pour ton commentaire!\n\nJe ne sais pas quel problème tu rencontres exactement avec la conversion du powerpoint en pdf, mais le site internet IlovePDF me sauve souvent la vie 😉\n\nEt sinon le logiciel gratuit que je conseille toujours pour créer en ligne c’est Canva. Assez simple et l’exportation pdf est facile aussi.\n\nAttention avant de mettre tes créations en pdf c’est intéressant de savoir comment tu veux les imprimer pour prendre en compte le fond perdu.\n\nTrès bonne journée à toi\n\nCaroline",
          "replies": [
            {
              "id": 4172,
              "author": "FRIDELOUX",
              "date": "15 octobre 2024 à 11h14",
              "avatar": "https://secure.gravatar.com/avatar/bd7a6b234f37a1ff17f78c1a5030c6a08469a0d2090898f74bd7fec2cfecd5fd?s=96&d=mm&r=g",
              "text": "Merci beaucoup Caroline. J’ai résolu mon problème de graphisme. Maintenant, je cherche un imprimeur, à tarif respectueux. J’ai demandé un devis chez printEurope, whaw l’oracle me revient à 44 € c’est carrément impossible !\n\nChez quel éditeur vous le faites imprimer vos créations ? Merci et belle journée",
              "replies": [
                {
                  "id": 4180,
                  "author": "Caroline",
                  "date": "15 octobre 2024 à 14h32",
                  "avatar": "",
                  "text": "Bonjour Marlène,\n\nLe choix de l’imprimeur dépend du nombre d’oracle que tu souhaites recevoir.\n\nJe conseille toujours de le faire imprimer en 1 seul exemplaire pour commencer et vérifier qu’il te convient. Pour faire une impression unique j’utilise Ludocards.com qui est en Italie.\n\nPour des quantités plus importantes, tu devrais obtenir des prix plus intéressants avec PrintEurope.\n\nLe mien a été imprimé en Turquie avec Imago, mais la quantité minimum est de 500 exemplaires.\n\nBonne journée\n\nCaroline",
                  "replies": []
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 5042,
      "author": "mariechristine lacoumette",
      "date": "21 novembre 2024 à 10h07",
      "avatar": "https://secure.gravatar.com/avatar/5f1da77167ceaa1b55e6327e93fe428bcbac007c9fafb18b0eccfb579f8335ba?s=96&d=mm&r=g",
      "text": "Bonjour, merci pour toutes ces informations, c’est très inspirant, j’ai créé avec des amies un jeu plutôt type thérapeutique autour transgénérationnel, j’ai fait imprimer 5 jeux chez print europe, le rendu des cartes est parfait, j’attends un devis depuis la Chine, les coffrets print europe sont trop onéreux, avec les taxes imprimer 300 jeux en chine coûte le prix de 200 ici compte tenu du transport et des taxes. Va se poser la question de la commercialisation, j’ai un réseau mais pas suffisant . Apparemment ce n’est pas un ISBM qui est nécessaire mais un GTIM cela semble assez coûteux avec une adhésion et une redevance annuelle, peuton en obtenir un après impression du jeu de cartes ? Qu’en estil de votre boutique en ligne ?\n\nbelle journée à vous\n\nMariechristne",
      "replies": [
        {
          "id": 5047,
          "author": "Caroline",
          "date": "21 novembre 2024 à 14h41",
          "avatar": "",
          "text": "Bonjour MarieChristine,\n\nGénial quel beau projet!\n\nJe me renseigne sur le numéro GTIN et la commercialisation.\n\nA priori si c’est un code barre qu’il faut imprimer sur le jeu, c’est mieux de l’avoir avant. Mais je n’ai pas encore fait les recherches complètes. Je fais ça au plus vite 😉\n\nLa boutique en ligne est toujours en projet, j’espère qu’elle verra le jour en 2025!\n\nTrès bonne journée\n\nCaroline",
          "replies": []
        }
      ]
    },
    {
      "id": 19136,
      "author": "aRIANNE GALFRE pour arianne g voyance",
      "date": "12 décembre 2025 à 1h06",
      "avatar": "https://secure.gravatar.com/avatar/0397879bc51b32e41a4efc994837dac18fa55ab72f9b8454224b8d92e3242603?s=96&d=mm&r=g",
      "text": "Quel dommage qu’il n’y ai plus de nouveaux articles sur le sujet, je trouve ce blog vraiment très intéressant pour ceux d’entre nous qui éditons des jeux de cartes en indépendants.\n\nJ’espère que nous aurons la chance d’ici peu de voir de nouveaux articles sur ce blog très très sympas.\n\nFélicitations à toutes et tous ceux qui ont tenté l’expérience, personnellement je l’ai fait uniquement pour créer mon propre jeux de tarot divinatoire que j’utilise en consultations professionnelle et très franchement je n’ai aucun regret, rien de peu rivaliser avec un jeu tout droit sortie de votre imagination.\n\nJe n’ai jamais eu autant de ressentis que depuis que j’utilise ma propre création.\n\npour ceux et celles qui hésiteraient encore, je n’ai qu’un seul conseil à vous donner, lancezvous !!",
      "replies": []
    }
  ],
  "guerir-la-blessure-dhumiliation": []
};
