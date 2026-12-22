# Audit de synchronisation — 22 décembre 2026

## Portée
Contrôle initial en lecture seule des fichiers GitHub et Google Drive. Aucun remplacement des études ou du portail n'a été effectué.

## Dépôt GitHub
- Dépôt : cabanasuzy-cpu/le-langage-du-vivant (public), branche main.
- Fichier principal : index.html ; titre « Le Langage du Vivant — Lire les Écritures comme un corps vivant, du Jardin au Royaume » ; contient des sections sur Daniel et l'Arbre de vie.
- Dernier commit retrouvé : 5c7230b00caaaef86bc164639c7f19167a6776b7, 13 décembre 2026, liaison de deux études sur la pierre de Daniel.
- README.md : bilan historique de 162 pages récupérées, 159 fichiers Drive mis à jour et 261 références non résolues ; chiffres non revérifiés et avertissement de transfert possiblement périmé.

## Documents Drive vérifiés
- Portail principal des études, cartes et suivi : ID 1WozmPth0KnR1GC0F0mEGeyEu7q4f8uGT ; modifié 2026-12-13 17:46 UTC ; titre HTML « Le Langage du Vivant — Poste de pilotage ».
- Études réunies de la Genèse à l'Apocalypse (B–C) : ID 1pTC4cIDmK648DnN6jIA993gP6F_EQQUA ; modifié 2026-12-06 ; titre HTML « Le Langage du Vivant — Études bibliques réunies ».
- L'Arbre de vie et les douze fruits : ID 1oxR7kIIjrlizG1jfzs_Ud_GoVAAxVYqY ; modifié 2026-12-11 ; titre HTML « Arbre de vie, douze fruits et guérison des nations — Le Langage du Vivant ».

## Conclusions vérifiées
- Le portail GitHub et le portail Drive ont des structures et titres différents. Ne pas remplacer l'un par l'autre sans comparaison structurée.
- L'historique GitHub confirme un travail de raccordement de fiches en novembre et décembre 2026.
- La présence de l'étude complète « Arbre de vie et douze fruits » dans GitHub n'a pas encore été démontrée.
- La recherche de code GitHub n'a retourné aucun résultat pour les requêtes de contrôle ; cela ne démontre pas l'absence des fichiers.

## Prochaines vérifications
1. Obtenir un inventaire exhaustif des chemins GitHub et des fichiers du dossier Drive source.
2. Comparer les titres, identifiants canoniques, sections et empreintes de contenu.
3. Identifier les ajouts de Drive absents de GitHub sans créer de doublons.
4. Contrôler les liens internes et la publication du portail.
5. N'intégrer que les changements vérifiés, avec historique Git et lecture de contrôle.

**Règle de conservation :** préserver les sources, illustrations et textes existants ; distinguer N1/N2/N3 ; ne jamais confondre synchronisation et écrasement.


## Deuxième passage du 22 décembre 2026

Cinq pages existantes relues après enregistrement, onze sections dépliables et dix illustrations SVG reprises. Les chemins et fragments locaux des cinq pages ont été contrôlés dans le code. Les destinations externes, les interactions sur appareils et le déploiement restent à vérifier. Le relevé initial ci-dessous reste historique.

- [La semence promise — sections 9 à 14](1mHdERT-0sqwY2soGKye1kzKa3TBdXjcJ.html)
  - Mentions sans lien direct à contrôler — Ketura — six branches consolidées · Ismaël — douze princes · Séphora — époux de sang · C530 — Filiation et héritage · Schuach — pierres vivantes · Eaux, palmiers et Temple · Les deux fronts — Schuach · Schuach — deux appartenances
- [La femme et Babylone — sortie et silence](1_M234q4Qq-nDQCt_x74POIWM2_ZwymeB.html)
  - Mentions sans lien direct à contrôler — Les navigateurs en deuil et la voix du ciel
- [Le rejeton d’Isaï — racine sainte](1V_Q61RrzNk-ueav3FRcNOMP3TyBMKX3u.html)
  - Mentions sans lien direct à contrôler — La bannière des nations — Nes, élévation et rassemblement · lexique du Germe · Germe et racine de David · Racine sainte
- [Les sept lampes — huile et Germe](1Qi40UUSUwvdvmtC-32g-gL3UwMmldpg4.html)
  - Mentions sans lien direct à contrôler — Lin et lumignon · Dix vierges · Sept chandeliers · Onction · B10 — Huile, lumière et témoignage · C509/C519 — Sept arbres · C193 — Roues, yeux et cornes
- [Les nations — renvoi au tableau existant](1YsRWwQh15PvR8G04bfkuhWhEVBnjH5E1.html)

## Inventaire du 22 décembre avant intégration de LV-R08

Comparaison des 23 commits jusqu’à feef0c44, y compris le fichier initial. Le dépôt compte 173 fichiers dont 160 pages HTML et 9 images WebP. Le dossier source direct contient 273 fichiers HTML. Le rapprochement par identifiant donne 135 paires. Les 25 pages GitHub et 138 documents Drive sans correspondance directe peuvent inclure des index renommés, des archives ou des variantes. Ces chiffres ne mesurent pas les études manquantes.

Sur les 135 paires, 60 ont un texte identique et 57 un texte différent après retrait des styles, scripts et balises et normalisation des espaces. Les 18 autres nécessitent un contrôle manuel (fin HTML non repérée ou texte hors limite de comparaison). Les longueurs indiquent les caractères extraits, parfois partiels. Images, liens et rendu peuvent différer à texte égal.

LV-R08 a été enrichie dans le fichier existant au commit 25a02f8c. La version GitHub conserve le tableau antérieur sous « Lecture par passage ». Les notes de travail de Drive restent séparées. Les autres écarts restent à examiner avant intégration.

| Page GitHub | Comparaison initiale | GitHub | Drive |
|---|---|---:|---:|
| [1-VwCoKzAYkl2N6hHHUPTlAD5k3sezIsY.html](./1-VwCoKzAYkl2N6hHHUPTlAD5k3sezIsY.html) | Texte différent | 9018 | 10539 |
| [1-Xoke6phTaXPIZkisoUXPPDJfeWBoObg.html](./1-Xoke6phTaXPIZkisoUXPPDJfeWBoObg.html) | Texte identique | 9106 | 9106 |
| [1-fBbZxBAUmVQ06AVpViWoYJU7ZYWGddE.html](./1-fBbZxBAUmVQ06AVpViWoYJU7ZYWGddE.html) | Texte identique | 4653 | 4653 |
| [1-pD4lqhGaLnP-g_BiReZfjv5S3x_nsjV.html](./1-pD4lqhGaLnP-g_BiReZfjv5S3x_nsjV.html) | Texte identique | 4639 | 4639 |
| [1-sZcmeLewAZRnLkrx-XI4k3rM1aj5PZM.html](./1-sZcmeLewAZRnLkrx-XI4k3rM1aj5PZM.html) | Texte différent | 3584 | 3629 |
| [1-tO7YrVljR57FQSOor_jfPSZaV_1wHvV.html](./1-tO7YrVljR57FQSOor_jfPSZaV_1wHvV.html) | Texte identique | 8844 | 8844 |
| [101O6CZJ54rTUzZFhHYHUmUkV-Jm6Qm2R.html](./101O6CZJ54rTUzZFhHYHUmUkV-Jm6Qm2R.html) | Sans correspondance directe | 1402 | — |
| [10Veh-Q-QHt5XrD0pveyZjzy81J8PFrNJ.html](./10Veh-Q-QHt5XrD0pveyZjzy81J8PFrNJ.html) | Sans correspondance directe | 79130 | — |
| [10x_wwVTef2bnyoRPJSBKN4WwttN3iUUi.html](./10x_wwVTef2bnyoRPJSBKN4WwttN3iUUi.html) | Texte identique | 2756 | 2756 |
| [11-5vcex4fYcqe13Ny9u4Y9jFXDIoFuaM.html](./11-5vcex4fYcqe13Ny9u4Y9jFXDIoFuaM.html) | Texte identique | 3041 | 3041 |
| [11Y9y0jD4fcR52VLNEgWjTucE5Fmltxpv.html](./11Y9y0jD4fcR52VLNEgWjTucE5Fmltxpv.html) | Texte identique | 8281 | 8281 |
| [12mWra0119saXKYSHvjf4JNsWrRWmmkRW.html](./12mWra0119saXKYSHvjf4JNsWrRWmmkRW.html) | Contrôle manuel | 4619058 | — |
| [12rMD6b3aa79Hn4XDDWEVXvwiN37zyvUG.html](./12rMD6b3aa79Hn4XDDWEVXvwiN37zyvUG.html) | Texte identique | 2447 | 2447 |
| [137YuKq9a6z8lLWWRbTup_dm58so8WIu4.html](./137YuKq9a6z8lLWWRbTup_dm58so8WIu4.html) | Texte identique | 7035 | 7035 |
| [13GqH0gHPjNMRGB0WjOoK3nqC8MGHXD03.html](./13GqH0gHPjNMRGB0WjOoK3nqC8MGHXD03.html) | Sans correspondance directe | 219 | — |
| [141zDWyuiVI1Swirl9XltSLmXSQUNhsIO.html](./141zDWyuiVI1Swirl9XltSLmXSQUNhsIO.html) | Texte identique | 2662 | 2662 |
| [14OConQnvU1NNDgIZVBqeuSHadjfjwDIW.html](./14OConQnvU1NNDgIZVBqeuSHadjfjwDIW.html) | Contrôle manuel | 4221256 | 307299 |
| [152aW4sjOPkHiX7xTXiFC-vVHmCoGZ7Nz.html](./152aW4sjOPkHiX7xTXiFC-vVHmCoGZ7Nz.html) | Texte différent | 45273 | 49702 |
| [156lbntR_vFwiediTM_rvo125qirmRzEh.html](./156lbntR_vFwiediTM_rvo125qirmRzEh.html) | Texte identique | 4798 | 4798 |
| [16M1xgF-RDmZk5QpTbb5b8jpkZZdNBguV.html](./16M1xgF-RDmZk5QpTbb5b8jpkZZdNBguV.html) | Texte identique | 802 | 802 |
| [17EtdTYEwTZuDiT6UsAbpcr2QiQyv7FnU.html](./17EtdTYEwTZuDiT6UsAbpcr2QiQyv7FnU.html) | Texte identique | 9880 | 9880 |
| [17yn9NKru2i5VbLC0l8er2dINKygYDnkC.html](./17yn9NKru2i5VbLC0l8er2dINKygYDnkC.html) | Sans correspondance directe | 199258 | — |
| [1839hGHmizO01LEqjp7bCpuabntbcyOG3.html](./1839hGHmizO01LEqjp7bCpuabntbcyOG3.html) | Texte identique | 7335 | 7335 |
| [1A0s2OBI2VQYPg0eRnhp6q3XrVrg5m0Ub.html](./1A0s2OBI2VQYPg0eRnhp6q3XrVrg5m0Ub.html) | Texte différent | 175926 | 235713 |
| [1APkoVI_VPjtfAyhNrpWD2G_gBtw7CI4q.html](./1APkoVI_VPjtfAyhNrpWD2G_gBtw7CI4q.html) | Texte identique | 4601 | 4601 |
| [1AphaF_5scyGw3kBYNNRIl0wVsxWC_kiy.html](./1AphaF_5scyGw3kBYNNRIl0wVsxWC_kiy.html) | Texte différent | 97319 | 145973 |
| [1BEK7pcDkRV9FHu2UgBeBC-D6z-gwGyW8.html](./1BEK7pcDkRV9FHu2UgBeBC-D6z-gwGyW8.html) | Texte différent | 137908 | 184961 |
| [1BF_Xc9E-JZ4fTxWDX9kKjmwWLiMDBX0l.html](./1BF_Xc9E-JZ4fTxWDX9kKjmwWLiMDBX0l.html) | Sans correspondance directe | 306001 | — |
| [1BjsPNjSjIEGLhZUOmwKZnojAGS44BFKl.html](./1BjsPNjSjIEGLhZUOmwKZnojAGS44BFKl.html) | Texte différent | 144652 | 152292 |
| [1BvP3fBNJ3ZdTI2VnaMCxvTdoEqlnys2C.html](./1BvP3fBNJ3ZdTI2VnaMCxvTdoEqlnys2C.html) | Texte identique | 4877 | 4877 |
| [1C1BJxGwn45_2wO78B9FTLAa-wWKdDL7Z.html](./1C1BJxGwn45_2wO78B9FTLAa-wWKdDL7Z.html) | Sans correspondance directe | 150585 | — |
| [1CMw19WYM_6R7HUNpS3qp2WnaGtHMd4HM.html](./1CMw19WYM_6R7HUNpS3qp2WnaGtHMd4HM.html) | Texte identique | 8940 | 8940 |
| [1CRkrLPOmD_EUGIW2htjO8dHHZ3HRxRmA.html](./1CRkrLPOmD_EUGIW2htjO8dHHZ3HRxRmA.html) | Contrôle manuel | 3233680 | — |
| [1CWJQawyyB_gj4RAmNMkVmLVDwDXgzfP8.html](./1CWJQawyyB_gj4RAmNMkVmLVDwDXgzfP8.html) | Texte différent | 20671 | 20782 |
| [1Ct3msMdAN0DaeUh7LAcWQ-sogiU_5dCT.html](./1Ct3msMdAN0DaeUh7LAcWQ-sogiU_5dCT.html) | Texte différent | 5949 | 6028 |
| [1D-DoZs_kh4FbQoIO-LxY2R5dNBK0YcyB.html](./1D-DoZs_kh4FbQoIO-LxY2R5dNBK0YcyB.html) | Texte identique | 3441 | 3441 |
| [1D5-Q7pDTGYZeVK3UbfLPW0eLYY_2ZUaY.html](./1D5-Q7pDTGYZeVK3UbfLPW0eLYY_2ZUaY.html) | Texte différent | 156946 | 157118 |
| [1DULA_9hkGbVzJqOwLaJGjlthds-O6dKh.html](./1DULA_9hkGbVzJqOwLaJGjlthds-O6dKh.html) | Texte identique | 4207 | 4207 |
| [1DYn2W1S9te1ImoBS-CEEhq7yQ5UPOFRb.html](./1DYn2W1S9te1ImoBS-CEEhq7yQ5UPOFRb.html) | Texte différent | 8381 | 8437 |
| [1DYs0skfGFHgm0fXc_MLuEG_JU-fCNMUq.html](./1DYs0skfGFHgm0fXc_MLuEG_JU-fCNMUq.html) | Contrôle manuel | 1117072 | — |
| [1DdsLqMlVzETvskTdPGfOpASA1phGy3zm.html](./1DdsLqMlVzETvskTdPGfOpASA1phGy3zm.html) | Texte identique | 3047 | 3047 |
| [1DpZOwR_hv6BdzLJdFw7vW4kTvd5ifjMm.html](./1DpZOwR_hv6BdzLJdFw7vW4kTvd5ifjMm.html) | Texte identique | 4131 | 4131 |
| [1Dsc1Xs-EplSUV0EEc1zrS_mAwZWsCVv4.html](./1Dsc1Xs-EplSUV0EEc1zrS_mAwZWsCVv4.html) | Texte identique | 1402 | 1402 |
| [1E6FfEhy47WTj7jQAyZNmjHsIR8Ud-8_V.html](./1E6FfEhy47WTj7jQAyZNmjHsIR8Ud-8_V.html) | Texte différent | 150280 | 154253 |
| [1EQD2CCF-IU-harD3NJl8EioYlcVIOZm2.html](./1EQD2CCF-IU-harD3NJl8EioYlcVIOZm2.html) | Texte différent | 8451 | 8451 |
| [1EUJF1OOMFQopDDFeirWckxFy9s52G6ek.html](./1EUJF1OOMFQopDDFeirWckxFy9s52G6ek.html) | Contrôle manuel | 264479 | — |
| [1E_ut0IYeD1pkJWzVTHHyaGFabtDfjNA4.html](./1E_ut0IYeD1pkJWzVTHHyaGFabtDfjNA4.html) | Texte différent | 192402 | 199643 |
| [1Em1n7zLVTc29fEXRKwLqWGCseMfktkFV.html](./1Em1n7zLVTc29fEXRKwLqWGCseMfktkFV.html) | Sans correspondance directe | 50136 | — |
| [1FSFUFyLrQnnDipq4B_tBWSs2GFs1AuSK.html](./1FSFUFyLrQnnDipq4B_tBWSs2GFs1AuSK.html) | Texte différent | 4576 | 5124 |
| [1FogjtvlojeTHxxpMCGHqZiDvm8Z560wA.html](./1FogjtvlojeTHxxpMCGHqZiDvm8Z560wA.html) | Texte identique | 5652 | 5652 |
| [1FvQY5jOyF9B0s8uHcUPTF7EiTIarc5lC.html](./1FvQY5jOyF9B0s8uHcUPTF7EiTIarc5lC.html) | Sans correspondance directe | 63 | — |
| [1HlVBLdoPrcahjkIAMVFg3xz4cPSSFRbh.html](./1HlVBLdoPrcahjkIAMVFg3xz4cPSSFRbh.html) | Texte identique | 1633 | 1633 |
| [1ISE0nfVfUcGXZHPr8l9D3HKIHNAIgAT-.html](./1ISE0nfVfUcGXZHPr8l9D3HKIHNAIgAT-.html) | Texte identique | 4654 | 4654 |
| [1IWg1e7LdQ6EjHhv_Uqlo7IIOIQklqxrw.html](./1IWg1e7LdQ6EjHhv_Uqlo7IIOIQklqxrw.html) | Texte identique | 3461 | 3461 |
| [1Ik77AGPSuFWPabrfnN4fTxQ0THwIf9j_.html](./1Ik77AGPSuFWPabrfnN4fTxQ0THwIf9j_.html) | Sans correspondance directe | 1768 | — |
| [1JHeCgYlrAEP0mWgo8WTrdN53yjwqdVHW.html](./1JHeCgYlrAEP0mWgo8WTrdN53yjwqdVHW.html) | Texte identique | 9439 | 9439 |
| [1JygI45tUIFQOt-XJ_rynb7-FCnn__UTh.html](./1JygI45tUIFQOt-XJ_rynb7-FCnn__UTh.html) | Texte identique | 442 | 442 |
| [1KdMytTAtkp-pUWBUOgKKrzKyewRqxICt.html](./1KdMytTAtkp-pUWBUOgKKrzKyewRqxICt.html) | Texte identique | 7270 | 7270 |
| [1L_6zL4Y_ZrzL-Jk8lioqbq3aiWnhhCvm.html](./1L_6zL4Y_ZrzL-Jk8lioqbq3aiWnhhCvm.html) | Texte identique | 7764 | 7764 |
| [1LhYGK2YXdCUbwChORzJ3uTiRDepTDPBy.html](./1LhYGK2YXdCUbwChORzJ3uTiRDepTDPBy.html) | Texte différent | 1577 | 12676 |
| [1Li0Mm8hTq61euBHWTPFUj9twRoPCUM63.html](./1Li0Mm8hTq61euBHWTPFUj9twRoPCUM63.html) | Texte identique | 6163 | 6163 |
| [1Lmj89NYBpo-EECtukubuu-VxTij6HN0Q.html](./1Lmj89NYBpo-EECtukubuu-VxTij6HN0Q.html) | Texte identique | 2470 | 2470 |
| [1MFwlY9cwb4SvV9YKpwwoiVrgizOL-7mR.html](./1MFwlY9cwb4SvV9YKpwwoiVrgizOL-7mR.html) | Texte différent | 327738 | 454590 |
| [1MzLp4M4wFWfLBBqBqUe7VFcpxZVwUJdp.html](./1MzLp4M4wFWfLBBqBqUe7VFcpxZVwUJdp.html) | Texte différent | 6859 | 18829 |
| [1NSg53V8w9ZomeltjWiepNR3htU2D9-1R.html](./1NSg53V8w9ZomeltjWiepNR3htU2D9-1R.html) | Sans correspondance directe | 1285322 | — |
| [1NV6bG7Hk4q8R_P4mXMq9Cf3QeMuISiuL.html](./1NV6bG7Hk4q8R_P4mXMq9Cf3QeMuISiuL.html) | Texte identique | 8519 | 8519 |
| [1NjPmMZsVBdIh7ddAW_snEeX4Gxmq-1en.html](./1NjPmMZsVBdIh7ddAW_snEeX4Gxmq-1en.html) | Contrôle manuel | 963590 | 12700 |
| [1P2SNnshttX2wBc1gbb_JEr2Dq_TisbTM.html](./1P2SNnshttX2wBc1gbb_JEr2Dq_TisbTM.html) | Texte différent | 8147 | 8208 |
| [1PbR9FUWJMHdVxi2CLZHT28OScc_jEjn_.html](./1PbR9FUWJMHdVxi2CLZHT28OScc_jEjn_.html) | Texte identique | 3329 | 3329 |
| [1Qi40UUSUwvdvmtC-32g-gL3UwMmldpg4.html](./1Qi40UUSUwvdvmtC-32g-gL3UwMmldpg4.html) | Texte différent | 7685 | 11346 |
| [1RD-VtY29ijXFBf521lArgurVlJMrHTYO.html](./1RD-VtY29ijXFBf521lArgurVlJMrHTYO.html) | Sans correspondance directe | 1659 | — |
| [1RGwUFOGVyHKs5xTl2iz0zwFJBgkjzzQZ.html](./1RGwUFOGVyHKs5xTl2iz0zwFJBgkjzzQZ.html) | Texte identique | 3156 | 3156 |
| [1RJZ23qUj8nrRcct2ddbtih-8Rte6BY3r.html](./1RJZ23qUj8nrRcct2ddbtih-8Rte6BY3r.html) | Texte identique | 3755 | 3755 |
| [1RTHQ86UC1tbRMsD-vtYHvq3mp9SLwude.html](./1RTHQ86UC1tbRMsD-vtYHvq3mp9SLwude.html) | Texte différent | 73646 | 90645 |
| [1RVW2CPDWG9sTUi4ANe8u2Q1yFvMw6G3X.html](./1RVW2CPDWG9sTUi4ANe8u2Q1yFvMw6G3X.html) | Contrôle manuel | 5892 | 2019129 |
| [1SVsWELW7c-r1ADedR39KoE5wUVQb4_Xi.html](./1SVsWELW7c-r1ADedR39KoE5wUVQb4_Xi.html) | Texte différent | 65495 | 67618 |
| [1Sg1UwELtvqLoiIkUhGkF_Ww9ED3JxWrB.html](./1Sg1UwELtvqLoiIkUhGkF_Ww9ED3JxWrB.html) | Contrôle manuel | 308098 | — |
| [1T07FzPhcaODUssdUQc424H5YfwHkGFhu.html](./1T07FzPhcaODUssdUQc424H5YfwHkGFhu.html) | Sans correspondance directe | 735 | — |
| [1TTIn9ju0pP71qBu6Jo8gQoKS3x6jpBA_.html](./1TTIn9ju0pP71qBu6Jo8gQoKS3x6jpBA_.html) | Texte différent | 19939 | 24852 |
| [1Te_B9iAmsR6TCBzJKaWVUrdnUDN05zFH.html](./1Te_B9iAmsR6TCBzJKaWVUrdnUDN05zFH.html) | Texte identique | 11895 | 11895 |
| [1TplbywWBJyu76Hjbi_rBoGfUi4RLWl0p.html](./1TplbywWBJyu76Hjbi_rBoGfUi4RLWl0p.html) | Texte identique | 1688 | 1688 |
| [1U0uW-aA-_G8X1-Iv7p0gh_8A-ag2OYt9.html](./1U0uW-aA-_G8X1-Iv7p0gh_8A-ag2OYt9.html) | Texte différent | 41731 | 60894 |
| [1U4Q0jSLdSY8y_YbxTnjQwhdi1JzjwxLT.html](./1U4Q0jSLdSY8y_YbxTnjQwhdi1JzjwxLT.html) | Texte différent | 9595 | 11389 |
| [1UEiXzqfpxB7SMGqm0PPUszf3CvDRWwiA.html](./1UEiXzqfpxB7SMGqm0PPUszf3CvDRWwiA.html) | Texte identique | 5870 | 5870 |
| [1V_Q61RrzNk-ueav3FRcNOMP3TyBMKX3u.html](./1V_Q61RrzNk-ueav3FRcNOMP3TyBMKX3u.html) | Texte différent | 8242 | 10367 |
| [1VsSdN1GErmN6N2CuKCXk4bg4b4cw8o31.html](./1VsSdN1GErmN6N2CuKCXk4bg4b4cw8o31.html) | Texte identique | 16073 | 16073 |
| [1Vw_trjGPycpNuhB3Rf0lo3R-k1bRQT2R.html](./1Vw_trjGPycpNuhB3Rf0lo3R-k1bRQT2R.html) | Texte différent | 78647 | 85999 |
| [1W1wVEN6d4w2cHrh3_zupBhXl-irlDEnk.html](./1W1wVEN6d4w2cHrh3_zupBhXl-irlDEnk.html) | Sans correspondance directe | 12500 | — |
| [1Wz_RZzscwaGBaBc5rMwFHZZNMAiJa1ji.html](./1Wz_RZzscwaGBaBc5rMwFHZZNMAiJa1ji.html) | Texte différent | 186261 | 320097 |
| [1XGYtM1a1yMTWlgH813fQv8CsQuy-Kliu.html](./1XGYtM1a1yMTWlgH813fQv8CsQuy-Kliu.html) | Texte différent | 94255 | 401763 |
| [1YpyoC14ElpO8xbM_q-grkqKM-MLE2q8h.html](./1YpyoC14ElpO8xbM_q-grkqKM-MLE2q8h.html) | Texte différent | 41726 | 43886 |
| [1YsRWwQh15PvR8G04bfkuhWhEVBnjH5E1.html](./1YsRWwQh15PvR8G04bfkuhWhEVBnjH5E1.html) | Texte différent | 88801 | 92806 |
| [1ZAtg091_huZFN9mhK-Jm7BCxtE94TKQ0.html](./1ZAtg091_huZFN9mhK-Jm7BCxtE94TKQ0.html) | Contrôle manuel | 966112 | 1055933 |
| [1ZMwjA6-JuJmnqztHxZxBKTwczmP67KKS.html](./1ZMwjA6-JuJmnqztHxZxBKTwczmP67KKS.html) | Texte identique | 5036 | 5036 |
| [1ZVmcDFopwytjy4aESPgjvCXBejkIyZea.html](./1ZVmcDFopwytjy4aESPgjvCXBejkIyZea.html) | Texte différent | 210618 | 369068 |
| [1_-GiA-NexHW2MAlhc-hWdK1p9rVtEwMy.html](./1_-GiA-NexHW2MAlhc-hWdK1p9rVtEwMy.html) | Contrôle manuel | 838 | — |
| [1_DT5RCc0yQHs0K_0hcUSJNQwI9asFwBA.html](./1_DT5RCc0yQHs0K_0hcUSJNQwI9asFwBA.html) | Sans correspondance directe | 2440 | — |
| [1_M234q4Qq-nDQCt_x74POIWM2_ZwymeB.html](./1_M234q4Qq-nDQCt_x74POIWM2_ZwymeB.html) | Texte différent | 4121 | 8627 |
| [1_Mf6BcjEOfVmRBIduosxjqX_J4aYtoUH.html](./1_Mf6BcjEOfVmRBIduosxjqX_J4aYtoUH.html) | Texte identique | 67053 | 67053 |
| [1aIvI3JXYzk5-g7DoQouitkK4bEI7SnKJ.html](./1aIvI3JXYzk5-g7DoQouitkK4bEI7SnKJ.html) | Texte identique | 5400 | 5400 |
| [1asQ8RA37wzh_1vU1az6JZoVH5Z24AHNz.html](./1asQ8RA37wzh_1vU1az6JZoVH5Z24AHNz.html) | Texte identique | 1422 | 1422 |
| [1c5YRx3K0X2Ixvi5FR9SFiUnVlGg3sV-k.html](./1c5YRx3K0X2Ixvi5FR9SFiUnVlGg3sV-k.html) | Texte identique | 3156 | 3156 |
| [1c88nTRMgWHzrnUul3gOIK098FhIL-DlX.html](./1c88nTRMgWHzrnUul3gOIK098FhIL-DlX.html) | Sans correspondance directe | 3735 | — |
| [1cH0rmz688anpJDPbaR9cXu6yTnuwivt7.html](./1cH0rmz688anpJDPbaR9cXu6yTnuwivt7.html) | Contrôle manuel | 1104118 | — |
| [1cZSzaieYgJBLFVDx728xTREqfik9MX4X.html](./1cZSzaieYgJBLFVDx728xTREqfik9MX4X.html) | Texte différent | 50006 | 423228 |
| [1dH4aQPVyzaVhNxw2N6WqOOgcv4hkxvIh.html](./1dH4aQPVyzaVhNxw2N6WqOOgcv4hkxvIh.html) | Sans correspondance directe | 1136 | — |
| [1dQ6THwQ7-oOhFRbHa8CeYYuyUtVoESbX.html](./1dQ6THwQ7-oOhFRbHa8CeYYuyUtVoESbX.html) | Texte différent | 174869 | 183877 |
| [1dxSxeNCFOiD1uZ_d_uXXMqltOROe4P71.html](./1dxSxeNCFOiD1uZ_d_uXXMqltOROe4P71.html) | Texte différent | 8803 | 264149 |
| [1e7w76Jb7us1xzfXY5OdNgmd_-3M0A-Xx.html](./1e7w76Jb7us1xzfXY5OdNgmd_-3M0A-Xx.html) | Contrôle manuel | 53088 | 826528 |
| [1eR1uQ_MtIjMNkMbAgRXIAfMHxFVHewHS.html](./1eR1uQ_MtIjMNkMbAgRXIAfMHxFVHewHS.html) | Texte identique | 1907 | 1907 |
| [1estLA27GiKd634eJQz7lW5Ws-EEhLtOy.html](./1estLA27GiKd634eJQz7lW5Ws-EEhLtOy.html) | Texte identique | 3058 | 3058 |
| [1fuxnNWs2Fnv5kpleXWTLZ3w7Q1-83LKu.html](./1fuxnNWs2Fnv5kpleXWTLZ3w7Q1-83LKu.html) | Texte différent | 187515 | 196923 |
| [1h1bB_coIwut7pAzCLbdeqzspwhj1v7pw.html](./1h1bB_coIwut7pAzCLbdeqzspwhj1v7pw.html) | Sans correspondance directe | 166220 | — |
| [1hUb4kWYPbpasLPtEZrURSVQs8GaDaBQW.html](./1hUb4kWYPbpasLPtEZrURSVQs8GaDaBQW.html) | Contrôle manuel | 252510 | — |
| [1hWTar7rnebScqoMJf-lA6LmocgiECG0C.html](./1hWTar7rnebScqoMJf-lA6LmocgiECG0C.html) | Contrôle manuel | 966 | — |
| [1i5rNbfFeLjgS9yYrTktdBwHbplk6Obqz.html](./1i5rNbfFeLjgS9yYrTktdBwHbplk6Obqz.html) | Texte différent | 4874 | 6062 |
| [1iWfkoVr1trCxCqSYpFPX1nEIaYJj20co.html](./1iWfkoVr1trCxCqSYpFPX1nEIaYJj20co.html) | Texte identique | 8287 | 8287 |
| [1laL3FuQhhCnhVQRFIynHRHGbdRYVx0TO.html](./1laL3FuQhhCnhVQRFIynHRHGbdRYVx0TO.html) | Texte identique | 5764 | 5764 |
| [1lfazZkp28PVp6IIIOclrNjbVkxkTd027.html](./1lfazZkp28PVp6IIIOclrNjbVkxkTd027.html) | Texte différent | 1066 | 1145 |
| [1mF1Rx3vgqp2jTAPN8P4IrAqDmoJ_SY-5.html](./1mF1Rx3vgqp2jTAPN8P4IrAqDmoJ_SY-5.html) | Texte identique | 9741 | 9741 |
| [1mHdERT-0sqwY2soGKye1kzKa3TBdXjcJ.html](./1mHdERT-0sqwY2soGKye1kzKa3TBdXjcJ.html) | Texte différent | 9209 | 23753 |
| [1mU3Qv4vZwCKHX3D10z7ijdNSYlKIN4xD.html](./1mU3Qv4vZwCKHX3D10z7ijdNSYlKIN4xD.html) | Texte différent | 9049 | 86817 |
| [1naFxUTWT8tZ8j465jtJQ0HRhh14gF7Js.html](./1naFxUTWT8tZ8j465jtJQ0HRhh14gF7Js.html) | Texte identique | 4060 | 4060 |
| [1oFQDbRsq6aehOhuJ9CN5EcFh0Sr_G2ff.html](./1oFQDbRsq6aehOhuJ9CN5EcFh0Sr_G2ff.html) | Sans correspondance directe | 125510 | — |
| [1oJk6loXIb7bpwhC5fAJoboZo_kfeUsFY.html](./1oJk6loXIb7bpwhC5fAJoboZo_kfeUsFY.html) | Sans correspondance directe | 18529 | — |
| [1ovIaH634_Xa7z2jo8iNq7SaKgSO3XXfr.html](./1ovIaH634_Xa7z2jo8iNq7SaKgSO3XXfr.html) | Texte différent | 56894 | 63109 |
| [1oxR7kIIjrlizG1jfzs_Ud_GoVAAxVYqY.html](./1oxR7kIIjrlizG1jfzs_Ud_GoVAAxVYqY.html) | Texte différent | 5952 | 15338 |
| [1p1b9XljOVKgyPZFqLSFbkJug4p6vxfbm.html](./1p1b9XljOVKgyPZFqLSFbkJug4p6vxfbm.html) | Texte différent | 21173 | 268682 |
| [1pAzOQz9-SSUJL8AC3063zPNgt69-XdM7.html](./1pAzOQz9-SSUJL8AC3063zPNgt69-XdM7.html) | Texte différent | 812 | 866 |
| [1pQQ5LfFr2VRP2kDHY3qTrouvjvPbhtW0.html](./1pQQ5LfFr2VRP2kDHY3qTrouvjvPbhtW0.html) | Texte différent | 56213 | 266619 |
| [1pTC4cIDmK648DnN6jIA993gP6F_EQQUA.html](./1pTC4cIDmK648DnN6jIA993gP6F_EQQUA.html) | Texte différent | 28429 | 262151 |
| [1qQXlIVgqL89Yp3kdMMtDU4pHEBHtOw4e.html](./1qQXlIVgqL89Yp3kdMMtDU4pHEBHtOw4e.html) | Texte différent | 5445 | 31342 |
| [1qel7INvH5XpAycHBkijPugpJgycy523p.html](./1qel7INvH5XpAycHBkijPugpJgycy523p.html) | Contrôle manuel | 294493 | — |
| [1rE7l1h5ewCAQh-1CWkLeo8qtA0N6mey5.html](./1rE7l1h5ewCAQh-1CWkLeo8qtA0N6mey5.html) | Contrôle manuel | 300310 | — |
| [1rZEFDzPGqqpRVhCLtv91uEWLQqjG6RUW.html](./1rZEFDzPGqqpRVhCLtv91uEWLQqjG6RUW.html) | Sans correspondance directe | 22785 | — |
| [1rrRgIIHF0JxnHMu0jnICgnY-n2DAyEs4.html](./1rrRgIIHF0JxnHMu0jnICgnY-n2DAyEs4.html) | Texte identique | 3408 | 3408 |
| [1sOzw4yf7pgiDhBkAIu2zqxyrEkGLajpO.html](./1sOzw4yf7pgiDhBkAIu2zqxyrEkGLajpO.html) | Texte identique | 6701 | 6701 |
| [1sXF4bk9o30mHAxrhIkxu9q7sLcrGXhru.html](./1sXF4bk9o30mHAxrhIkxu9q7sLcrGXhru.html) | Texte différent | 1682 | 8313 |
| [1sb--g3vLRk___WOaxBujARbKCwl6GeoI.html](./1sb--g3vLRk___WOaxBujARbKCwl6GeoI.html) | Texte différent | 251087 | 290082 |
| [1sdmshXxUvmcQCMRDkrKPe0U0gNu6oJQh.html](./1sdmshXxUvmcQCMRDkrKPe0U0gNu6oJQh.html) | Texte identique | 3522 | 3522 |
| [1seuycD2MJn3GwVZIfv7SfrX-I0c-z0z2.html](./1seuycD2MJn3GwVZIfv7SfrX-I0c-z0z2.html) | Texte différent | 44280 | 47927 |
| [1sw10KjD_cNwIQMffYo714UG5KzqCEiRk.html](./1sw10KjD_cNwIQMffYo714UG5KzqCEiRk.html) | Sans correspondance directe | 1638 | — |
| [1swrL5enXnPmZOSaEiKqD3KCeS0aToNZC.html](./1swrL5enXnPmZOSaEiKqD3KCeS0aToNZC.html) | Texte identique | 3611 | 3611 |
| [1utNsC4kIhZAYC45vCxwnv4XPkuFuvgzD.html](./1utNsC4kIhZAYC45vCxwnv4XPkuFuvgzD.html) | Texte différent | 56894 | 107686 |
| [1uwMPuxYzB578WIAbQ-vUEHS2K5Mxd3iW.html](./1uwMPuxYzB578WIAbQ-vUEHS2K5Mxd3iW.html) | Texte différent | 313006 | 395108 |
| [1uzKR-a4wW6jzV3Htog0kTTsJ7i2qwdCX.html](./1uzKR-a4wW6jzV3Htog0kTTsJ7i2qwdCX.html) | Sans correspondance directe | 1638 | — |
| [1vMASWH2fcXFcNv_Oa3M2byuDZdRkrP90.html](./1vMASWH2fcXFcNv_Oa3M2byuDZdRkrP90.html) | Contrôle manuel | 1191482 | 34002 |
| [1voVUXPPYj60_mtmlqTWH5CNS5vJ6lKXj.html](./1voVUXPPYj60_mtmlqTWH5CNS5vJ6lKXj.html) | Texte identique | 9908 | 9908 |
| [1vuxIkuDxY1kPTbqEhR4rjohI-aZrT75u.html](./1vuxIkuDxY1kPTbqEhR4rjohI-aZrT75u.html) | Texte identique | 3741 | 3741 |
| [1wM7QpW7D7VM0bv5DcbKQfWsfvVsXCwUN.html](./1wM7QpW7D7VM0bv5DcbKQfWsfvVsXCwUN.html) | Texte identique | 3422 | 3422 |
| [1xA5ajulCr1QMpSaZ7yMnUm5sOQAZCff3.html](./1xA5ajulCr1QMpSaZ7yMnUm5sOQAZCff3.html) | Texte identique | 3039 | 3039 |
| [1xUS2Sgj_HrUBNIRPgqW9KKuCi3OOpGzb.html](./1xUS2Sgj_HrUBNIRPgqW9KKuCi3OOpGzb.html) | Sans correspondance directe | 130000 | — |
| [1xdr7MI57asLcHp_KaH_mNhTQNUmI4O3x.html](./1xdr7MI57asLcHp_KaH_mNhTQNUmI4O3x.html) | Texte différent | 10106 | 14836 |
| [1yuLqNcPLFRURgTQKm4b33UY4bEXgX6SU.html](./1yuLqNcPLFRURgTQKm4b33UY4bEXgX6SU.html) | Texte différent | 3551 | 3787 |
| [1zWCVgydXSn-EBITO0lIPKk8XE-t1cqBR.html](./1zWCVgydXSn-EBITO0lIPKk8XE-t1cqBR.html) | Texte identique | 3565 | 3565 |
| [1zlXSTYcPferivZWoVpjI3HJDi-xFn879.html](./1zlXSTYcPferivZWoVpjI3HJDi-xFn879.html) | Texte différent | 16718 | 17467 |
| [1znLr0r_2PFm-3c67mnIC4FMq419duyHR.html](./1znLr0r_2PFm-3c67mnIC4FMq419duyHR.html) | Texte différent | 46058 | 47364 |
| [1zs5w-gCFKNLOd_yVQVb-txmSdOYE54jO.html](./1zs5w-gCFKNLOd_yVQVb-txmSdOYE54jO.html) | Contrôle manuel | 759 | — |
| [fresque-immersive.html](./fresque-immersive.html) | Sans correspondance directe | 1105 | — |
| [index.html](./index.html) | Sans correspondance directe | 381466 | — |
