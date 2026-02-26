const mongoose = require("mongoose")

const adminschema = new mongoose.Schema({
    username: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    }
  });

const admin = mongoose.model('Admin', adminschema);  //(collectionName,schema name,)

module.exports = admin;
