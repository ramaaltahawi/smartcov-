const sql = require('mssql');

const config = {
  user: 'sa',
  password: 'Ramaaltahawi123',
  server: 'localhost',
  port: 1433,
  database: 'SmartcovDB',
  options: { encrypt: false, trustServerCertificate: true }
};

(async () => {
  try {
    await sql.connect(config);
    console.log('✅ اتصلت بنجاح عبر localhost:1433!');
    await sql.close();
  } catch (err) {
    console.error('❌ فشل الاتصال (localhost:1433):', err);
  }
})();