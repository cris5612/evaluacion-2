// =====================================================
// EVALUACIÓN 2 - Clonar el blog con JavaScript Vanilla
// =====================================================
//
// OBJETIVO:
// Recrear, usando SOLO JavaScript, la misma estructura
// que aparece en "blog-original.html".
//
// REGLAS:
// - No puedes escribir HTML directamente en index.html.
// - Debes usar métodos del DOM: createElement, appendChild,
//   textContent, setAttribute, classList, etc.
// - Puedes apoyarte en innerHTML solo si el profesor lo permite.
//
// PISTAS DE COMANDOS QUE NECESITARÁS:
//   document.getElementById("app")
//   document.createElement("tag")
//   elemento.textContent = "..."
//   elemento.classList.add("clase")
//   elemento.setAttribute("href", "#")
//   padre.appendChild(hijo)
//   elemento.addEventListener("click", funcion)
// =====================================================


// 1) Obtener el contenedor principal donde se montará el blog
const app = document.getElementById("app");
// TODO: verifica con console.log(app) que lo encontraste


// =====================================================
// 2) CREAR EL HEADER DEL BLOG
// =====================================================
// Estructura esperada:
// <header class="blog-header">
//   <h1>Mi Blog de Tecnología</h1>
//   <p class="lema">Aprendiendo JavaScript paso a paso</p>
//   <nav>
//     <ul>
//       <li><a href="#">Inicio</a></li>
//       ... (Artículos, Sobre mí, Contacto)
//     </ul>
//   </nav>
// </header>

function crearHeader() {
    const header = document.createElement('header');
    header.classList.add('blog-header');

    const h1 = document.createElement('h1');
    h1.textContent = 'Mi Blog de Tecnología';
    header.appendChild(h1);

    const p = document.createElement('p');
    p.classList.add('lema');
    p.textContent = 'Aprendiendo JavaScript paso a paso';
    header.appendChild(p);

    const nav = document.createElement('nav');
    const ul = document.createElement('ul');
    const items = ["Inicio", "Artículos", "Sobre mí", "Contacto"];

    items.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#';
        a.textContent = item;
        li.appendChild(a);
        ul.appendChild(li);
    });

    nav.appendChild(ul);
    header.appendChild(nav);
    app.appendChild(header);
}


// =====================================================
// 3) CREAR LA SECCIÓN DE ARTÍCULOS
// =====================================================
// Cada artículo (post) tiene:
//   <article class="post">
//     <h2>Título</h2>
//     <p class="meta">Publicado el FECHA por AUTOR</p>
//     <p>Contenido...</p>
//     <button class="btn-leer">Leer más</button>
//   </article>

// Datos de los posts (úsalos tal cual)
const posts = [
    {
        titulo: "Introducción a JavaScript",
        fecha: "01/05/2026",
        autor: "Profesor",
        contenido: "JavaScript es el lenguaje más usado en la web. Permite agregar interactividad a las páginas y modificar el HTML en tiempo real."
    },
    {
        titulo: "Manipulación del DOM",
        fecha: "03/05/2026",
        autor: "Profesor",
        contenido: "El DOM (Document Object Model) es la representación del HTML que JavaScript puede modificar usando métodos como getElementById o querySelector."
    },
    {
        titulo: "Eventos en JavaScript",
        fecha: "05/05/2026",
        autor: "Profesor",
        contenido: "Los eventos permiten responder a acciones del usuario, como clics, teclas o envíos de formularios. Se usan con addEventListener."
    }
];

function crearArticulos() {
    const main = document.createElement('main');
    main.classList.add('contenido');

    const section = document.createElement('section');
    section.classList.add('articulos');

    posts.forEach(post => {
        const article = document.createElement('article');
        article.classList.add('post');

        const h2 = document.createElement('h2');
        h2.textContent = post.titulo;
        article.appendChild(h2);

        const meta = document.createElement('p');
        meta.classList.add('meta');
        meta.textContent = `Publicado el ${post.fecha} por ${post.autor}`;
        article.appendChild(meta);

        const contenido = document.createElement('p');
        contenido.textContent = post.contenido;
        article.appendChild(contenido);

        const btn = document.createElement('button');
        btn.classList.add('btn-leer');
        btn.textContent = 'Leer más';
        btn.addEventListener('click', () => {
            alert(post.titulo);
        });
        article.appendChild(btn);

        section.appendChild(article);
    });

    main.appendChild(section);
    const sidebar = crearSidebar();
    main.appendChild(sidebar);
    app.appendChild(main);
}


// =====================================================
// 4) CREAR EL SIDEBAR (ASIDE) DE CATEGORÍAS
// =====================================================
// <aside class="sidebar">
//   <h3>Categorías</h3>
//   <ul>
//     <li>HTML</li>
//     <li>CSS</li>
//     <li>JavaScript</li>
//     <li>Frameworks</li>
//   </ul>
// </aside>

function crearSidebar() {
    // TODO: crear el <aside class="sidebar">
    const aside = document.createElement('aside');
    aside.classList.add('sidebar');

    // TODO: agregar el <h3> "Categorías"
    const h3 = document.createElement('h3');
    h3.textContent = "Categorías";
    aside.appendChild(h3);

    // TODO: crear el <ul> y un <li> por cada categoría
    // const categorias = ["HTML", "CSS", "JavaScript", "Frameworks"];
    const categorias = ["HTML", "CSS", "JavaScript", "Frameworks"];
    const ul = document.createElement('ul');

    categorias.forEach(categoria => {
        const li = document.createElement('li');
        li.textContent = categoria;
        ul.appendChild(li);
    });

    aside.appendChild(ul);

    // TODO: devolver el aside (return aside) para insertarlo
    //       dentro del <main> en crearArticulos()
    return aside;

}


// =====================================================
// 5) CREAR EL FOOTER
// =====================================================


function crearFooter() {
    const footer = document.createElement('footer');
    footer.classList.add('blog-footer');

    const p = document.createElement('p');
    p.innerHTML = '&copy; 2026 Mi Blog - Evaluación 2';

    footer.appendChild(p);
    app.appendChild(footer);
    console.log("Footer creado ✔");

}


// =====================================================
// 6) EJECUTAR TODAS LAS FUNCIONES EN ORDEN
// =====================================================
// Llama aquí a las funciones para construir el blog completo.

crearHeader();
crearArticulos();
crearFooter();

console.log("Blog generado con JavaScript ✔");
