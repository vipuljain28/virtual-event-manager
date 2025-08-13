const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const eventRoutes = require('../src/routes/events');

const app = express();
app.use(express.json());
app.use('/api/events', eventRoutes);

describe('Event Routes', () => {
  let organizerToken;
  let attendeeToken;
  let testEvent;

  beforeEach(() => {
    // Create test tokens
    organizerToken = jwt.sign(
      { id: 1, email: 'organizer@example.com', role: 'organizer' },
      process.env.JWT_SECRET
    );

    attendeeToken = jwt.sign(
      { id: 2, email: 'attendee@example.com', role: 'attendee' },
      process.env.JWT_SECRET
    );

    testEvent = {
      title: 'Test Event',
      date: '2025-12-31',
      time: '15:00',
      description: 'A test event'
    };
  });

  describe('POST /api/events', () => {
    it('should allow organizer to create event', async () => {
      const response = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send(testEvent);

      expect(response.statusCode).toBe(201);
      expect(response.body).toMatchObject(testEvent);
    });

    it('should not allow attendee to create event', async () => {
      const response = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${attendeeToken}`)
        .send(testEvent);

      expect(response.statusCode).toBe(403);
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .post('/api/events')
        .send(testEvent);

      expect(response.statusCode).toBe(401);
    });
  });

  describe('GET /api/events', () => {
    beforeEach(async () => {
      // Create a test event
      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send(testEvent);
    });

    it('should list all events for authenticated users', async () => {
      const response = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.body)).toBeTruthy();
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .get('/api/events');

      expect(response.statusCode).toBe(401);
    });
  });

  describe('PUT /api/events/:id', () => {
    let eventId;

    beforeEach(async () => {
      // Create a test event
      const createResponse = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send(testEvent);

      eventId = createResponse.body.id;
    });

    it('should allow organizer to update their event', async () => {
      const updates = { title: 'Updated Test Event' };
      const response = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${organizerToken}`)
        .send(updates);

      expect(response.statusCode).toBe(200);
      expect(response.body.title).toBe(updates.title);
    });

    it('should not allow attendee to update event', async () => {
      const updates = { title: 'Updated Test Event' };
      const response = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${attendeeToken}`)
        .send(updates);

      expect(response.statusCode).toBe(403);
    });
  });

  describe('DELETE /api/events/:id', () => {
    let eventId;

    beforeEach(async () => {
      // Create a test event
      const createResponse = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send(testEvent);

      eventId = createResponse.body.id;
    });

    it('should allow organizer to delete their event', async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${organizerToken}`);

      expect(response.statusCode).toBe(204);
    });

    it('should not allow attendee to delete event', async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(response.statusCode).toBe(403);
    });
  });

  describe('POST /api/events/:id/register', () => {
    let eventId;

    beforeEach(async () => {
      // Create a test event
      const createResponse = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send(testEvent);

      eventId = createResponse.body.id;
    });

    it('should allow attendee to register for event', async () => {
      const response = await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('message', 'Successfully registered for event');
    });

    it('should prevent duplicate registration', async () => {
      // First registration
      await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      // Second registration attempt
      const response = await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(response.statusCode).toBe(400);
      expect(response.body).toHaveProperty('message', 'Already registered for this event');
    });
  });
});
