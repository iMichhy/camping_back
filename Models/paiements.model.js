import Db from '../Config/db.js';

async function getAll() {
    const [rows] = await Db.query("SELECT id, reservation_id, montant, methode, statut, reference_transaction, date_paiement FROM paiements ORDER BY date_paiement DESC");
    return rows;
}

async function getById(id) {
    const [rows] = await Db.query("SELECT id, reservation_id, montant, methode, statut, reference_transaction, date_paiement FROM paiements WHERE id = ?", [id]);
    return rows[0];
}

async function getByReservationId(reservationId) {
    const [rows] = await Db.query("SELECT id, reservation_id, montant, methode, statut, reference_transaction, date_paiement FROM paiements WHERE reservation_id = ?", [reservationId]);
    return rows;
}

async function insert(paiement) {
    const inserted = await Db.query("INSERT INTO paiements(reservation_id, montant, methode, statut, reference_transaction) VALUES (?,?,?,?,?)",
        [paiement.reservation_id, paiement.montant, paiement.methode, paiement.statut, paiement.reference_transaction]);
    return inserted;
}

async function updateStatut(id, statut) {
    const updated = await Db.query("UPDATE paiements SET statut = ? WHERE id = ?", [statut, id]);
    return updated;
}

async function update(id, paiement) {
    const updated = await Db.query("UPDATE paiements SET montant = ?, methode = ?, statut = ?, reference_transaction = ? WHERE id = ?",
        [paiement.montant, paiement.methode, paiement.statut, paiement.reference_transaction, id]);
    return updated;
}

async function deletePaiement(id) {
    const deleted = await Db.query("DELETE FROM paiements WHERE id = ?", [id]);
    return deleted;
}

export default {
    getAll,
    getById,
    getByReservationId,
    insert,
    updateStatut,
    update,
    deletePaiement
}