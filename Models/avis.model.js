import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query(`SELECT avis.id, avis.note, avis.commentaire, avis.valide_par_admin, avis.date_avis,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom
        FROM avis
        INNER JOIN utilisateurs ON utilisateurs.id = avis.utilisateur_id
        ORDER BY avis.date_avis DESC`);
    return rows;
}

// avis public
async function getValides() {
    const [rows] = await Db.query(`SELECT avis.id, avis.note, avis.commentaire, avis.date_avis,
        utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom
        FROM avis
        INNER JOIN utilisateurs ON utilisateurs.id = avis.utilisateur_id
        WHERE avis.valide_par_admin = 1
        ORDER BY avis.date_avis DESC`);
    return rows;
}

async function getEnAttente() {
    const [rows] = await Db.query(`SELECT avis.id, avis.note, avis.commentaire, avis.date_avis,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom
        FROM avis
        INNER JOIN utilisateurs ON utilisateurs.id = avis.utilisateur_id
        WHERE avis.valide_par_admin = 0
        ORDER BY avis.date_avis`);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, note, commentaire, valide_par_admin, date_avis FROM avis WHERE id = ?", [id]);
    return rows[0];
}

async function getByUserId(userId) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, note, commentaire, valide_par_admin, date_avis FROM avis WHERE utilisateur_id = ? ORDER BY date_avis DESC", [userId]);
    return rows;
}

async function insert(avis) {
    const inserted = await Db.query("INSERT INTO avis(utilisateur_id, note, commentaire) VALUES (?,?,?)",
        [avis.utilisateur_id, avis.note, avis.commentaire]);
    return inserted;
}

async function update(id, avis) {
    const updated = await Db.query("UPDATE avis SET note = ?, commentaire = ? WHERE id = ?",
        [avis.note, avis.commentaire, id]);
    return updated;
}

async function setValide(id, valide) {
    const updated = await Db.query("UPDATE avis SET valide_par_admin = ? WHERE id = ?", [valide, id]);
    return updated;
}

async function deleteAvis(id) {
    const deleted = await Db.query("DELETE FROM avis WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getValides,
    getEnAttente,
    getById,
    getByUserId,
    insert,
    update,
    setValide,
    deleteAvis
}