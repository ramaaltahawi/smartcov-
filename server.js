require('dotenv').config();
const express = require("express");
const cors = require("cors");
const sql = require("mssql");

const app = express();
app.use(cors());
app.use(express.json());

//  إعدادات قاعدة البيانات SQL Server
const sqlConfig = {
    user: "sa",
    password: "Ramaaltahawi123",
    server: "localhost",
    database: "SmartcovDB",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

//  API الحجز (Appointments)
app.post("/appointments", async (req, res) => {
    try {
        const pool = await sql.connect(sqlConfig);
        const query = `
            INSERT INTO Appointments
            (FullName, IdentityNumber, Email, Mobile, ServiceType, AppointmentDate, AppointmentTime, Notes)
            VALUES (@FullName, @IdentityNumber, @Email, @Mobile, @ServiceType, @AppointmentDate, @AppointmentTime, @Notes)
       ` ;
        await pool.request()
            .input("FullName", sql.NVarChar(200), req.body.FullName)
            .input("IdentityNumber", sql.VarChar(50), req.body.IdentityNumber)
            .input("Email", sql.VarChar(100), req.body.Email)
            .input("Mobile", sql.VarChar(50), req.body.Mobile)
            .input("ServiceType", sql.NVarChar(200), req.body.ServiceType)
            .input("AppointmentDate", sql.Date, req.body.AppointmentDate)
            .input("AppointmentTime", sql.VarChar(20), req.body.AppointmentTime)
            .input("Notes", sql.NVarChar(500), req.body.Notes)
            .query(query);

        res.send(" تم الحجز بنجاح");
    } catch (err) {
        console.error(err);
        res.status(500).send(" خطأ أثناء الحجز");
    }
});

//  تشغيل السيرفر
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});