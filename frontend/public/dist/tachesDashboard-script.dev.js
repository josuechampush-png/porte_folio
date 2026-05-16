"use strict";

var table = document.getElementById('table');
var len = table.rows.length;

if (table.rows[1] && table.rows[1].cells[0].innerText === "Aucune tâche disponible") {
  document.getElementById('listeTH3').innerText = "Liste de tâches(0)";
} else {
  document.getElementById('listeTH3').innerText = "Liste de tâches(" + (len - 1) + ")";
}
/* ========================================= */

/* FONCTION OUVRIR TACHE */

/* ========================================= */


function ouvrirTache(btn) {
  /* ========================================= */

  /* RECUPERATION DE LA LIGNE */

  /* ========================================= */
  // Récupère la ligne du tableau
  var ligne = btn.parentNode.parentNode;
  /* ========================================= */

  /* RECUPERATION DES DONNEES */

  /* ========================================= */
  // Récupère l'id

  var id = ligne.cells[1].innerText; // Récupère le titre

  var titre = ligne.cells[2].innerText; // Récupère la description

  var desc = ligne.cells[3].innerText; // Récupère le status

  var status = ligne.cells[4].innerText; // Récupère la priorité

  var priorite = ligne.cells[5].innerText;
  /* ========================================= */

  /* FORMATAGE DES DATES */

  /* ========================================= */
  // Récupère la date de fin
  // Conversion en format français
  // Permet d'enlever :
  // - GMT
  // - Texte anglais
  // - Fuseau horaire affiché

  var dateFinT = new Date(ligne.cells[6].innerText).toLocaleString('fr-FR'); // Récupère la date de création
  // Conversion en format français

  var dateDebT = new Date(ligne.cells[7].innerText).toLocaleString('fr-FR');
  /* ========================================= */

  /* CREATION DU HTML */

  /* ========================================= */
  // Structure HTML des informations
  // Cette structure est compatible avec le CSS

  var infos = "\n\n        <div class=\"blocInfo\">\n\n            <span>Id :</span>\n\n            <p>".concat(id, "</p>\n\n        </div>\n\n\n\n        <div class=\"blocInfo\">\n\n            <span>Titre :</span>\n\n            <p>").concat(titre, "</p>\n\n        </div>\n\n\n\n        <div class=\"blocInfo\">\n\n            <span>Description :</span>\n\n            <p>").concat(desc, "</p>\n\n        </div>\n\n\n\n        <div class=\"blocInfo\">\n\n            <span>Status :</span>\n\n            <p>").concat(status, "</p>\n\n        </div>\n\n\n\n        <div class=\"blocInfo\">\n\n            <span>Priorit\xE9 :</span>\n\n            <p>").concat(priorite, "</p>\n\n        </div>\n\n\n\n        <div class=\"blocInfo\">\n\n            <span>Date de creation :</span>\n\n            <p>").concat(dateDebT, "</p>\n\n        </div>\n\n\n\n        <div class=\"blocInfo\">\n\n            <span>Date de fin :</span>\n\n            <p>").concat(dateFinT, "</p>\n\n        </div>\n\n    ");
  /* ========================================= */

  /* RECHERCHE DE L'ANCIENNE DIV */

  /* ========================================= */
  // Recherche si la div existe déjà

  var ancienneDiv = document.getElementById('infosTache');
  /* ========================================= */

  /* CREATION DE LA DIV */

  /* ========================================= */
  // Création de la nouvelle div

  var dv = document.createElement('div'); // Insertion du HTML

  dv.innerHTML = infos; // Ajout de l'id

  dv.id = 'infosTache';
  /* ========================================= */

  /* RECUPERATION DU BOUTON */

  /* ========================================= */
  // Récupère la cellule des actions

  var etat = ligne.cells[8]; // Récupère le bouton ouvrir

  var bo = etat.querySelector("#btnOuvrirTache");
  /* ========================================= */

  /* OUVERTURE / FERMETURE */

  /* ========================================= */
  // Vérifie le texte du bouton

  if (bo.innerText === "Ouvrir") {
    // Change le texte
    bo.innerText = "Fermer"; // Supprime l'ancienne div si elle existe

    if (ancienneDiv) {
      ancienneDiv.remove();
    } // Ajoute la nouvelle div au body


    document.body.appendChild(dv);
  } else {
    // Remet le texte
    bo.innerText = "Ouvrir"; // Vérifie si la div existe

    if (ancienneDiv) {
      // Supprime la div
      ancienneDiv.remove();
    }
  }
}
/* ====================================================== */

/* ===== AFFICHER / CACHER LE FORMULAIRE DES TACHES ===== */

/* ====================================================== */


function affT() {
  // Récupère le div du formulaire
  var divformT = document.getElementById('divformT'); // Sécurité :
  // Vérifie si l'élément existe avant utilisation
  // Evite une erreur JavaScript si l'id est incorrect

  if (!divformT) {
    console.log("divformT introuvable !");
    return;
  } // Si le formulaire est caché


  if (divformT.style.display === 'none') {
    // On l'affiche
    divformT.style.display = 'block';
  } else {
    // Sinon on le cache
    divformT.style.display = 'none';
  }
}
/* ========================================= */

/* ===== GESTION DE LA DATE MINIMALE ===== */

/* ========================================= */
// Récupère l'input date


var dateInput = document.getElementById("dateFinT"); // Vérifie si l'input existe

if (dateInput) {
  // Définit la date minimum à aujourd'hui
  // toISOString() retourne :
  // 2026-05-16T12:00:00.000Z
  //
  // split("T")[0] garde seulement :
  // 2026-05-16
  dateInput.min = new Date().toISOString().split("T")[0];
}
/* ==================================== */

/* ===== AJOUT D'UNE NOUVELLE TACHE ===== */

/* ==================================== */


function shareFormT() {
  // Récupère le titre
  // trim() supprime les espaces inutiles
  var titre = document.getElementById('titreT').value.trim(); // Récupère le textarea description

  var descElement = document.getElementById('desc'); // Si desc existe :
  // on prend sa valeur
  //
  // Sinon :
  // chaîne vide

  var desc = descElement ? descElement.value.trim() : ""; // Récupère le status

  var status = document.getElementById('status').value; // Récupère la priorité

  var priorite = document.getElementById('priorite').value; // Récupère la date

  var dateFinT = document.getElementById('dateFinT').value.trim();
  /* ================= VALIDATION ================= */
  // Vérifie les champs obligatoires

  if (titre === "" || dateFinT === "") {
    alert('Veuillez remplire correctement les champs !');
    return;
  } // Vérifie que projetID existe
  //
  // Cas :
  // tableau vide
  // ou erreur HTML


  if (!projetID) {
    alert("Projet introuvable !");
    return;
  }

  if (desc === "") {
    desc = "Vide !";
  }
  /* ================= ENVOI FETCH ================= */


  fetch('/addT', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      titre: titre,
      desc: desc,
      status: status,
      priorite: priorite,
      dateFinT: dateFinT,
      projetID: projetID
    })
  }) // Convertit la réponse en JSON
  .then(function (res) {
    return res.json();
  }) // Réponse du serveur
  .then(function (data) {
    // Si ajout réussi
    if (data.success) {
      // Recharge la page
      setTimeout(function () {
        location.href = '/dashT/' + projetID;
      }, 100);
    } else {
      alert("Echec d'ajout !");
    }
  }) // Gestion des erreurs serveur
  ["catch"](function (err) {
    alert("Erreur du serveur !");
    console.log(err);
  });
}
/* ================================= */

/* ===== SUPPRESSION DE TACHE ===== */

/* ================================= */


function supprTache(btn) {
  // Vérifie si le bouton existe
  if (!btn) {
    console.log("Bouton introuvable !");
    return;
  } // Récupère la ligne du bouton cliqué


  var ligne = btn.parentNode.parentNode; // Vérifie si la ligne existe

  if (!ligne) {
    console.log("Ligne introuvable !");
    return;
  } // Récupère l'id caché


  var tacheID = ligne.cells[0].innerText.trim(); // Vérifie l'id

  if (!tacheID) {
    alert("ID de tâche introuvable !");
    return;
  } // Demande confirmation


  var c = confirm('Voulez-vraiment supprimer la tache ' + ligne.cells[2].innerText); // Si utilisateur annule

  if (!c) {
    return;
  }
  /* ================= FETCH ================= */


  fetch('/supprT/' + tacheID, {
    method: 'DELETE'
  }).then(function (res) {
    return res.json();
  }).then(function (data) {
    if (data.success) {
      // Recharge la page
      setTimeout(function () {
        location.href = '/dashT/' + projetID;
      }, 100);
    } else {
      alert("Echec de suppression !");
    }
  })["catch"](function (err) {
    alert("Erreur du serveur !");
    console.log(err);
  });
}
/* ================================ */

/* ===== MODIFICATION TACHE ===== */

/* ================================ */


function modifTache(btn) {
  // Vérifie le bouton
  if (!btn) {
    console.log("Bouton introuvable !");
    return;
  } // Ligne contenant la tâche


  var ligne = btn.parentNode.parentNode; // ID caché

  var tacheID = ligne.cells[0].innerText.trim(); // Ancien titre

  var titre = ligne.cells[2].innerText.trim(); // Ancienne description

  var desc = ligne.cells[3].innerText.trim();
  /* ================= PROMPT ================= */

  var newTitre = prompt('Entrer le nouvaux nom: ', titre);
  var newDesc = prompt('Entrer le nouvelle description: ', desc); // Si utilisateur clique sur Annuler

  if (newTitre === null || newDesc === null) {
    alert("Modification annulée !");
    return;
  } // Nettoyage des espaces


  newTitre = newTitre.trim();
  newDesc = newDesc.trim(); // Vérifie les champs

  if (newTitre === "" || newDesc === "") {
    alert('Champs vide !');
    return;
  } // Vérifie les données importantes


  if (!projetID || !newTitre || !newDesc) {
    console.log("Aucune modification !");
    return;
  }
  /* ================= FETCH ================= */


  fetch('/modifT/' + tacheID, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      titre: newTitre,
      desc: newDesc
    })
  }).then(function (res) {
    return res.json();
  }).then(function (data) {
    if (data.success) {
      // Recharge la page
      setTimeout(function () {
        location.href = '/dashT/' + projetID;
      }, 100);
    } else {
      alert("Echec de modification !");
    }
  })["catch"](function (err) {
    alert("Erreur serveur !");
    console.log(err);
  });
}
/* ============================== */

/* ===== CHANGER LA PRIORITE ===== */

/* ============================== */


function prioriteTache(btn) {
  if (!btn) {
    console.log("Bouton introuvable !");
    return;
  }

  var ligne = btn.parentNode.parentNode;
  var tacheID = ligne.cells[0].innerText.trim();
  var priorite = ligne.cells[5].innerText.trim();

  if (priorite === 'Moin_important') {
    priorite = 'Important';
  } else if (priorite === 'Important') {
    priorite = 'Tres_important';
  } else if (priorite === 'Tres_important') {
    if (confirm('Voullez-vous retirer les privillèges de la tache ' + ligne.cells[2].innerText)) {
      priorite = 'Moin_important';
    } else {
      return;
    }
  } else {
    alert('Priorite non valide !');
    return;
  }

  fetch('/priorite/' + tacheID, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      priorite: priorite
    })
  }).then(function (res) {
    return res.json();
  }).then(function (data) {
    if (data.success) {
      // Recharge la page
      setTimeout(function () {
        location.href = '/dashT/' + projetID;
      }, 100);
    } else {
      alert("Echec de modification !");
    }
  })["catch"](function (err) {
    alert("Erreur serveur !");
    console.log(err);
  });
}
/* ============================== */

/* ===== CHANGER LE STATUS ===== */

/* ============================== */


function statusTache(btn) {
  // Vérifie le bouton
  if (!btn) {
    console.log("Bouton introuvable !");
    return;
  } // Ligne actuelle


  var ligne = btn.parentNode.parentNode; // ID de la tâche

  var tacheID = ligne.cells[0].innerText.trim(); // Status actuel

  var status = ligne.cells[4].innerText.trim();
  /* ================= LOGIQUE STATUS ================= */
  // Passage :
  // A_faire -> En_cours

  if (status === 'A_faire') {
    status = 'En_cours'; // Passage :
    // En_cours -> Terminer
  } else if (status === 'En_cours') {
    // Confirmation utilisateur
    if (confirm('Avez-vous Terminé la tache ' + ligne.cells[2].innerText)) {
      status = 'Terminer';
    } else {
      return;
    } // Déjà terminé

  } else if (status === 'Terminer') {
    if (confirm('Voullez-vous Formater le status de la tache ' + ligne.cells[2].innerText)) {
      status = 'A_faire';
    } else {
      return;
    } // Status inconnu

  } else {
    alert('Status non valide !');
    return;
  }
  /* ================= FETCH ================= */


  fetch('/status/' + tacheID, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      status: status
    })
  }).then(function (res) {
    return res.json();
  }).then(function (data) {
    if (data.success) {
      // Recharge la page
      setTimeout(function () {
        location.href = '/dashT/' + projetID;
      }, 100);
    } else {
      alert("Echec de modification !");
    }
  })["catch"](function (err) {
    alert("Erreur serveur !");
    console.log(err);
  });
}
/* ============================== */

/* ===== CHANGER LA PRIORITE ===== */

/* ============================== */


function proprieteTache(btn) {
  if (!btn) {
    console.log("Bouton introuvable !");
    return;
  }

  var ligne = btn.parentNode.parentNode;
  var tacheID = ligne.cells[0].innerText.trim();
  var priorite = ligne.cells[5].innerText.trim();

  if (priorite === 'Moin_important') {
    priorite = 'Important';
  } else if (priorite === 'Important') {
    priorite = 'Tres_important';
  } else if (priorite === 'Tres_important') {
    if (confirm('Voullez-vous retirer les privillèges de la tache ' + ligne.cells[2].innerText)) {
      priorite = 'Moin_important';
    } else {
      return;
    }
  } else {
    alert('Priorite non valide !');
    return;
  }

  fetch('/status/' + tacheID, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      priorite: priorite
    })
  }).then(function (res) {
    return res.json();
  }).then(function (data) {
    if (data.success) {
      // Recharge la page
      setTimeout(function () {
        location.href = '/dashT/' + projetID;
      }, 100);
    } else {
      alert("Echec de modification !");
    }
  })["catch"](function (err) {
    alert("Erreur serveur !");
    console.log(err);
  });
}