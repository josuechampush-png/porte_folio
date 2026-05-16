const express = require('express');
const ejs = require('ejs');
const cors = require('cors');
const app = express();
const mysql = require('mysql2/promise');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');

app.use(cors());
app.use(express.json());
app.engine('html', ejs.__express);
app.use(express.static(path.join(__dirname, "frontend/views")));
app.use(express.static(path.join(__dirname, "frontend/public")));
app.use(express.static(path.join(__dirname, "frontend/stylesheet")));
app.use(express.static(path.join(__dirname, "frontend/images")));
app.set("view engine", "html");
app.set("views", path.join(__dirname, "frontend/views"));


const connection = require('./db');


app.use(session({

    secret: 'JosueChampush123', // clé secrète pour signer la session

    resave: false, // évite de sauvegarder si rien n’a changé

    saveUninitialized: false, // ne crée pas de session vide

    cookie: {
        secure: false, // true seulement en HTTPS
        maxAge: 1000 * 60 * 60 * 24 * 30 // 30 jours
    }
}));


app.get('/', (req, res)=>{
    res.render('login');
});





app.post('/ins', async (req, res) => {

    try {

        let { nom, email, pwd } = req.body;

        // 1. Vérifier si email existe déjà
        const [exist] = await connection.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (exist.length > 0) {
            return res.json({
                success: false,
                message: "Email déjà utilisé"
            });
        }

        //Crypter le mot de passe
        const pwd_hasher = await bcrypt.hash(pwd, 10);

        // 2. INSERT utilisateur
        const [result] = await connection.query(
            'INSERT INTO users (nom, email, motdepasse) VALUES (?, ?, ?)',
            [nom, email, pwd_hasher]
        );

        // 3. récupérer ID généré
        const userID = result.insertId;

        // 4. stocker session
        req.session.userID = userID;

        res.json({
            success: true,
            message: "Inscription réussie",
            userID: userID
        });

    } catch (e) {
        console.log(e);
        res.json({ success: false, message: "Erreur inscription" });
    }
});







app.post('/conn', async (req, res) => {

    try {
        let { email, pwd } = req.body;

        // =========================
        // 1. Chercher utilisateur
        // =========================
        const [rows] = await connection.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        // =========================
        // 2. Vérifier utilisateur
        // =========================
        if(rows.length === 0){
            return res.json({ success: false, message: "Email ou mot de passe incorrect" });
        }

        // =========================
        // 3. Comparer mot de passe
        // =========================
        const test = await bcrypt.compare(pwd, rows[0].motdepasse);

        // =========================
        // 4. Si mot de passe faux
        // =========================
        if(!test){
            return res.json({ success: false, message: "Email ou mot de passe incorrect"});
        }

        req.session.userID = rows[0].userID;

        return res.json({success: true, message: "Connexion réussie" });

    } catch (e) {
        console.log(e);
        res.json({success: false, message: "Erreur connexion" });
    }

});







app.get('/dash', async (req, res)=>{

    try{
        const userID = req.session.userID; 

        const [r] = await connection.query(
            'SELECT * FROM projets WHERE userID  = ?',
            [userID]
        );

        if(r){
            res.render('dashboard', {r});
        }else{
            console.log("Erreur de recuperation de données !");
        }

    }catch(e){
        console.log(e);
       res.json({error: e.message});
    }
});






app.post('/addP', (req, res)=>{
    try{
        let titre = req.body.titre;
        const userID = req.session.userID;

        const r = connection.query(
            'INSERT INTO projets(titre, userID) VALUES(?, ?)',
            [titre, userID]
        );

        if(r){
            res.redirect('/');
        }else{
            console.log("Erreur d'insertion de données !");
            res.redirect('/');
        }

    }catch(e){
        console.log(e);
        res.json({ error: e.message});
    }
});






app.put('/modifP/:projetID', (req, res)=>{
    try{
        const projetID = req.params.projetID;
        let titre = req.body.titre;

        const r = connection.query(
            'UPDATE projets SET titre = ? WHERE projetID = ?',
            [titre, projetID]
        )

        if(r){
            res.json({success: true});
        }else{
            res.json({success: false});
        }

    }catch(e){
        console.log(e);
        res.json({success: false, error: e.message});
    }
})






app.delete('/supprP/:projetID', (req, res)=>{

    try{
        const projetID = req.params.projetID;
        const r = connection.query(
            'DELETE FROM projets WHERE projetID = ?',
            [projetID]
        )

        if(r){
            res.json({success: true});
        }else{
            res.json({success: false});
        }

    }catch(e){
        console.log(e);
        res.json({success: false, massage: e});
    }
});









//===================================
// PARTIE TACHES
//===================================


app.get('/dashT/:projetID', async (req, res)=>{
    try{
        const projetID = req.params.projetID;

        const [r] = await connection.query('SELECT * FROM taches WHERE projetID = ?', [projetID]);

        if(r){
            res.render('tachesDashboard', {r, projetID})
        }else{
            console.log('Erreur de recuperation de données !');
            res.send('Erreur de recuperation de données !')
        }

    }catch(e){
        console.log(e);
        res.json({success: false, error: e.message});
    }
})








app.post('/addT', async (req, res)=>{
    try{

        let {titre, desc, status, priorite, dateFinT, projetID} = req.body;

        const r = await connection.query(
            'INSERT INTO taches(titre, description, status, priorite, due_date, projetID) VALUES(?,?,?,?,?,?)',
            [titre, desc, status, priorite, dateFinT, projetID]
        );

        if(r[0].affectedRows > 0){
            res.json({success: true, message: 'Tache ajoutée...'});

        }else{
            res.json({success: false, message: 'Echec ajout !'});
        }

    }catch(e){
        console.log(e);
        res.json({success: false, error: e.message});
    }
})






app.delete('/supprT/:tacheID', (req, res)=>{
    try{
        const tacheID = req.params.tacheID;
        const r = connection.query('DELETE FROM taches WHERE tacheID = ?', [tacheID]);

        if(r){
            res.json({success: true, message: 'Tache ajouté...'});
        }else{
            console.log('Erreur de Supression !');
            res.send('Erreur de Supression !')
        }

    }catch(e){
        console.log(e);
        res.send(e)
    }
})





app.put('/modifT/:tacheID', (req, res)=>{
    
    try{

        const tacheID = req.params.tacheID;
        let titre = req.body.titre;
        let desc = req.body.desc;

        const r = connection.query(
            'UPDATE taches SET titre = ?, description = ? WHERE tacheID = ?',
            [titre, desc, tacheID]
        )

        if(r){
            res.json({success: true});
        }else{
            res.json({success: false});
        }

    }catch(e){
        console.log(e);
        res.send(e);
    }

});







app.put('/priorite/:tacheID', (req, res)=>{
    try{
        const tacheID = req.params.tacheID;
        let priorite = req.body.priorite;

        const r = connection.query(
            'UPDATE taches SET priorite = ? WHERE tacheID = ?',
            [priorite, tacheID]
        )

        if(r){
            res.json({success: true});
        }else{
            res.json({success: false});
        }

    }catch(e){
        console.log(e);
        res.send(e);
    }
})








app.put('/status/:tacheID', (req, res)=>{
    try{
        const tacheID = req.params.tacheID;
        let status = req.body.status;

        const r = connection.query(
            'UPDATE taches SET status = ? WHERE tacheID = ?',
            [status, tacheID]
        )

        if(r){
            res.json({success: true});
        }else{
            res.json({success: false});
        }

    }catch(e){
        console.log(e);
        res.send(e);
    }
})



//========================
// A propos
//========================


app.get('/apropos', (req, res)=>{
    res.render('apropos');
});






//========================
// LANCEMENT DU SERVEUR
//========================

app.listen(3000, '0.0.0.0', ()=>{
    console.log("Serveur lancer sur localhost:3000");
});



