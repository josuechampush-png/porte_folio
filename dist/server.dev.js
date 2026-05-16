"use strict";

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

var express = require('express');

var ejs = require('ejs');

var cors = require('cors');

var app = express();

var mysql = require('mysql2/promise');

var path = require('path');

var session = require('express-session');

var bcrypt = require('bcrypt');

app.use(cors());
app.use(express.json());
app.engine('html', ejs.__express);
app.use(express["static"](path.join(__dirname, "frontend/views")));
app.use(express["static"](path.join(__dirname, "frontend/public")));
app.use(express["static"](path.join(__dirname, "frontend/stylesheet")));
app.use(express["static"](path.join(__dirname, "frontend/images")));
app.set("view engine", "html");
app.set("views", path.join(__dirname, "frontend/views"));

var connection = require('./db');

app.use(session({
  secret: 'JosueChampush123',
  // clé secrète pour signer la session
  resave: false,
  // évite de sauvegarder si rien n’a changé
  saveUninitialized: false,
  // ne crée pas de session vide
  cookie: {
    secure: false,
    // true seulement en HTTPS
    maxAge: 1000 * 60 * 60 * 24 * 30 // 30 jours

  }
}));
app.get('/', function (req, res) {
  res.render('login');
});
app.post('/ins', function _callee(req, res) {
  var _req$body, nom, email, pwd, _ref, _ref2, exist, pwd_hasher, _ref3, _ref4, result, userID;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _req$body = req.body, nom = _req$body.nom, email = _req$body.email, pwd = _req$body.pwd; // 1. Vérifier si email existe déjà

          _context.next = 4;
          return regeneratorRuntime.awrap(connection.query('SELECT * FROM users WHERE email = ?', [email]));

        case 4:
          _ref = _context.sent;
          _ref2 = _slicedToArray(_ref, 1);
          exist = _ref2[0];

          if (!(exist.length > 0)) {
            _context.next = 9;
            break;
          }

          return _context.abrupt("return", res.json({
            success: false,
            message: "Email déjà utilisé"
          }));

        case 9:
          _context.next = 11;
          return regeneratorRuntime.awrap(bcrypt.hash(pwd, 10));

        case 11:
          pwd_hasher = _context.sent;
          _context.next = 14;
          return regeneratorRuntime.awrap(connection.query('INSERT INTO users (nom, email, motdepasse) VALUES (?, ?, ?)', [nom, email, pwd_hasher]));

        case 14:
          _ref3 = _context.sent;
          _ref4 = _slicedToArray(_ref3, 1);
          result = _ref4[0];
          // 3. récupérer ID généré
          userID = result.insertId; // 4. stocker session

          req.session.userID = userID;
          res.json({
            success: true,
            message: "Inscription réussie",
            userID: userID
          });
          _context.next = 26;
          break;

        case 22:
          _context.prev = 22;
          _context.t0 = _context["catch"](0);
          console.log(_context.t0);
          res.json({
            success: false,
            message: "Erreur inscription"
          });

        case 26:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 22]]);
});
app.post('/conn', function _callee2(req, res) {
  var _req$body2, email, pwd, _ref5, _ref6, rows, test;

  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _req$body2 = req.body, email = _req$body2.email, pwd = _req$body2.pwd; // =========================
          // 1. Chercher utilisateur
          // =========================

          _context2.next = 4;
          return regeneratorRuntime.awrap(connection.query('SELECT * FROM users WHERE email = ?', [email]));

        case 4:
          _ref5 = _context2.sent;
          _ref6 = _slicedToArray(_ref5, 1);
          rows = _ref6[0];

          if (!(rows.length === 0)) {
            _context2.next = 9;
            break;
          }

          return _context2.abrupt("return", res.json({
            success: false,
            message: "Email ou mot de passe incorrect"
          }));

        case 9:
          _context2.next = 11;
          return regeneratorRuntime.awrap(bcrypt.compare(pwd, rows[0].motdepasse));

        case 11:
          test = _context2.sent;

          if (test) {
            _context2.next = 14;
            break;
          }

          return _context2.abrupt("return", res.json({
            success: false,
            message: "Email ou mot de passe incorrect"
          }));

        case 14:
          req.session.userID = rows[0].userID;
          return _context2.abrupt("return", res.json({
            success: true,
            message: "Connexion réussie"
          }));

        case 18:
          _context2.prev = 18;
          _context2.t0 = _context2["catch"](0);
          console.log(_context2.t0);
          res.json({
            success: false,
            message: "Erreur connexion"
          });

        case 22:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 18]]);
});
app.get('/dash', function _callee3(req, res) {
  var userID, _ref7, _ref8, r;

  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          userID = req.session.userID;
          _context3.next = 4;
          return regeneratorRuntime.awrap(connection.query('SELECT * FROM projets WHERE userID  = ?', [userID]));

        case 4:
          _ref7 = _context3.sent;
          _ref8 = _slicedToArray(_ref7, 1);
          r = _ref8[0];

          if (r) {
            res.render('dashboard', {
              r: r
            });
          } else {
            console.log("Erreur de recuperation de données !");
          }

          _context3.next = 14;
          break;

        case 10:
          _context3.prev = 10;
          _context3.t0 = _context3["catch"](0);
          console.log(_context3.t0);
          res.json({
            error: _context3.t0.message
          });

        case 14:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 10]]);
});
app.post('/addP', function (req, res) {
  try {
    var titre = req.body.titre;
    var userID = req.session.userID;
    var r = connection.query('INSERT INTO projets(titre, userID) VALUES(?, ?)', [titre, userID]);

    if (r) {
      res.redirect('/');
    } else {
      console.log("Erreur d'insertion de données !");
      res.redirect('/');
    }
  } catch (e) {
    console.log(e);
    res.json({
      error: e.message
    });
  }
});
app.put('/modifP/:projetID', function (req, res) {
  try {
    var projetID = req.params.projetID;
    var titre = req.body.titre;
    var r = connection.query('UPDATE projets SET titre = ? WHERE projetID = ?', [titre, projetID]);

    if (r) {
      res.json({
        success: true
      });
    } else {
      res.json({
        success: false
      });
    }
  } catch (e) {
    console.log(e);
    res.json({
      success: false,
      error: e.message
    });
  }
});
app["delete"]('/supprP/:projetID', function (req, res) {
  try {
    var projetID = req.params.projetID;
    var r = connection.query('DELETE FROM projets WHERE projetID = ?', [projetID]);

    if (r) {
      res.json({
        success: true
      });
    } else {
      res.json({
        success: false
      });
    }
  } catch (e) {
    console.log(e);
    res.json({
      success: false,
      massage: e
    });
  }
}); //===================================
// PARTIE TACHES
//===================================

app.get('/dashT/:projetID', function _callee4(req, res) {
  var projetID, _ref9, _ref10, r;

  return regeneratorRuntime.async(function _callee4$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          projetID = req.params.projetID;
          _context4.next = 4;
          return regeneratorRuntime.awrap(connection.query('SELECT * FROM taches WHERE projetID = ?', [projetID]));

        case 4:
          _ref9 = _context4.sent;
          _ref10 = _slicedToArray(_ref9, 1);
          r = _ref10[0];

          if (r) {
            res.render('tachesDashboard', {
              r: r,
              projetID: projetID
            });
          } else {
            console.log('Erreur de recuperation de données !');
            res.send('Erreur de recuperation de données !');
          }

          _context4.next = 14;
          break;

        case 10:
          _context4.prev = 10;
          _context4.t0 = _context4["catch"](0);
          console.log(_context4.t0);
          res.json({
            success: false,
            error: _context4.t0.message
          });

        case 14:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 10]]);
});
app.post('/addT', function _callee5(req, res) {
  var _req$body3, titre, desc, status, priorite, dateFinT, projetID, r;

  return regeneratorRuntime.async(function _callee5$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _req$body3 = req.body, titre = _req$body3.titre, desc = _req$body3.desc, status = _req$body3.status, priorite = _req$body3.priorite, dateFinT = _req$body3.dateFinT, projetID = _req$body3.projetID;
          _context5.next = 4;
          return regeneratorRuntime.awrap(connection.query('INSERT INTO taches(titre, description, status, priorite, due_date, projetID) VALUES(?,?,?,?,?,?)', [titre, desc, status, priorite, dateFinT, projetID]));

        case 4:
          r = _context5.sent;

          if (r[0].affectedRows > 0) {
            res.json({
              success: true,
              message: 'Tache ajoutée...'
            });
          } else {
            res.json({
              success: false,
              message: 'Echec ajout !'
            });
          }

          _context5.next = 12;
          break;

        case 8:
          _context5.prev = 8;
          _context5.t0 = _context5["catch"](0);
          console.log(_context5.t0);
          res.json({
            success: false,
            error: _context5.t0.message
          });

        case 12:
        case "end":
          return _context5.stop();
      }
    }
  }, null, null, [[0, 8]]);
});
app["delete"]('/supprT/:tacheID', function (req, res) {
  try {
    var tacheID = req.params.tacheID;
    var r = connection.query('DELETE FROM taches WHERE tacheID = ?', [tacheID]);

    if (r) {
      res.json({
        success: true,
        message: 'Tache ajouté...'
      });
    } else {
      console.log('Erreur de Supression !');
      res.send('Erreur de Supression !');
    }
  } catch (e) {
    console.log(e);
    res.send(e);
  }
});
app.put('/modifT/:tacheID', function (req, res) {
  try {
    var tacheID = req.params.tacheID;
    var titre = req.body.titre;
    var desc = req.body.desc;
    var r = connection.query('UPDATE taches SET titre = ?, description = ? WHERE tacheID = ?', [titre, desc, tacheID]);

    if (r) {
      res.json({
        success: true
      });
    } else {
      res.json({
        success: false
      });
    }
  } catch (e) {
    console.log(e);
    res.send(e);
  }
});
app.put('/priorite/:tacheID', function (req, res) {
  try {
    var tacheID = req.params.tacheID;
    var priorite = req.body.priorite;
    var r = connection.query('UPDATE taches SET priorite = ? WHERE tacheID = ?', [priorite, tacheID]);

    if (r) {
      res.json({
        success: true
      });
    } else {
      res.json({
        success: false
      });
    }
  } catch (e) {
    console.log(e);
    res.send(e);
  }
});
app.put('/status/:tacheID', function (req, res) {
  try {
    var tacheID = req.params.tacheID;
    var status = req.body.status;
    var r = connection.query('UPDATE taches SET status = ? WHERE tacheID = ?', [status, tacheID]);

    if (r) {
      res.json({
        success: true
      });
    } else {
      res.json({
        success: false
      });
    }
  } catch (e) {
    console.log(e);
    res.send(e);
  }
}); //========================
// A propos
//========================

app.get('/apropos', function (req, res) {
  res.render('apropos');
}); //========================
// LANCEMENT DU SERVEUR
//========================

app.listen(3000, '0.0.0.0', function () {
  console.log("Serveur lancer sur localhost:3000");
});