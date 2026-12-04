import Db from '../Config/db.js';

async function insert(reservation) {
    const inserted = await Db.query("INSERT INTO reservations(utilisateur_id, hebergement_id, code_promo_id, date_arrivee, date_depart, nombre_personnes, prix_total) VALUES (?,?,?,?,?,?,?)",
        [reservation.utilisateur_id, reservation.hebergement_id, reservation.code_promo_id || null, reservation.date_arrivee, reservation.date_depart, reservation.nombre_personnes, reservation.prix_total]);
    return inserted;
}

async function getAll() {
    const [rows] = await Db.query(`SELECT reservations.id, reservations.date_arrivee, reservations.date_depart, reservations.nombre_personnes, reservations.prix_total, reservations.statut, reservations.date_reservation,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom, utilisateurs.email AS user_email,
        hebergements.id AS hebergement_id, hebergements.nom AS hebergement_nom
        FROM reservations
        INNER JOIN utilisateurs ON utilisateurs.id = reservations.utilisateur_id
        INNER JOIN hebergements ON hebergements.id = reservations.hebergement_id
        ORDER BY reservations.date_reservation DESC`);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, hebergement_id, code_promo_id, date_arrivee, date_depart, nombre_personnes, prix_total, statut, date_reservation FROM reservations WHERE id = ?", [id]);
    return rows[0];
}

async function getByUserId(userId) {
    const [rows] = await Db.query(`SELECT reservations.id, reservations.date_arrivee, reservations.date_depart, reservations.nombre_personnes, reservations.prix_total, reservations.statut,
        hebergements.id AS hebergement_id, hebergements.nom AS hebergement_nom, hebergements.type AS hebergement_type
        FROM reservations
        INNER JOIN hebergements ON hebergements.id = reservations.hebergement_id
        WHERE reservations.utilisateur_id = ?
        ORDER BY reservations.date_arrivee DESC`, [userId]);
    return rows;
}

async function getByHebergementId(hebergementId) {
    const [rows] = await Db.query(`SELECT reservations.id, reservations.date_arrivee, reservations.date_depart, reservations.nombre_personnes, reservations.statut,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom, utilisateurs.email AS user_email
        FROM reservations
        INNER JOIN utilisateurs ON utilisateurs.id = reservations.utilisateur_id
        WHERE reservations.hebergement_id = ?
        ORDER BY reservations.date_arrivee`, [hebergementId]);
    return rows;
}

async function getByStatut(statut) {
    const [rows] = await Db.query(`SELECT reservations.id, reservations.date_arrivee, reservations.date_depart, reservations.nombre_personnes, reservations.prix_total, reservations.statut, reservations.date_reservation,
        utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom,
        hebergements.nom AS hebergement_nom
        FROM reservations
        INNER JOIN utilisateurs ON utilisateurs.id = reservations.utilisateur_id
        INNER JOIN hebergements ON hebergements.id = reservations.hebergement_id
        WHERE reservations.statut = ?
        ORDER BY reservations.date_reservation DESC`, [statut]);
    return rows;
}

async function update(id, reservation) {
    const updated = await Db.query("UPDATE reservations SET hebergement_id = ?, code_promo_id = ?, date_arrivee = ?, date_depart = ?, nombre_personnes = ?, prix_total = ?, statut = ? WHERE id = ?",
        [reservation.hebergement_id, reservation.code_promo_id || null, reservation.date_arrivee, reservation.date_depart, reservation.nombre_personnes, reservation.prix_total, reservation.statut, id]);
    return updated;
}

async function updateStatut(id, statut) {
    const updated = await Db.query("UPDATE reservations SET statut = ? WHERE id = ?", [statut, id]);
    return updated;
}

async function deleteReservation(id) {
    const deleted = await Db.query("DELETE FROM reservations WHERE id = ?", [id]);
    return deleted;
}

export default {
    insert,
    getAll,
    getById,
    getByUserId,
    getByHebergementId,
    getByStatut,
    update,
    updateStatut,
    deleteReservation
}