import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query(`SELECT tickets_support.id, tickets_support.sujet, tickets_support.message, tickets_support.statut, tickets_support.date_creation,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom, utilisateurs.email AS user_email
        FROM tickets_support
        INNER JOIN utilisateurs ON utilisateurs.id = tickets_support.utilisateur_id
        ORDER BY tickets_support.date_creation DESC`);
    return rows;
}

async function getByStatut(statut) {
    const [rows] = await Db.query(`SELECT tickets_support.id, tickets_support.sujet, tickets_support.message, tickets_support.statut, tickets_support.date_creation,
        utilisateurs.id AS user_id, utilisateurs.nom AS user_nom, utilisateurs.prenom AS user_prenom, utilisateurs.email AS user_email
        FROM tickets_support
        INNER JOIN utilisateurs ON utilisateurs.id = tickets_support.utilisateur_id
        WHERE tickets_support.statut = ?
        ORDER BY tickets_support.date_creation DESC`, [statut]);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, sujet, message, statut, date_creation FROM tickets_support WHERE id = ?", [id]);
    return rows[0];
}

async function getByUserId(userId) {
    const [rows] = await Db.query("SELECT id, utilisateur_id, sujet, message, statut, date_creation FROM tickets_support WHERE utilisateur_id = ? ORDER BY date_creation DESC", [userId]);
    return rows;
}

async function insert(ticket) {
    const inserted = await Db.query("INSERT INTO tickets_support(utilisateur_id, sujet, message) VALUES (?,?,?)",
        [ticket.utilisateur_id, ticket.sujet, ticket.message]);
    return inserted;
}

async function updateStatut(id, statut) {
    const updated = await Db.query("UPDATE tickets_support SET statut = ? WHERE id = ?", [statut, id]);
    return updated;
}

async function deleteTicket(id) {
    const deleted = await Db.query("DELETE FROM tickets_support WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getByStatut,
    getById,
    getByUserId,
    insert,
    updateStatut,
    deleteTicket
}