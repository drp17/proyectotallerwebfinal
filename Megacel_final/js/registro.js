

document.getElementById('registroForm').addEventListener('submit', function(event) {
   event.preventDefault(); 

   const nombre = document.getElementById('nombre').value;
   const email = document.getElementById('email').value;
   let isValid = true;

 
   document.getElementById('nombreError').textContent = '';
   document.getElementById('emailError').textContent = '';
   
   if (nombre.length < 3) {
      document.getElementById('nombreError').textContent = 'El nombre debe tener al menos 3 caracteres.';
      isValid = false;
   }
 
   const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
   if (!emailPattern.test(email)) {
      document.getElementById('emailError').textContent = 'Ingrese un correo electrónico válido.';
      isValid = false;
   }
  
   if (isValid) {
      document.getElementById('mensaje').textContent = '¡Registro exitoso! Bienvenido, ' + nombre + '!';
      document.getElementById('registroForm').reset(); // Reiniciar el formulario
   }
});
