const nodemailer = require('nodemailer');


const gmailTransporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: 'likhithmannepalli10@gmail.com', //gmail id
        pass: 'ujth defp hlbq resk'  // app password
    }
});


const mailOptions = {
    from: 'likhithmannepalli10@gmail.com',
    to: 'oppof1soldwhite@gmail.com',
    subject: 'MSWD PROJECT TEST MAIL',
    html: '<font color=red>Hello Likhith</font>'
};


gmailTransporter.sendMail(mailOptions, function(error, info) {
    if (error) {
        console.error('Error sending email through Gmail:', error.message);
    } else {
        console.log('Email Sent Successfully');
    }
});