const nodemailer = require("nodemailer");

// 1. Create transporter (like a mailman)
let transporter = nodemailer.createTransport({
    service: "gmail", // you can use Outlook, Yahoo, etc.
    auth: {
        user: "arunkarthik1102@gmail.com", // replace with your email
        pass: "sryu dsjk nhvj bqtv"     // use app password, not normal Gmail password
    }
});


// 3. Send the email
const registermail = (to, username) => {

    // 2. Define mail options

    let mailOptions = {
        from: "arunkarthik1102@gmail.com",
        to: to,
        subject: "Hello from Node.js",
        text: `Hi ${username}, thanks for registering!`,
    };

    return transporter.sendMail(mailOptions)

}

module.exports = registermail