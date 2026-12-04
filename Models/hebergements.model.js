import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, nom, type, description, capacite_max, prix_nuit_base, statut FROM hebergements");
    return rows;
}

async function getDisponibles() {
    const [rows] = await Db.query("SELECT id, nom, type, description, capacite_max, prix_nuit_base, statut FROM hebergements WHERE statut = 'disponible'");
    return rows;
}

async function getByType(type) {
    const [rows] = await Db.query("SELECT id, nom, type, description, capacite_max, prix_nuit_base, statut FROM hebergements WHERE type = ? AND statut = 'disponible'", [type]);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, nom, type, description, capacite_max, prix_nuit_base, statut FROM hebergements WHERE id = ?", [id]);
    return rows[0];
}

async function getDisponiblesEntre(dateArrivee, dateDepart, nombrePersonnes = 1) {
    const [rows] = await Db.query(
        `SELECT h.id, h.nom, h.type, h.description, h.capacite_max, h.prix_nuit_base, h.statut
         FROM hebergements h
         WHERE h.statut = 'disponible'
         AND h.capacite_max >= ?
         AND h.id NOT IN (
            SELECT r.hebergement_id FROM reservations r
            WHERE r.statut != 'annulee'
            AND r.date_arrivee < ? AND r.date_depart > ?
         )`,
        [nombrePersonnes, dateDepart, dateArrivee]);
    return rows;
}

async function insert(hebergement) {
    const inserted = await Db.query("INSERT INTO hebergements(nom, type, description, capacite_max, prix_nuit_base, statut) VALUES (?,?,?,?,?,?)",
        [hebergement.nom, hebergement.type, hebergement.description, hebergement.capacite_max, hebergement.prix_nuit_base, hebergement.statut || 'disponible']);
    return inserted;
}

async function update(id, hebergement) {
    const updated = await Db.query("UPDATE hebergements SET nom = ?, type = ?, description = ?, capacite_max = ?, prix_nuit_base = ?, statut = ? WHERE id = ?",
        [hebergement.nom, hebergement.type, hebergement.description, hebergement.capacite_max, hebergement.prix_nuit_base, hebergement.statut, id]);
    return updated;
}

async function deleteHebergement(id) {
    const deleted = await Db.query("DELETE FROM hebergements WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getDisponibles,
    getByType,
    getById,
    getDisponiblesEntre,
    insert,
    update,
    deleteHebergement
}