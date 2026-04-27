const Reservation = require('../models/Reservation');
const User = require('../models/User');

const createReservation = async (req, res) => {
  try {
    const { date, time, service } = req.body;
    const userId = req.user.id; // From auth middleware
    const reservation = await Reservation.create({ userId, date, time, service });
    res.status(201).json({ message: 'Reservation created successfully', reservation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getReservations = async (req, res) => {
  try {
    const userId = req.user.id;
    const reservations = await Reservation.findAll({ where: { userId } });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, time, service, status } = req.body;
    const userId = req.user.id;
    const reservation = await Reservation.findOne({ where: { id, userId } });
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });

    await reservation.update({ date, time, service, status });
    res.json({ message: 'Reservation updated successfully', reservation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const reservation = await Reservation.findOne({ where: { id, userId } });
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });

    await reservation.destroy();
    res.json({ message: 'Reservation deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createReservation, getReservations, updateReservation, deleteReservation };