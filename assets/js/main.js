const elementos = [
    {tag: 'p', texto: 'Que'},
    {tag: 'div', texto: 'Le'},
    {tag: 'footer', texto: 'ga'},
    {tag: 'section', texto: 'l'}
];

let section = document.querySelector('.container');
let div = document.createElement('div');

for (let i = 0; i < elementos.length; i++) {
    let {tag, texto} = elementos[i];
    let criarElemento = document.createElement(tag);
    let textNode = document.createTextNode(texto);

    criarElemento.appendChild(textNode);
    div.appendChild(criarElemento);
}
section.appendChild(div);