import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, nom, prix, type_tarif FROM options");
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, nom, prix, type_tarif FROM options WHERE id = ?", [id]);
    return rows[0];
}

async function insert(option) {
    const inserted = await Db.query("INSERT INTO options(nom, prix, type_tarif) VALUES (?,?,?)",
        [option.nom, option.prix, option.type_tarif || 'forfait']);
    return inserted;
}

async function update(id, option) {
    const updated = await Db.query("UPDATE options SET nom = ?, prix = ?, type_tarif = ? WHERE id = ?",
        [option.nom, option.prix, option.type_tarif, id]);
    return updated;
}

async function deleteOption(id) {
    const deleted = await Db.query("DELETE FROM options WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getById,
    insert,
    update,
    deleteOption
}