import Db from '../Config/db.js';

async function getByReservationId(reservationId) {
    const [rows] = await Db.query(`SELECT reservation_options.reservation_id, reservation_options.option_id, reservation_options.quantite, options.nom, options.prix, options.type_tarif
        FROM reservation_options
        INNER JOIN options ON options.id = reservation_options.option_id
        WHERE reservation_options.reservation_id = ?`, [reservationId]);
    return rows;
}

async function insert(reservationOption) {
    const inserted = await Db.query("INSERT INTO reservation_options(reservation_id, option_id, quantite) VALUES (?,?,?)",
        [reservationOption.reservation_id, reservationOption.option_id, reservationOption.quantite || 1]);
    return inserted;
}

async function updateQuantite(reservationId, optionId, quantite) {
    const updated = await Db.query("UPDATE reservation_options SET quantite = ? WHERE reservation_id = ? AND option_id = ?",
        [quantite, reservationId, optionId]);
    return updated;
}

async function deleteReservationOption(reservationId, optionId) {
    const deleted = await Db.query("DELETE FROM reservation_options WHERE reservation_id = ? AND option_id = ?", [reservationId, optionId]);
    return deleted;
}

async function deleteByReservationId(reservationId) {
    const deleted = await Db.query("DELETE FROM reservation_options WHERE reservation_id = ?", [reservationId]);
    return deleted;
}

export default {
    getByReservationId,
    insert,
    updateQuantite,
    deleteReservationOption,
    deleteByReservationId
}