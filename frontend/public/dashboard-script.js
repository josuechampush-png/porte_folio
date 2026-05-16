


let len = document.getElementById('table').rows.length;

if(len <= 1){
    document.getElementById('listePH3').innerText = "Liste de projets(0)";
}else{
    document.getElementById('listePH3').innerText = "Liste de projets(" +(len-1)+ ")";
}



function aff(){
    let divform = document.getElementById('divform');
    
    if(divform.style.display === 'none'){
        divform.style.display = 'block'
    }else{
        divform.style.display = 'none'
    }
}



function shareForm(){
    let titre = document.getElementById('titre').value;

    if(titre === ""){
        alert('Veuillez remplire le champ !');
        return;
    }else{
        fetch('/addP', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({titre: titre})
        });
    }

    setTimeout(()=>{
        location.reload();
    }, 100);
}


function supprProjet(btn){
    const ligne = btn.parentNode.parentNode;
    const projetID = ligne.cells[0].innerText;

    let c = confirm('Voulez-vraiment supprimer le projet: '+ligne.cells[2].innerText+' ?');
    if(!c){
        return;
    }

    if(!projetID){
        console.log("Echec de suppression !");
        return;
    }else{
        fetch(
            '/supprP/'+projetID, { method: 'DELETE'}
        )
        .then(res => res.json())
        .then(data =>{
            if(data.success){
                setTimeout(()=>{ location.href = '/dash' }, 100);
            }else{
                alert("Echec de suppression !");
            }
        }).catch(err => {
            alert("Erreur du serveur !")
            console.log(err);
        })
    }
    
}


function modifProjet(btn){

    const ligne = btn.parentNode.parentNode;
    const projetID = ligne.cells[0].innerText;

    let titre = ligne.cells[2].innerText;

    let newTitre = prompt('Entrer le nouvaux nom: ',titre)

    if(newTitre === ""){
        alert('Champ vide !')
        return;
    }

    if(!projetID || !titre){
        console.log("Aucune modification !");
        return;
    }else{
        fetch('/modifP/'+projetID, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({titre : newTitre})
        })
        .then(res => res.json())
        .then(data =>{
            if(data.success){
                setTimeout(()=>{ location.href = '/dash' }, 100);
            }else{
                alert("Echec de modification !");
            }
        }).catch(err => {
            alert("Erreur serveur !")
            console.log(err);
        })
    }

}





//===================================
// PARTIE TACHES
//===================================


function ouvrirProjet(btn){
    const ligne = btn.parentNode.parentNode;
    const projetID = ligne.cells[0].innerText;

    if(btn && projetID){
        setTimeout(()=>{ location.href = '/dashT/'+projetID }, 100);
    }else{
        alert("Erreur d'ouverture du projet !");
    }
}


