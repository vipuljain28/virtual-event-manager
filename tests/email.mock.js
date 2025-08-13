// Mock for src/services/email.js
jest.mock('../src/services/email', () => {
  const mockSendMail = jest.fn().mockResolvedValue({ messageId: 'test-id' });
  
  return {
    sendWelcomeEmail: jest.fn().mockImplementation(async (email) => {
      return mockSendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Welcome to Virtual Event Manager',
        text: 'Welcome to Virtual Event Manager! We are excited to have you on board.',
        html: '<b>Welcome to Virtual Event Manager!</b><p>We are excited to have you on board.</p>'
      });
    }),
    sendEventRegistrationEmail: jest.fn().mockImplementation(async (email, eventTitle) => {
      return mockSendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: `Registration Confirmed: ${eventTitle}`,
        text: `You have successfully registered for ${eventTitle}`,
        html: `<b>Registration Confirmed!</b><p>You have successfully registered for ${eventTitle}</p>`
      });
    })
  };
});
