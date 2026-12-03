// array desplegable
const menu = {
    enlaces: [
        {
            etiqueta: 'Inicio',
            url: '#'
        },
        {
            etiqueta: 'About',
            url: '#'
        },
        {
            etiqueta: 'Contact',
            url: '#'
        }
    ],

    dibujarMenu (selector) {
        const nodoNAv = document.querySelector(selector);

        const menuSeleccion = document.createElement('ul');

        this.enlaces.forEach(item => {
            const opcion = document.createElement('li');
            const enlace = document.createElement('a');

            enlace.href = item.url;
            enlace.textContent = item.etiqueta;

            opcion.appendChild(enlace);
            menuSeleccion.appendChild(opcion);
        });

        nodoNAv.appendChild(menuSeleccion);
    }
};


// dibujar el menu en el index.html
menu.dibujarMenu('nav');