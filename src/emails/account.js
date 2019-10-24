const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRIP_API_KEY);

const sendWelcomeEmail = (email, name, secretToken) => {
  sgMail.send({
    to: email,
    from: "satyaki.r@cumulations.com",
    subject: "Thanks for joining in",
    text: ` Welcome to the app, ${name}. \n Your Token for Email Verification is ${secretToken} \n Let me know how you get along with the app.`,
  });
};

const passwordResetEmail = (email, name, resetPasswordToken, host) => {
  sgMail.send({
    to: email,
    from: "satyaki.r@cumulations.com",
    subject: "Password Reset Link",
    text: ` Your Password Reset Link:  ${host}/reset/${resetPasswordToken} `,
  });
};

const sendGoodbyeEmail = (email, name) => {
  sgMail.send({
    to: email,
    from: "satyaki.r@cumulations.com",
    subject: "Goodbye",
    text: `Thanks ${name}. Please tell us why are you cancelling you Subscription`,
  });
};

module.exports = {
  sendWelcomeEmail,
  sendGoodbyeEmail,
  passwordResetEmail
};
