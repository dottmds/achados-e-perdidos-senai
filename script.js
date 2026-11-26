const objetos = [
    { nome: "Garrafa azul", local: "Laboratório 2", categoria: "Acessórios", data: "2026-11-25", descricao: "Tem um adesivo na tampa." },
    { nome: "Estojo preto", local: "Biblioteca", categoria: "Material escolar", data: "2026-11-26", descricao: "Fecho vermelho." }
];

function mostrarObjetos() {
    
    const listaObjetosHtml = document.getElementById("lista-objetos");
    
    listaObjetosHtml.innerHTML = "";

    for(var objeto of objetos) { 

        listaObjetosHtml.innerHTML += `
            <li>
                <span class="categoria">${objeto.categoria}</span>
                <h3>${objeto.nome}</h3>
                <p class="detalhes">${objeto.local} - ${objeto.data}</p>
                ${objeto.descricao}
            </li>
        `
    }
    // TODO: encontre a lista pelo ID "lista-objetos" e limpe seu conteúdo.
    // Percorra o array objetos e crie um <li> para cada objeto.
    // Em cada cartão, mostre a categoria em um <span class="categoria"> e o nome em um <h3>.
    // Use um <p class="detalhes"> para local e data, e um <p> para a descrição quando preenchida.
    // Adicione cada <li> à lista.
}

function cadastrarObjeto() {
    // TODO: leia os valores dos campos "nome", "local", "categoria", "data" e "descricao".
    // Valide os quatro primeiros campos e use "mensagem" para avisar se algum estiver vazio.
    // Crie o objeto com os cinco campos e adicione-o ao array com push().
    // Chame mostrarObjetos() e limpe os campos após o cadastro.
}

mostrarObjetos();