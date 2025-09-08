let express = require('express');
const { contactInsert } = require('../../controllers/web/contactControllers');
let contactRouter = express.Router();

contactRouter.post("/insertContact",contactInsert)

module.exports = contactRouter;