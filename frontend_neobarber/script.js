

function reserveAppointment() {
  // Get values from the form fields
  const barber = document.getElementById('barber').value;
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  // Check if all fields are filled
  if (barber && service && date && time) {
    // Show confirmation message
    alert(`¡Cita reservada con éxito!\n\nBarbero: ${barber}\nServicio: ${service}\nFecha: ${date}\nHora: ${time}`);
  } else {
    // If any field is missing, show error message
    alert('Por favor, completa todos los campos.');
  }
}


