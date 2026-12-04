import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, nom_article, categorie, quantite_actuelle, seuil_alerte FROM stocks");
    return rows;
}

// articles inférieur ou égal au seuil d'alerte
async function getAlertes() {
    const [rows] = await Db.query("SELECT id, nom_article, categorie, quantite_actuelle, seuil_alerte FROM stocks WHERE quantite_actuelle <= seuil_alerte");
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, nom_article, categorie, quantite_actuelle, seuil_alerte FROM stocks WHERE id = ?", [id]);
    return rows[0];
}

async function insert(stock) {
    const inserted = await Db.query("INSERT INTO stocks(nom_article, categorie, quantite_actuelle, seuil_alerte) VALUES (?,?,?,?)",
        [stock.nom_article, stock.categorie, stock.quantite_actuelle ?? 0, stock.seuil_alerte ?? 5]);
    return inserted;
}

async function update(id, stock) {
    const updated = await Db.query("UPDATE stocks SET nom_article = ?, categorie = ?, quantite_actuelle = ?, seuil_alerte = ? WHERE id = ?",
        [stock.nom_article, stock.categorie, stock.quantite_actuelle, stock.seuil_alerte, id]);
    return updated;
}

// peut pas passer sous 0 (si retrait de stocks)
async function updateQuantite(id, delta) {
    const updated = await Db.query("UPDATE stocks SET quantite_actuelle = GREATEST(quantite_actuelle + ?, 0) WHERE id = ?", [delta, id]);
    return updated;
}

async function deleteStock(id) {
    const deleted = await Db.query("DELETE FROM stocks WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getAlertes,
    getById,
    insert,
    update,
    updateQuantite,
    deleteStock
}