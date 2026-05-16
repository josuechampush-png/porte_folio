"use strict";

// =======================================
// RECUPERATION DES ELEMENTS HTML
// =======================================
// Div contenant le champ nom
var divnom = document.getElementById('divnom'); // Bouton principal

var btnconn = document.getElementById('btnconn'); // Bouton changement mode

var btninscript = document.getElementById('btninscript'); // Titre

var titre = document.getElementById('h1'); // =======================================
// MODE ACTUEL
// =======================================
// false = connexion
// true = inscription

var modeInscription = false; // =======================================
// CHANGEMENT DE MODE
// =======================================

function inscription() {
  // ===================================
  // SI ON EST EN MODE CONNEXION
  // ===================================
  if (modeInscription === false) {
    // Passage mode inscription
    modeInscription = true; // Affichage champ nom

    divnom.style.display = 'block'; // Changement titre

    titre.innerText = 'Inscription'; // Texte bouton principal

    btnconn.innerText = "S'inscrire"; // Texte bouton secondaire

    btninscript.innerText = 'Se connecter ';
    document.getElementById('p').innerText = 'Si vous avez déjà un compte';
  } // ===================================
  // SI ON EST EN MODE INSCRIPTION
  // ===================================
  else {
      // Retour mode connexion
      modeInscription = false; // Cache champ nom

      divnom.style.display = 'none'; // Changement titre

      titre.innerText = 'Connexion'; // Texte bouton principal

      btnconn.innerText = "Connexion"; // Texte bouton secondaire

      btninscript.innerText = "S'inscrire";
      document.getElementById('p').innerText = "Si vous n'avez pas de compe";
    }
} // =======================================
// ENVOI DES DONNEES
// =======================================


function connexion() {
  // Recuperation valeurs
  var nom = document.getElementById('nom').value;
  var email = document.getElementById('email').value;
  var pwd = document.getElementById('password').value; // ===================================
  // MODE INSCRIPTION
  // ===================================

  if (modeInscription === true) {
    // Verification champs
    if (nom === '' || email === '' || pwd === '') {
      alert('Veuillez remplir tous les champs');
      return;
    } // Envoi données inscription


    fetch('/ins', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nom: nom,
        email: email,
        pwd: pwd
      })
    }).then(function (r) {
      return r.json();
    }).then(function (data) {
      if (data.success) {
        setTimeout(function () {
          location.href = '/dash';
        }, 100);
      } else {
        alert("Echec d'inscription. Ce compte existe déjà");
        console.log("Echec d'inscription. Ce compte existe déjà");
      }
    })["catch"](function (err) {
      console.log(err);
    });
  } // ===================================
  // MODE CONNEXION
  // ===================================
  else {
      // Verification champs
      if (email === '' || pwd === '') {
        alert('Veuillez remplir les champs');
        return;
      } // Envoi données connexion


      fetch('/conn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          pwd: pwd
        })
      }).then(function (r) {
        return r.json();
      }).then(function (data) {
        if (data.success) {
          setTimeout(function () {
            location.href = '/dash';
          }, 100);
        } else {
          alert("Echec de connexion. Ce compte n'existe pas !");
          console.log("Echec de connexion. Ce compte n'existe pas !");
        }
      })["catch"](function (err) {
        console.log(err);
      });
    }
}