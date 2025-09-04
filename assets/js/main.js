//Esperar a que el DOM este completamente cargado

document.addEventListener('DOMContentLoaded', ()=> {

    const btnEnviar = document.getElementById("btnEnviar");

    btnEnviar.addEventListener("click", (e)=> {
        e.preventDefault();

        //Validar todos los campos
        const esValido = validarFormulario();

        if(esValido){
            //Si todo es valido, mostrar exito
            mostrarExito();
            console.log("Datos guardados con exito");
        }
    });

    //Funcion para validar todo el formulario
    const validarFormulario = () => {
        //limpiar mensajes de error previos
        limpiarErrores();

        let esValido = true;

        //validar nombre
        if(!validarNombre()) esValido = false;

        //validar apellido
        if(!validarApellido()) esValido = false;

        //validar email
        if(!validarEmail()) esValido = false;

        return esValido;
    }

    //Funcion para limpiar todos los mensajes de error
    const limpiarErrores = () => {

        const errores = document.querySelectorAll('[id^="lblError"]');
        errores.forEach(error => {
            error.innerHTML = "&nbsp;";
            error.style.color = "";
            error.style.fontWeight = "";
        });
    }


    //Validacion del nombre
    const validarNombre = () => {
        const nombre = document.getElementById("txtNombre").value.trim();
        const lblErrorNombre = document.getElementById("lblErrorNombre");

        if(nombre === ""){
            mostrarError(lblErrorNombre,"Nombre es obligatorio");
            return false;
        }

        if (nombre.length < 2) {
            mostrarError(lblErrorNombre, "Nombre debe tener al menos 2 caracteres");
            return false;
        }

        return true;
    };

    // Validación del apellido
    const validarApellido = () => {
        const apellido = document.getElementById("txtApellido").value.trim();
        const lblErrorApellido = document.getElementById("lblErrorApellido");
        
        if (apellido === "") {
            mostrarError(lblErrorApellido, "Apellido es obligatorio");
            return false;
        }
        
        if (apellido.length < 2) {
            mostrarError(lblErrorApellido, "Apellido debe tener al menos 2 caracteres");
            return false;
        }
        
        return true;
    };

    // Validación del email (sin regex)
    const validarEmail = () => {
        const email = document.getElementById("txtEmail").value.trim();
        const lblErrorEmail = document.getElementById("lblErrorEmail");
        
        if (email === "") {
            mostrarError(lblErrorEmail, "Email es obligatorio");
            return false;
        }
        
        if (!email.includes('@')) {
            mostrarError(lblErrorEmail, "Email debe contener @");
            return false;
        }
        
        if (email.indexOf('@') === 0) {
            mostrarError(lblErrorEmail, "Email no puede empezar con @");
            return false;
        }
        
        if (email.indexOf('@') === email.length - 1) {
            mostrarError(lblErrorEmail, "Email no puede terminar con @");
            return false;
        }
        
        if (email.split('@').length > 2) {
            mostrarError(lblErrorEmail, "Email solo puede tener un @");
            return false;
        }
        
        const [localPart, domain] = email.split('@');
        
        if (localPart === "") {
            mostrarError(lblErrorEmail, "Falta la parte local del email (antes de @)");
            return false;
        }
        
        if (domain === "") {
            mostrarError(lblErrorEmail, "Falta el dominio del email (después de @)");
            return false;
        }
        
        if (!domain.includes('.')) {
            mostrarError(lblErrorEmail, "Dominio debe contener un punto");
            return false;
        }
        
        if (domain.startsWith('.') || domain.endsWith('.')) {
            mostrarError(lblErrorEmail, "Dominio no puede empezar o terminar con punto");
            return false;
        }
        
        return true;
    };

})