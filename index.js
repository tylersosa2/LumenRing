const formOpenBtn = document.querySelector("#form-openn"),
  home = document.querySelector(".home"),
  formContainer = document.querySelector(".form_container"),
  formCloseBtn = document.querySelector(".form_close"),
  signupBtn = document.querySelector("#signup"),
  loginBtn = document.querySelector("#login"),
  pwShowHide = document.querySelectorAll(".pw_hide");

formOpenBtn.addEventListener("click", () => home.classList.add("show"));
formCloseBtn.addEventListener("click", () => home.classList.remove("show"));

pwShowHide.forEach((icon) => {
  icon.addEventListener("click", () => {
    let getPwInput = icon.parentElement.querySelector("input");
    if (getPwInput.type === "password") {
      getPwInput.type = "text";
      icon.classList.replace("uil-eye-slash", "uil-eye");
    } else {
      getPwInput.type = "password";
      icon.classList.replace("uil-eye", "uil-eye-slash");
    }
  });
});

signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  formContainer.classList.add("active");
});
loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  formContainer.classList.remove("active");
});

//scroll reveal

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'bottom', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 2000, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.coffee-content', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'left', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 3500, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.services-content', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'bottom', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 3500, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.services-content', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'right', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 2000, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.header-content', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'bottom', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 2000, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.footer', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'bottom', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 2000, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.general', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'top', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 2000, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.blog', {}); //Clase de donde se animara
});

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        origin:'right', //Desde la parte inferior
        distance:'500px', //Distacion de desplazamiento
        duracion: 2000, //Duracion de milisegundos
        delay: 200,  //Retraso
    });

    sr.reveal('.all', {}); //Clase de donde se animara
});





//horario

var modal = document.getElementById("modal");
var btn = document.getElementById("form-open");
var span = document.getElementsByClassName("close-btn")[0];

// Cuando le de que haga clic en el botón se abra la ventana modal
btn.onclick = function() {
    modal.style.display = "block";
}

// Cuando le de que haga clic en <span> (x) que cuando le de a la x se cierre la ventana modal
span.onclick = function() {
    modal.style.display = "none";
}

// Cuando le  haga clic en cualquier lugar fuera de la ventana modal la cierra
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


