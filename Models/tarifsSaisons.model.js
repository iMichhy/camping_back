import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, hebergement_id, nom_saison, date_debut, date_fin, prix_nuit FROM tarifs_saisons");
    return rows;
}

async function getByHebergementId(hebergementId) {
    const [rows] = await Db.query("SELECT id, hebergement_id, nom_saison, date_debut, date_fin, prix_nuit FROM tarifs_saisons WHERE hebergement_id = ? ORDER BY date_debut", [hebergementId]);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, hebergement_id, nom_saison, date_debut, date_fin, prix_nuit FROM tarifs_saisons WHERE id = ?", [id]);
    return rows[0];
}

// tarif saisonnier sur X date
async function getByHebergementIdAndDate(hebergementId, date) {
    const [rows] = await Db.query("SELECT id, hebergement_id, nom_saison, date_debut, date_fin, prix_nuit FROM tarifs_saisons WHERE hebergement_id = ? AND ? BETWEEN date_debut AND date_fin LIMIT 1", [hebergementId, date]);
    return rows[0];
}

async function insert(tarif) {
    const inserted = await Db.query("INSERT INTO tarifs_saisons(hebergement_id, nom_saison, date_debut, date_fin, prix_nuit) VALUES (?,?,?,?,?)",
        [tarif.hebergement_id, tarif.nom_saison, tarif.date_debut, tarif.date_fin, tarif.prix_nuit]);
    return inserted;
}

async function update(id, tarif) {
    const updated = await Db.query("UPDATE tarifs_saisons SET hebergement_id = ?, nom_saison = ?, date_debut = ?, date_fin = ?, prix_nuit = ? WHERE id = ?",
        [tarif.hebergement_id, tarif.nom_saison, tarif.date_debut, tarif.date_fin, tarif.prix_nuit, id]);
    return updated;
}

async function deleteTarif(id) {
    const deleted = await Db.query("DELETE FROM tarifs_saisons WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getByHebergementId,
    getById,
    getByHebergementIdAndDate,
    insert,
    update,
    deleteTarif
}