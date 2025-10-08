const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "India@123", // change to your MySQL password
    database: "chf_care"
});

db.connect(err => {
    if (err) throw err;
    console.log("✅ MySQL Connected...");
});

// --- Insert Patient Assessment ---
app.post("/submit-patient", (req, res) => {
    const data = req.body;

    const query = `
    INSERT INTO chf_patient_assessments (
      assessed_by, assessment_date, hf_id, care_mr_no, visit_type, patient_name, gender, dob,
      phone, address, education, income, occupation, caregiver, caregiver_phone, insurance,
      visit_date, discharge_date, treating_cardiologist, referring_doctor, referred_from
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `;

    const values = [
        data.assessed_by, data.assessment_date, data.hf_id, data.care_mr_no, data.visit_type,
        data.patient_name, data.gender, data.dob, data.phone, data.address, data.education,
        data.income, data.occupation, data.caregiver, data.caregiver_phone, data.insurance,
        data.visit_date, data.discharge_date, data.treating_cardiologist,
        data.referring_doctor, data.referred_from
    ];

    db.query(query, values, (err, result) => {
        if (err) throw err;
        res.json({ message: "Patient Assessment Saved", id: result.insertId });
    });
});

// --- Insert Initial Clinical Assessment ---
app.post("/submit-initial-assessment", (req, res) => {
    const data = req.body;

    const query = `
    INSERT INTO initial_clinical_assessment (
      patient_assessment_id, previous_diagnosis, cabg, ptca, stroke, major_bleed, thrombolysis,
      past_mi, mi_years_ago, mi_location, others_medical_history, hf_hospitalization,
      hospitalization_dates, hospitalization_reasons, vt_vf_documented, syncope_complaints,
      vt_vf_frequency, documented_pvcs, pvc_count, documented_nsvt, nsvt_frequency,
      height_cm, bmi, heart_rate_bpm, heart_rate_variability, respiratory_rate, o2_saturation,
      bp_sitting, bp_standing, mental_status, dyspnea_rest, dyspnea_exertion, fatigue, orthopnea,
      appetite_loss, exercise_tolerance, weight_gain, weight_loss, syncope, pnd, muscle_cramps,
      wheeze, giddiness, other_symptoms, peripheral_edema, rales, hepatomegaly, ascites, jvp,
      other_volume_signs, weight_kg, unable_to_weigh, unable_reason, notes
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `;

    db.query(query, Object.values(data), (err, result) => {
        if (err) throw err;
        res.json({ message: "Initial Clinical Assessment Saved", id: result.insertId });
    });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));