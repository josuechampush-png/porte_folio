

const table = document.getElementById('table');
let len = table.rows.length;

if(table.rows[1] && table.rows[1].cells[0].innerText === "Aucune tâche disponible"){
    document.getElementById('listeTH3').innerText =
    "Liste de tâches(0)";
}else{
    document.getElementById('listeTH3').innerText =
    "Liste de tâches(" + (len - 1) + ")";
}




/* ========================================= */
/* FONCTION OUVRIR TACHE */
/* ========================================= */

function ouvrirTache(btn){

    /* ========================================= */
    /* RECUPERATION DE LA LIGNE */
    /* ========================================= */

    // Récupère la ligne du tableau
    const ligne = btn.parentNode.parentNode;



    /* ========================================= */
    /* RECUPERATION DES DONNEES */
    /* ========================================= */

    // Récupère l'id
    let id = ligne.cells[1].innerText;

    // Récupère le titre
    let titre = ligne.cells[2].innerText;

    // Récupère la description
    let desc = ligne.cells[3].innerText;

    // Récupère le status
    let status = ligne.cells[4].innerText;

    // Récupère la priorité
    let priorite = ligne.cells[5].innerText;



    /* ========================================= */
    /* FORMATAGE DES DATES */
    /* ========================================= */

    // Récupère la date de fin
    // Conversion en format français
    // Permet d'enlever :
    // - GMT
    // - Texte anglais
    // - Fuseau horaire affiché
    let dateFinT = new Date(
        ligne.cells[6].innerText
    ).toLocaleString('fr-FR');



    // Récupère la date de création
    // Conversion en format français
    let dateDebT = new Date(
        ligne.cells[7].innerText
    ).toLocaleString('fr-FR');



    /* ========================================= */
    /* CREATION DU HTML */
    /* ========================================= */

    // Structure HTML des informations
    // Cette structure est compatible avec le CSS
    let infos = `

        <div class="blocInfo">

            <span>Id :</span>

            <p>${id}</p>

        </div>



        <div class="blocInfo">

            <span>Titre :</span>

            <p>${titre}</p>

        </div>



        <div class="blocInfo">

            <span>Description :</span>

            <p>${desc}</p>

        </div>



        <div class="blocInfo">

            <span>Status :</span>

            <p>${status}</p>

        </div>



        <div class="blocInfo">

            <span>Priorité :</span>

            <p>${priorite}</p>

        </div>



        <div class="blocInfo">

            <span>Date de creation :</span>

            <p>${dateDebT}</p>

        </div>



        <div class="blocInfo">

            <span>Date de fin :</span>

            <p>${dateFinT}</p>

        </div>

    `;



    /* ========================================= */
    /* RECHERCHE DE L'ANCIENNE DIV */
    /* ========================================= */

    // Recherche si la div existe déjà
    let ancienneDiv = document.getElementById('infosTache');



    /* ========================================= */
    /* CREATION DE LA DIV */
    /* ========================================= */

    // Création de la nouvelle div
    let dv = document.createElement('div');

    // Insertion du HTML
    dv.innerHTML = infos;

    // Ajout de l'id
    dv.id = 'infosTache';




    /* ========================================= */
    /* RECUPERATION DU BOUTON */
    /* ========================================= */

    // Récupère la cellule des actions
    let etat = ligne.cells[8];

    // Récupère le bouton ouvrir
    let bo = etat.querySelector("#btnOuvrirTache");




    /* ========================================= */
    /* OUVERTURE / FERMETURE */
    /* ========================================= */

    // Vérifie le texte du bouton
    if(bo.innerText === "Ouvrir"){

        // Change le texte
        bo.innerText = "Fermer";

        // Supprime l'ancienne div si elle existe
        if(ancienneDiv){

            ancienneDiv.remove();
        }

        // Ajoute la nouvelle div au body
        document.body.appendChild(dv);

    }else{

        // Remet le texte
        bo.innerText = "Ouvrir";

        // Vérifie si la div existe
        if(ancienneDiv){

            // Supprime la div
            ancienneDiv.remove();
        }
    }
}








/* ====================================================== */
/* ===== AFFICHER / CACHER LE FORMULAIRE DES TACHES ===== */
/* ====================================================== */

function affT(){

    // Récupère le div du formulaire
    let divformT = document.getElementById('divformT');


    // Sécurité :
    // Vérifie si l'élément existe avant utilisation
    // Evite une erreur JavaScript si l'id est incorrect
    if(!divformT){

        console.log("divformT introuvable !");
        return;
    }


    // Si le formulaire est caché
    if(divformT.style.display === 'none'){

        // On l'affiche
        divformT.style.display = 'block';

    }else{

        // Sinon on le cache
        divformT.style.display = 'none';
    }
}





/* ========================================= */
/* ===== GESTION DE LA DATE MINIMALE ===== */
/* ========================================= */


// Récupère l'input date
const dateInput = document.getElementById("dateFinT");


// Vérifie si l'input existe
if(dateInput){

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

function shareFormT(){


    // Récupère le titre
    // trim() supprime les espaces inutiles
    let titre = document.getElementById('titreT').value.trim();


    // Récupère le textarea description
    let descElement = document.getElementById('desc');


    // Si desc existe :
    // on prend sa valeur
    //
    // Sinon :
    // chaîne vide
    let desc = descElement ? descElement.value.trim() : "";


    // Récupère le status
    let status = document.getElementById('status').value;


    // Récupère la priorité
    let priorite = document.getElementById('priorite').value;


    // Récupère la date
    let dateFinT = document.getElementById('dateFinT').value.trim();




    /* ================= VALIDATION ================= */


    // Vérifie les champs obligatoires
    if(titre === "" || dateFinT === ""){

        alert('Veuillez remplire correctement les champs !');
        return;
    }


    // Vérifie que projetID existe
    //
    // Cas :
    // tableau vide
    // ou erreur HTML
    if(!projetID){

        alert("Projet introuvable !");
        return;
    }



    if(desc === ""){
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
    })


    // Convertit la réponse en JSON
    .then(res => res.json())


    // Réponse du serveur
    .then(data =>{

        // Si ajout réussi
        if(data.success){

            // Recharge la page
            setTimeout(()=>{

                location.href = '/dashT/' + projetID;

            },100);

        }else{

            alert("Echec d'ajout !");
        }

    })


    // Gestion des erreurs serveur
    .catch(err => {

        alert("Erreur du serveur !");

        console.log(err);
    });

}






/* ================================= */
/* ===== SUPPRESSION DE TACHE ===== */
/* ================================= */

function supprTache(btn){


    // Vérifie si le bouton existe
    if(!btn){

        console.log("Bouton introuvable !");
        return;
    }


    // Récupère la ligne du bouton cliqué
    let ligne = btn.parentNode.parentNode;


    // Vérifie si la ligne existe
    if(!ligne){

        console.log("Ligne introuvable !");
        return;
    }


    // Récupère l'id caché
    const tacheID = ligne.cells[0].innerText.trim();


    // Vérifie l'id
    if(!tacheID){

        alert("ID de tâche introuvable !");
        return;
    }


    // Demande confirmation
    let c = confirm(
        'Voulez-vraiment supprimer la tache ' +
        ligne.cells[2].innerText
    );


    // Si utilisateur annule
    if(!c){

        return;
    }



    /* ================= FETCH ================= */


    fetch('/supprT/' + tacheID, {

        method: 'DELETE'
    })


    .then(res => res.json())


    .then(data =>{

        if(data.success){

            // Recharge la page
            setTimeout(()=>{

                location.href = '/dashT/' + projetID;

            },100);

        }else{

            alert("Echec de suppression !");
        }

    })


    .catch(err => {

        alert("Erreur du serveur !");

        console.log(err);
    });

}







/* ================================ */
/* ===== MODIFICATION TACHE ===== */
/* ================================ */

function modifTache(btn){


    // Vérifie le bouton
    if(!btn){

        console.log("Bouton introuvable !");
        return;
    }


    // Ligne contenant la tâche
    const ligne = btn.parentNode.parentNode;


    // ID caché
    const tacheID = ligne.cells[0].innerText.trim();


    // Ancien titre
    let titre = ligne.cells[2].innerText.trim();


    // Ancienne description
    let desc = ligne.cells[3].innerText.trim();




    /* ================= PROMPT ================= */


    let newTitre = prompt(
        'Entrer le nouvaux nom: ',
        titre
    );


    let newDesc = prompt(
        'Entrer le nouvelle description: ',
        desc
    );



    // Si utilisateur clique sur Annuler
    if(newTitre === null || newDesc === null){

        alert("Modification annulée !");
        return;
    }



    // Nettoyage des espaces
    newTitre = newTitre.trim();
    newDesc = newDesc.trim();



    // Vérifie les champs
    if(newTitre === "" || newDesc === ""){

        alert('Champs vide !');
        return;
    }



    // Vérifie les données importantes
    if(!projetID || !newTitre || !newDesc){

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

            titre : newTitre,

            desc: newDesc
        })
    })


    .then(res => res.json())


    .then(data =>{

        if(data.success){

            // Recharge la page
            setTimeout(()=>{

                location.href = '/dashT/' + projetID;

            },100);

        }else{

            alert("Echec de modification !");
        }

    })


    .catch(err => {

        alert("Erreur serveur !");

        console.log(err);
    });

}







/* ============================== */
/* ===== CHANGER LA PRIORITE ===== */
/* ============================== */

function prioriteTache(btn){

    if(!btn){

        console.log("Bouton introuvable !");
        return;
    }


    const ligne = btn.parentNode.parentNode;


    const tacheID = ligne.cells[0].innerText.trim();


    let priorite = ligne.cells[5].innerText.trim();


    if(priorite === 'Moin_important'){

        priorite = 'Important';

    }else if(priorite === 'Important'){

        priorite = 'Tres_important'

    }else if(priorite === 'Tres_important') {

        if(confirm(
            'Voullez-vous retirer les privillèges de la tache ' +
            ligne.cells[2].innerText
        )){
            priorite = 'Moin_important'

        }else{
            return;
        }

    }else{
        alert('Priorite non valide !');
        return;
    }


    fetch('/priorite/' + tacheID, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            priorite : priorite
        })
    })


    .then(res => res.json())


    .then(data =>{

        if(data.success){

            // Recharge la page
            setTimeout(()=>{

                location.href = '/dashT/' + projetID;

            },100);

        }else{

            alert("Echec de modification !");
        }

    })


    .catch(err => {

        alert("Erreur serveur !");

        console.log(err);
    });

}








/* ============================== */
/* ===== CHANGER LE STATUS ===== */
/* ============================== */

function statusTache(btn){


    // Vérifie le bouton
    if(!btn){

        console.log("Bouton introuvable !");
        return;
    }


    // Ligne actuelle
    const ligne = btn.parentNode.parentNode;


    // ID de la tâche
    const tacheID = ligne.cells[0].innerText.trim();


    // Status actuel
    let status = ligne.cells[4].innerText.trim();




    /* ================= LOGIQUE STATUS ================= */


    // Passage :
    // A_faire -> En_cours
    if(status === 'A_faire'){

        status = 'En_cours';

    // Passage :
    // En_cours -> Terminer
    }else if(status === 'En_cours'){


        // Confirmation utilisateur
        if(confirm(
            'Avez-vous Terminé la tache ' +
            ligne.cells[2].innerText
        )){

            status = 'Terminer';

        }else{

            return;
        }

    // Déjà terminé
    }else if(status === 'Terminer') {

        if(confirm(
            'Voullez-vous Formater le status de la tache ' +
            ligne.cells[2].innerText
        )){
            status = 'A_faire';
        }else{
            return;
        }

    // Status inconnu
    }else{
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

            status : status
        })
    })
    .then(res => res.json())
    .then(data =>{

        if(data.success){

            // Recharge la page
            setTimeout(()=>{

                location.href = '/dashT/' + projetID;

            },100);

        }else{

            alert("Echec de modification !");
        }

    })
    .catch(err => {

        alert("Erreur serveur !");

        console.log(err);
    });

}









/* ============================== */
/* ===== CHANGER LA PRIORITE ===== */
/* ============================== */

function proprieteTache(btn){

    if(!btn){

        console.log("Bouton introuvable !");
        return;
    }


    const ligne = btn.parentNode.parentNode;


    const tacheID = ligne.cells[0].innerText.trim();


    let priorite = ligne.cells[5].innerText.trim();


    if(priorite === 'Moin_important'){

        priorite = 'Important';

    }else if(priorite === 'Important'){

        priorite = 'Tres_important'

    }else if(priorite === 'Tres_important') {

        if(confirm(
            'Voullez-vous retirer les privillèges de la tache ' +
            ligne.cells[2].innerText
        )){
            priorite = 'Moin_important'

        }else{
            return;
        }

    }else{
        alert('Priorite non valide !');
        return;
    }


    fetch('/status/' + tacheID, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            priorite : priorite
        })
    })


    .then(res => res.json())


    .then(data =>{

        if(data.success){

            // Recharge la page
            setTimeout(()=>{

                location.href = '/dashT/' + projetID;

            },100);

        }else{

            alert("Echec de modification !");
        }

    })


    .catch(err => {

        alert("Erreur serveur !");

        console.log(err);
    });

}




