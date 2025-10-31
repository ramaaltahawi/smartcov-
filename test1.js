const sql = require('mssql');

const config = {
  user: 'sa',
  password: 'Ramaaltahawi123',
  server: 'localhost',        // أو 'DESKTOP-7RORSTD'
  database: 'SmartcovDB',
  options: {
    instanceName: 'SQLEXPRESS',
    encrypt: false,
    trustServerCertificate: true
  }
  // ملاحظة: لا تضع port هنا عند استخدام instanceName
};

(async () => {
  try {
    await sql.connect(config);
    console.log('✅ اتصلت بنجاح (instanceName)!');
    await sql.close();
  } catch (err) {
    console.error('❌ فشل الاتصال (instanceName):', err);
  }
})();