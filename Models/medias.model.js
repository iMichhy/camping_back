import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, hebergement_id, titre, url_fichier, type_media, categorie FROM medias");
    return rows;
}

async function getByHebergementId(hebergementId) {
    const [rows] = await Db.query("SELECT id, hebergement_id, titre, url_fichier, type_media, categorie FROM medias WHERE hebergement_id = ?", [hebergementId]);
    return rows;
}

async function getByCategorie(categorie) {
    const [rows] = await Db.query("SELECT id, hebergement_id, titre, url_fichier, type_media, categorie FROM medias WHERE categorie = ?", [categorie]);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, hebergement_id, titre, url_fichier, type_media, categorie FROM medias WHERE id = ?", [id]);
    return rows[0];
}

async function insert(media) {
    const inserted = await Db.query("INSERT INTO medias(hebergement_id, titre, url_fichier, type_media, categorie) VALUES (?,?,?,?,?)",
        [media.hebergement_id || null, media.titre, media.url_fichier, media.type_media, media.categorie]);
    return inserted;
}

async function update(id, media) {
    const updated = await Db.query("UPDATE medias SET hebergement_id = ?, titre = ?, url_fichier = ?, type_media = ?, categorie = ? WHERE id = ?",
        [media.hebergement_id || null, media.titre, media.url_fichier, media.type_media, media.categorie, id]);
    return updated;
}

async function deleteMedia(id) {
    const deleted = await Db.query("DELETE FROM medias WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getByHebergementId,
    getByCategorie,
    getById,
    insert,
    update,
    deleteMedia
}