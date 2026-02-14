const urlBase = 'https://jsonplaceholder.typicode.com/posts';
let currentPostId = 1;

//! LÓGICA PARA POST INDIVIDUAL
//TODO: Peticiones
const fetchPost = async (id) => {
    const postContainer = document.getElementById('post-container');

    try {
        const resp = await fetch(`${urlBase}/${id}`);
        if (!resp.ok) throw new Error('No se pudo obtener el post');

        const post = await resp.json();
        displayPost(post);
    } catch (error) {
        console.error("Error al obtener post: ", error);
        postContainer.className = '';
        postContainer.innerHTML = `
                    <div class="error-message">
                        <p>Error al cargar el post. Inténtelo de nuevo.</p>
                    </div>
                `;
    }
};

//TODO: Mostrar post
const displayPost = (post) => {
    const postContainer = document.getElementById('post-container');
    postContainer.className = '';
    postContainer.innerHTML = `
                <div style="text-align: center;" class="animate__animated animate__fadeIn">
                    <h2 style="margin-top:0;">#${post.id} - ${post.title}</h2>
                    <p>${post.body}</p>
                </div>
            `;
};

//TODO: Indicador de consulta: 
const navigatePost = (direccion) => {
    currentPostId += direccion;
    if (currentPostId < 1) currentPostId = 1;
    fetchPost(currentPostId);
};



//! LÓGICA PARA LISTA COMPLETA
//TODO: Peticiones
const getAllPosts = async () => {
    const usuariosContainer = document.getElementById('Usuarios');

    try {
        const resp = await fetch(urlBase);
        if (!resp.ok) throw new Error('No se pudieron obtener los posts');

        const data = await resp.json();
        showUsers(data);
    } catch (error) {
        console.error('Error al obtener datos: ', error);
        usuariosContainer.className = '';
        usuariosContainer.innerHTML = `
                    <div class="error-message" style="grid-column: 1 / -1;">
                        <p>Error al cargar los posts. Inténtelo de nuevo.</p>
                    </div>
                `;
    }
};

const showUsers = (data) => {
    const div = document.getElementById('Usuarios');
    div.className = '';
    div.innerHTML = '';

    data.forEach((user, index) => {
        const userDiv = document.createElement('div');
        userDiv.classList.add('user-card');
        userDiv.classList.add('animate__animated', 'animate__fadeIn');
        userDiv.style.animationDelay = `${index * 0.05}s`;

        userDiv.innerHTML = `
                    <h5>ID: ${user.id}</h5>
                    <p><strong>Título:</strong> ${user.title}</p>
                    <p><strong>Cuerpo:</strong> ${user.body}</p>
                `;
        div.appendChild(userDiv);
    });
};

//! EVENT de cada botón
document.getElementById('prev-post').addEventListener('click', () => navigatePost(-1));
document.getElementById('next-post').addEventListener('click', () => navigatePost(1));

//! Carga inicial
document.addEventListener('DOMContentLoaded', () => {
    fetchPost(currentPostId);
    getAllPosts();
});
