let mockTransporter = {
  sendMail: jest.fn().mockResolvedValue({ messageId: 'test-id' })
};

module.exports = {
  createTransport: jest.fn().mockReturnValue(mockTransporter),
  mockTransporter // expose for testing
};
