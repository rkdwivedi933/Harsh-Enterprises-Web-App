const checkOutModel = require("../../models/checkOut.model");

let checkOutInsert = (req, res) => {
  let { name, email, phone, address, pincode } = req.body;

  let newCheckOut = new checkOutModel({
    name,
    email,
    phone,
    address,
    pincode,
  });

  newCheckOut
    .save()
    .then(() => {
      res.send({ status: 1, message: "Checkout Saved Successfully" });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "Error While Saving Checkout",
        error: err,
      });
    });
};

module.exports = { checkOutInsert }; 
