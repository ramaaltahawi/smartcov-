// db.js
const sql = require('mssql');

const sqlConfig = {
  user: 'sa',
  password: 'Ramaaltahawi123',
  server: 'localhost', // أو 'DESKTOP-7RORSTD' لو تستخدم اسم الانستانس
  database: 'SmartcovDB',
  options: {
    encrypt: false,
    trustServerCertificate: true
  },
  // لو تستخدم SQL Express instance مثل DESKTOP-7RORSTD\SQLEXPRESS
  // ضع server: 'localhost' و اضف instanceName: 'SQLEXPRESS' بدلاً من port
  // أو استخدم server: 'DESKTOP-7RORSTD\\SQLEXPRESS'
};

async function getPool() {
  if (!global.dbPool) {
    global.dbPool = await sql.connect(sqlConfig);
  }
  return global.dbPool;
}

module.exports = { sql, getPool };