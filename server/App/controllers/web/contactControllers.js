const contactModel = require("../../models/contactUs.model");

let contactInsert = (req, res) => {
  let { name, email, phone, subject, message, captchaUserInput, captchaAnswer } = req.body;

  // captcha validation
  if (parseInt(captchaUserInput) !== parseInt(captchaAnswer)) {
    return res.status(400).json({ status: 0, message: "Captcha is incorrect" });
  }

  let contact = new contactModel({
    name,
    email,
    phone,
    subject,
    message,
  });

  contact
    .save()
    .then(() => {
      res.send({ status: 1, message: "Contact Saved Successfully" });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "Error While Saving Contact",
        Error: err,
      });
    });
};

module.exports = { contactInsert };
