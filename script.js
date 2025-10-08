function submitForm() {
    const data = {
        assessed_by: document.getElementById("assessed_by").value,
        assessment_date: document.getElementById("assessment_date").value,
        hf_id: document.getElementById("hf_id").value,
        care_mr_no: document.getElementById("care_mr_no").value,
        visit_type: document.getElementById("visit_type").value,
        patient_name: document.getElementById("patient_name").value,
        gender: document.getElementById("gender").value,
        dob: document.getElementById("dob").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        education: document.getElementById("education").value,
        income: document.getElementById("income").value,
        occupation: document.getElementById("occupation").value,
        caregiver: document.getElementById("caregiver").value,
        caregiver_phone: document.getElementById("caregiver_phone").value,
        insurance: document.getElementById("insurance").value,
        visit_date: document.getElementById("visit_date").value,
        discharge_date: document.getElementById("discharge_date").value,
        treating_cardiologist: document.getElementById("treating_cardiologist").value,
        referring_doctor: document.getElementById("referring_doctor").value,
        referred_from: document.getElementById("referred_from").value
    };

    fetch("http://localhost:3000/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(res => res.text())
        .then(msg => alert(msg))
        .catch(err => console.error(err));
}