

function reserveAppointment() {

  const barber = document.getElementById('barber').value;
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  if (barber && service && date && time) {
    alert(`¡Cita reservada con éxito!\n\nBarbero: ${barber}\nServicio: ${service}\nFecha: ${date}\nHora: ${time}`);
  } else {
    alert('Por favor, completa todos los campos.');
  }
}



