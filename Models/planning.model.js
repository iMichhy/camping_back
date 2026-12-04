import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query(`SELECT planning_employes.id, planning_employes.date_travail, planning_employes.heure_debut, planning_employes.heure_fin, planning_employes.poste,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom
        FROM planning_employes
        INNER JOIN utilisateurs ON utilisateurs.id = planning_employes.utilisateur_id
        ORDER BY planning_employes.date_travail, planning_employes.heure_debut`);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, date_travail, heure_debut, heure_fin, poste FROM planning_employes WHERE id = ?", [id]);
    return rows[0];
}

async function getByUserId(userId) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, date_travail, heure_debut, heure_fin, poste FROM planning_employes WHERE utilisateur_id = ? ORDER BY date_travail, heure_debut", [userId]);
    return rows;
}

async function getByDate(date) {
    const [rows] = await Db.query(`SELECT planning_employes.id, planning_employes.date_travail, planning_employes.heure_debut, planning_employes.heure_fin, planning_employes.poste,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom
        FROM planning_employes
        INNER JOIN utilisateurs ON utilisateurs.id = planning_employes.utilisateur_id
        WHERE planning_employes.date_travail = ?
        ORDER BY planning_employes.heure_debut`, [date]);
    return rows;
}

async function getBetween(dateDebut, dateFin) {
    const [rows] = await Db.query(`SELECT planning_employes.id, planning_employes.date_travail, planning_employes.heure_debut, planning_employes.heure_fin, planning_employes.poste,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom
        FROM planning_employes
        INNER JOIN utilisateurs ON utilisateurs.id = planning_employes.utilisateur_id
        WHERE planning_employes.date_travail BETWEEN ? AND ?
        ORDER BY planning_employes.date_travail, planning_employes.heure_debut`, [dateDebut, dateFin]);
    return rows;
}

async function insert(planning) {
    const inserted = await Db.query("INSERT INTO planning_employes(utilisateur_id, date_travail, heure_debut, heure_fin, poste) VALUES (?,?,?,?,?)",
        [planning.utilisateur_id, planning.date_travail, planning.heure_debut, planning.heure_fin, planning.poste]);
    return inserted;
}

async function update(id, planning) {
    const updated = await Db.query("UPDATE planning_employes SET utilisateur_id = ?, date_travail = ?, heure_debut = ?, heure_fin = ?, poste = ? WHERE id = ?",
        [planning.utilisateur_id, planning.date_travail, planning.heure_debut, planning.heure_fin, planning.poste, id]);
    return updated;
}

async function deletePlanning(id) {
    const deleted = await Db.query("DELETE FROM planning_employes WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getById,
    getByUserId,
    getByDate,
    getBetween,
    insert,
    update,
    deletePlanning
}