import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, code, reduction_pourcentage, date_fin_validite, actif FROM codes_promo");
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, code, reduction_pourcentage, date_fin_validite, actif FROM codes_promo WHERE id = ?", [id]);
    return rows[0];
}

// envoie le code s'il est actif ou pas expiré 
async function getValidByCode(code) {
    const [rows] = await Db.query("SELECT id, code, reduction_pourcentage, date_fin_validite, actif FROM codes_promo WHERE code = ? AND actif = 1 AND date_fin_validite >= CURDATE()", [code]);
    return rows[0];
}

async function insert(codePromo) {
    const inserted = await Db.query("INSERT INTO codes_promo(code, reduction_pourcentage, date_fin_validite, actif) VALUES (?,?,?,?)",
        [codePromo.code, codePromo.reduction_pourcentage, codePromo.date_fin_validite, codePromo.actif ?? true]);
    return inserted;
}

async function update(id, codePromo) {
    const updated = await Db.query("UPDATE codes_promo SET code = ?, reduction_pourcentage = ?, date_fin_validite = ?, actif = ? WHERE id = ?",
        [codePromo.code, codePromo.reduction_pourcentage, codePromo.date_fin_validite, codePromo.actif, id]);
    return updated;
}

async function deleteCodePromo(id) {
    const deleted = await Db.query("DELETE FROM codes_promo WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getById,
    getValidByCode,
    insert,
    update,
    deleteCodePromo
}