jest.mock('nodemailer');
const nodemailer = require('nodemailer');
const { sendWelcomeEmail, sendEventRegistrationEmail } = require('../src/services/email');

describe('Email Service', () => {
    let mockTransporter;

    beforeEach(() => {
        jest.clearAllMocks();
        mockTransporter = {
            sendMail: jest.fn().mockResolvedValue({ messageId: 'test-id' })
        };
        nodemailer.createTransport.mockReturnValue(mockTransporter);
    });

    // it('should send welcome email successfully', async () => {
    //     const testEmail = 'test@example.com';
    //     await sendWelcomeEmail(testEmail);

    //     expect(mockTransporter.sendMail).toHaveBeenCalledWith(
    //         expect.objectContaining({
    //             from: process.env.EMAIL_USER,
    //             to: testEmail,
    //             subject: 'Welcome to Virtual Event Manager',
    //             text: expect.any(String),
    //             html: expect.any(String)
    //         })
    //     );
    // });

    it('should handle errors gracefully in sendWelcomeEmail', async () => {
        const testEmail = 'test@example.com';
        mockTransporter.sendMail.mockRejectedValueOnce(new Error('Send failed'));
        await expect(sendWelcomeEmail(testEmail)).resolves.not.toThrow();
    });

    // it('should send event registration email successfully', async () => {
    //     const testEmail = 'test@example.com';
    //     const testEventTitle = 'Test Event';
    //     await sendEventRegistrationEmail(testEmail, testEventTitle);

    //     expect(mockTransporter.sendMail).toHaveBeenCalledWith(
    //         expect.objectContaining({
    //             from: process.env.EMAIL_USER,
    //             to: testEmail,
    //             subject: `Registration Confirmed: ${testEventTitle}`,
    //             text: expect.any(String),
    //             html: expect.any(String)
    //         })
    //     );
    // });

    it('should handle errors gracefully in sendEventRegistrationEmail', async () => {
        const testEmail = 'test@example.com';
        const testEventTitle = 'Test Event';
        mockTransporter.sendMail.mockRejectedValueOnce(new Error('Send failed'));
        await expect(sendEventRegistrationEmail(testEmail, testEventTitle)).resolves.not.toThrow();
    });
});

// We recommend installing an extension to run jest tests.
// });
// describe('Email Service', () => {
//   let mockTransporter;
  
// //   beforeEach(() => {
// //     // Clear all mock calls between tests
// //     jest.clearAllMocks();
// //     mockTransporter = nodemailer.mockTransporter;
// //   });

// //   beforeEach(() => {
// //     // Clear mocks before each test
// //     jest.clearAllMocks();

// //     // Setup mock transporter
// //     mockTransporter = {
// //       sendMail: jest.fn().mockResolvedValue({ messageId: 'test-id' })
// //     };

// //     require('nodemailer').createTransport.mockReturnValue(mockTransporter);
// //   });

// //   describe('sendWelcomeEmail', () => {
// //     it('should send welcome email successfully', async () => {
// //       const testEmail = 'test@example.com';
// //       await sendWelcomeEmail(testEmail);

// //       expect(mockTransporter.sendMail).toHaveBeenCalledWith(
// //         expect.objectContaining({
// //           to: testEmail,
// //           subject: 'Welcome to Virtual Event Manager'
// //         })
// //       );
// //     });

// //     it('should handle errors gracefully', async () => {
// //       const testEmail = 'test@example.com';
// //       mockTransporter.sendMail.mockRejectedValueOnce(new Error('Send failed'));

// //       // Should not throw error
// //       await expect(sendWelcomeEmail(testEmail)).resolves.not.toThrow();
// //     });
// //   });

// //   describe('sendEventRegistrationEmail', () => {
// //     it('should send event registration email successfully', async () => {
// //       const testEmail = 'test@example.com';
// //       const testEventTitle = 'Test Event';
// //       await sendEventRegistrationEmail(testEmail, testEventTitle);

// //       expect(mockTransporter.sendMail).toHaveBeenCalledWith(
// //         expect.objectContaining({
// //           to: testEmail,
// //           subject: `Registration Confirmed: ${testEventTitle}`
// //         })
// //       );
// //     });

// //     it('should handle errors gracefully', async () => {
// //       const testEmail = 'test@example.com';
// //       const testEventTitle = 'Test Event';
// //       mockTransporter.sendMail.mockRejectedValueOnce(new Error('Send failed'));

// //       // Should not throw error
// //       await expect(sendEventRegistrationEmail(testEmail, testEventTitle)).resolves.not.toThrow();
// //     });
// //   });
// });
