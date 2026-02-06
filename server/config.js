
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-this';
const JWT_EXPIRATION_HOURS = process.env.JWT_EXPIRATION_HOURS || '24';
const ALLOWED_DOMAINS = (process.env.ALLOWED_EMAIL_DOMAINS || 'mundialmaster.com,gmail.com').split(',');

module.exports = {
  PORT,
  JWT_SECRET,
  JWT_EXPIRATION_HOURS,
  ALLOWED_DOMAINS
};
