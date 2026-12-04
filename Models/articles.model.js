import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, titre, contenu, image_url, categorie, date_publication FROM articles ORDER BY date_publication DESC");
    return rows;
}

async function getByCategorie(categorie) {
    const [rows] = await Db.query("SELECT id, titre, contenu, image_url, categorie, date_publication FROM articles WHERE categorie = ? ORDER BY date_publication DESC", [categorie]);
    return rows;
}

async function getLatest(limit = 3) {
    const [rows] = await Db.query("SELECT id, titre, contenu, image_url, categorie, date_publication FROM articles ORDER BY date_publication DESC LIMIT ?", [limit]);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, titre, contenu, image_url, categorie, date_publication FROM articles WHERE id = ?", [id]);
    return rows[0];
}

async function insert(article) {
    const inserted = await Db.query("INSERT INTO articles(titre, contenu, image_url, categorie) VALUES (?,?,?,?)",
        [article.titre, article.contenu, article.image_url, article.categorie]);
    return inserted;
}

async function update(id, article) {
    const updated = await Db.query("UPDATE articles SET titre = ?, contenu = ?, image_url = ?, categorie = ? WHERE id = ?",
        [article.titre, article.contenu, article.image_url, article.categorie, id]);
    return updated;
}

async function deleteArticle(id) {
    const deleted = await Db.query("DELETE FROM articles WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getByCategorie,
    getLatest,
    getById,
    insert,
    update,
    deleteArticle
}