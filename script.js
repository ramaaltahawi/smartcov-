
function getAppointments() {
  fetch('http://localhost:3000/appointments')
    .then(response => response.json())
    .then(data => {
      console.log('المواعيد الحالية:', data);
      const list = document.getElementById('appointmentsList');
      list.innerHTML = '';
      data.forEach(app => {
        const li = document.createElement('li');
        li.textContent = `${app.FullName} - ${app.ServiceType} - ${app.AppointmentDate} - ${app.AppointmentTime}`;
        list.appendChild(li);
      });
    })
    .catch(error => console.error('خطأ:', error));
}

// إضافة موعد جديد
function addAppointment() {
  const fullName = document.getElementById('fullName').value;
  const identityNumber = document.getElementById('identityNumber').value;
  const email = document.getElementById('email').value;
  const mobile = document.getElementById('mobile').value;
  const serviceType = document.getElementById('serviceType').value;
  const appointmentDate = document.getElementById('appointmentDate').value;
  const appointmentTime = document.getElementById('appointmentTime').value;
  const notes = document.getElementById('notes').value;

  fetch('http://localhost:3000/appointments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      FullName: fullName,
      IdentityNumber: identityNumber,
      Email: email,
      Mobile: mobile,
      ServiceType: serviceType,
      AppointmentDate: appointmentDate,
      AppointmentTime: appointmentTime,
      Notes: notes
    })
  })
  .then(res => res.text())
  .then(data => {
    alert(data);
    getAppointments(); 
  })
  .catch(error => console.error('خطأ:', error));
}