"use strict";

var len = document.getElementById('table').rows.length;

if (len <= 1) {
  document.getElementById('listePH3').innerText = "Liste de projets(0)";
} else {
  document.getElementById('listePH3').innerText = "Liste de projets(" + (len - 1) + ")";
}

function aff() {
  var divform = document.getElementById('divform');

  if (divform.style.display === 'none') {
    divform.style.display = 'block';
  } else {
    divform.style.display = 'none';
  }
}

function shareForm() {
  var titre = document.getElementById('titre').value;

  if (titre === "") {
    alert('Veuillez remplire le champ !');
    return;
  } else {
    fetch('/addP', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        titre: titre
      })
    });
  }

  setTimeout(function () {
    location.reload();
  }, 100);
}

function supprProjet(btn) {
  var ligne = btn.parentNode.parentNode;
  var projetID = ligne.cells[0].innerText;
  var c = confirm('Voulez-vraiment supprimer le projet: ' + ligne.cells[2].innerText + ' ?');

  if (!c) {
    return;
  }

  if (!projetID) {
    console.log("Echec de suppression !");
    return;
  } else {
    fetch('/supprP/' + projetID, {
      method: 'DELETE'
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      if (data.success) {
        setTimeout(function () {
          location.href = '/dash';
        }, 100);
      } else {
        alert("Echec de suppression !");
      }
    })["catch"](function (err) {
      alert("Erreur du serveur !");
      console.log(err);
    });
  }
}

function modifProjet(btn) {
  var ligne = btn.parentNode.parentNode;
  var projetID = ligne.cells[0].innerText;
  var titre = ligne.cells[2].innerText;
  var newTitre = prompt('Entrer le nouvaux nom: ', titre);

  if (newTitre === "") {
    alert('Champ vide !');
    return;
  }

  if (!projetID || !titre) {
    console.log("Aucune modification !");
    return;
  } else {
    fetch('/modifP/' + projetID, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        titre: newTitre
      })
    }).then(function (res) {
      return res.json();
    }).then(function (data) {
      if (data.success) {
        setTimeout(function () {
          location.href = '/dash';
        }, 100);
      } else {
        alert("Echec de modification !");
      }
    })["catch"](function (err) {
      alert("Erreur serveur !");
      console.log(err);
    });
  }
} //===================================
// PARTIE TACHES
//===================================


function ouvrirProjet(btn) {
  var ligne = btn.parentNode.parentNode;
  var projetID = ligne.cells[0].innerText;

  if (btn && projetID) {
    setTimeout(function () {
      location.href = '/dashT/' + projetID;
    }, 100);
  } else {
    alert("Erreur d'ouverture du projet !");
  }
}