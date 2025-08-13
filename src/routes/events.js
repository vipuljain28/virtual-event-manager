const express = require('express');
const router = express.Router();
const { authMiddleware, isOrganizer } = require('../middleware/auth');
const { sendEventRegistrationEmail } = require('../services/email');

// In-memory event storage
const events = [];

// Get all events
router.get('/', authMiddleware, (req, res) => {
  res.json(events);
});

// Get event by ID
router.get('/:id', authMiddleware, (req, res) => {
  const event = events.find(e => e.id === parseInt(req.params.id));
  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }
  res.json(event);
});

// Create event (organizers only)
router.post('/', [authMiddleware, isOrganizer], (req, res) => {
  const { title, date, time, description } = req.body;
  
  const event = {
    id: events.length + 1,
    title,
    date,
    time,
    description,
    organizerId: req.user.id,
    participants: []
  };

  events.push(event);
  res.status(201).json(event);
});

// Update event (organizers only)
router.put('/:id', [authMiddleware, isOrganizer], (req, res) => {
  const eventIndex = events.findIndex(e => e.id === parseInt(req.params.id));
  if (eventIndex === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const event = events[eventIndex];
  if (event.organizerId !== req.user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { title, date, time, description } = req.body;
  events[eventIndex] = {
    ...event,
    title: title || event.title,
    date: date || event.date,
    time: time || event.time,
    description: description || event.description
  };

  res.json(events[eventIndex]);
});

// Delete event (organizers only)
router.delete('/:id', [authMiddleware, isOrganizer], (req, res) => {
  const eventIndex = events.findIndex(e => e.id === parseInt(req.params.id));
  if (eventIndex === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const event = events[eventIndex];
  if (event.organizerId !== req.user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  events.splice(eventIndex, 1);
  res.status(204).send();
});

// Register for event
router.post('/:id/register', authMiddleware, async (req, res) => {
  const event = events.find(e => e.id === parseInt(req.params.id));
  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }

  if (event.participants.includes(req.user.id)) {
    return res.status(400).json({ message: 'Already registered for this event' });
  }

  event.participants.push(req.user.id);
  
  // Send confirmation email
  await sendEventRegistrationEmail(req.user.email, event.title);
  
  res.json({ message: 'Successfully registered for event' });
});

module.exports = router;
