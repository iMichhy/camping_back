import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, nom, prenom, email, telephone, role, double_auth_active, date_inscription FROM utilisateurs");
    return rows;
}

async function getByRole(role) {
    const [rows] = await Db.query("SELECT id, nom, prenom, email, telephone, role, double_auth_active, date_inscription FROM utilisateurs WHERE role = ?", [role]);
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, nom, prenom, email, telephone, role, double_auth_active, date_inscription FROM utilisateurs WHERE id = ?", [id]);
    return rows[0];
}

async function getByEmail(email) {
    const [rows] = await Db.query("SELECT id, nom, prenom, email, mot_de_passe, telephone, role, double_auth_active FROM utilisateurs WHERE email = ?", [email]);
    return rows[0];
}

// register publique role -> client
async function insert(user) {
    const inserted = await Db.query("INSERT INTO utilisateurs(nom, prenom, email, mot_de_passe, telephone, role) VALUES (?,?,?,?,?,'client')",
        [user.nom, user.prenom, user.email, user.mot_de_passe, user.telephone]);
    return inserted;
}

async function update(id, user) {
    const updated = await Db.query("UPDATE utilisateurs SET nom = ?, prenom = ?, email = ?, telephone = ? WHERE id = ?",
        [user.nom, user.prenom, user.email, user.telephone, id]);
    return updated;
}

// pannel admin
async function updateRole(id, role) {
    const updated = await Db.query("UPDATE utilisateurs SET role = ? WHERE id = ?", [role, id]);
    return updated;
}

async function updatePassword(id, motDePasseHash) {
    const updated = await Db.query("UPDATE utilisateurs SET mot_de_passe = ? WHERE id = ?", [motDePasseHash, id]);
    return updated;
}

async function updateDoubleAuth(id, active) {
    const updated = await Db.query("UPDATE utilisateurs SET double_auth_active = ? WHERE id = ?", [active, id]);
    return updated;
}

async function deleteUser(id) {
    const deleted = await Db.query("DELETE FROM utilisateurs WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getByRole,
    getById,
    getByEmail,
    insert,
    update,
    updateRole,
    updatePassword,
    updateDoubleAuth,
    deleteUser
}