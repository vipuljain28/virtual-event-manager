const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendWelcomeEmail = async (email) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Virtual Event Manager',
      text: 'Welcome to Virtual Event Manager! We are excited to have you on board.',
      html: '<b>Welcome to Virtual Event Manager!</b><p>We are excited to have you on board.</p>'
    });
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
};

const sendEventRegistrationEmail = async (email, eventTitle) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Registration Confirmed: ${eventTitle}`,
      text: `You have successfully registered for ${eventTitle}`,
      html: `<b>Registration Confirmed!</b><p>You have successfully registered for ${eventTitle}</p>`
    });
  } catch (error) {
    console.error('Error sending registration email:', error);
  }
};

module.exports = {
  sendWelcomeEmail,
  sendEventRegistrationEmail
};
