let btnAside = document.getElementById('asidebtn');
let aside = document.getElementById('aside');
let themeToggle = document.getElementById('themeToggle');
let btnLike = document.getElementById('like');
let circle = document.getElementById('dark-right');
let tiempo = document.getElementById('tiempo');
let tiempo2 = document.getElementById('tiempo2');




if (btnAside && aside) {
    btnAside.addEventListener('click', function () {
        const isOpen = aside.classList.toggle('alargado');
        btnAside.setAttribute('aria-expanded', String(isOpen));
    });
}



// function aplicarTema(theme) {
//     const isDark = theme === 'dark';

//     if (isDark) {
//         document.documentElement.setAttribute('data-theme', 'dark');
//     } else {
//         document.documentElement.removeAttribute('data-theme');
//     }

//     if (circle) {
//         if(circle.style.transform === isDark){

//         }
//         // circle.style.transform = isDark ? 'translateX(10px)' : 'translateX(-10px)';
//     }

//     if (themeToggle) {
//         themeToggle.setAttribute('aria-pressed', String(isDark));
//         themeToggle.setAttribute('aria-label', isDark ? 'Activar modo claro' : 'Activar modo oscuro');
//     }
// }

// aplicarTema();

// if (themeToggle) {
//     const savedTheme = localStorage.getItem('theme');
//     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

//     aplicarTema(savedTheme || (prefersDark ? 'dark' : 'light'));

//     themeToggle.addEventListener('click', function () {
//         const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
//         const nextTheme = isDark ? 'light' : 'dark';

//         aplicarTema(nextTheme);
//         localStorage.setItem('theme', nextTheme);
//     });
// }



if (themeToggle) {

    themeToggle.addEventListener('click', function () {
         if (document.body.hasAttribute("data-theme")) {
                document.body.removeAttribute("data-theme");
                circle.style.transform="translateX(-5px)";
            } else {
                document.body.setAttribute("data-theme", "dark");
                circle.style.transform="translateX(+20px)";
            }
    });
}

if (btnLike) {
    btnLike.addEventListener('click', function () {
        btnLike.classList.toggle('is-liked');

        if (btnLike.classList.contains('is-liked')) {
            btnLike.innerHTML = '¡GRACIAS! <i class="bi bi-hand-thumbs-up-fill"></i>';
            btnLike.style.color = 'white';
        } else {
            btnLike.innerHTML = '¿UN LIKE? <i class="bi bi-hand-thumbs-up"></i>';
            btnLike.style.color = 'orangered';
        }
    });
}

const input = document.getElementById('input');
const lista = document.getElementById('lista');

const palabras = ['Afghanistan', 'Åland Islands', 'Albania', 'Algeria', 'American Samoa', 'Andorra', 'Angola', 'Anguilla', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Aruba', 'Australia', 'Austria', 'Azerbaijan', 'Bangladesh', 'Barbados', 'Bahamas', 'Bahrain', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bermuda', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'British Indian Ocean Territory', 'British Virgin Islands', 'Brunei Darussalam', 'Bulgaria', 'Burkina Faso', 'Burma', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Cayman Islands', 'Central African Republic', 'Chad', 'Chile', 'China', 'Christmas Island', 'Cocos (Keeling) Islands', 'Colombia', 'Comoros', 'Congo-Brazzaville', 'Congo-Kinshasa', 'Cook Islands', 'Costa Rica', '$_[', 'Croatia', 'Curaçao', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'East Timor', 'Ecuador', 'El Salvador', 'Egypt', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Ethiopia', 'Falkland Islands', 'Faroe Islands', 'Federated States of Micronesia', 'Fiji', 'Finland', 'France', 'French Guiana', 'French Polynesia', 'French Southern Lands', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Gibraltar', 'Greece', 'Greenland', 'Grenada', 'Guadeloupe', 'Guam', 'Guatemala', 'Guernsey', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Heard and McDonald Islands', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iraq', 'Ireland', 'Isle of Man', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jersey', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Macau', 'Macedonia', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Martinique', 'Mauritania', 'Mauritius', 'Mayotte', 'Mexico', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Montserrat', 'Morocco', 'Mozambique', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Caledonia', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'Niue', 'Norfolk Island', 'Northern Mariana Islands', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Pitcairn Islands', 'Poland', 'Portugal', 'Puerto Rico', 'Qatar', 'Réunion', 'Romania', 'Russia', 'Rwanda', 'Saint Barthélemy', 'Saint Helena', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Martin', 'Saint Pierre and Miquelon', 'Saint Vincent', 'Samoa', 'San Marino', 'São Tomé and Príncipe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Sint Maarten', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Georgia', 'South Korea', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Svalbard and Jan Mayen', 'Sweden', 'Swaziland', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Togo', 'Tokelau', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Turks and Caicos Islands', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Vietnam', 'Venezuela', 'Wallis and Futuna', 'Western Sahara', 'Yemen', 'Zambia', 'Zimbabwe'];

function mostrar(elementos) {
    lista.innerHTML = '';

    if (input.value === '') {
        return;
    }

    elementos.forEach((palabra) => {
        let elemento = document.createElement('li');
        elemento.textContent = palabra;
        lista.appendChild(elemento);
        elemento.addEventListener("click",()=>{
            input.innerHTML = elemento;
        });
    });
}

function filtrados() {
    let texto = input.value.trim().toLowerCase();
    let filtrados = palabras.filter((palabra) =>
        palabra.toLowerCase().includes(texto)
    );
    mostrar(filtrados);
}



input.addEventListener('input', filtrados);
mostrar(palabras);

let politicaCookies = document.getElementById('cookies-cont');
let rechazar = document.getElementById('rechazar-cook');
let aceptar = document.getElementById('aceptar-cook');
let btnCookies = document.querySelectorAll('rechazar-cook aceptar-cook');

if (rechazar) {
    (rechazar).addEventListener('click', () => {
        politicaCookies.style.display = 'none';
        politicaCookies.style.visibility = 'hidden';
    });
}
if (aceptar) {
    (aceptar).addEventListener('click', () => {
        politicaCookies.style.display = 'none';
        politicaCookies.style.visibility = 'hidden';
    });
}





function reloj() {
    const ahora = new Date();
    let segundos = String(ahora.getSeconds()).padStart(2, "0");
    let minutos = String(ahora.getMinutes()).padStart(2, "0");
    let horas = String(ahora.getHours()).padStart(2, "0");

    tiempo.textContent = `${horas}:${minutos}`;
    tiempo2.textContent = `${horas}:${minutos}:${segundos}`;
}

reloj();
setInterval(reloj, 1000);


tiempo.addEventListener("click", () => {
    if (tiempo2.style.display === "grid") {
        tiempo2.style.display = "none"
    } else {
        tiempo2.style.display = "grid";
    }
});



// const segundos = ahora.getSeconds();
// let segundo = 0;
// console.log(segundos);

// const minutos = ahora.getMinutes();
// console.log(minutos);

// const horas = ahora.getHours();
// console.log(horas);

// function laHora(){
//     ++segundo;
//     tiempo.innerHTML =dia+"/" +mes +"/" + año + " " + horas + ":" + minutos + ":" + segundos;
// }

//     setInterval(laHora, 1000);






// horas.toString().padStart(2,"0")+:"
// minutos.toString().padStart(2,"0")+:"
// segundos.toString().padStart(2,"0");










