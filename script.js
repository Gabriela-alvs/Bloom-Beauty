let carrinho = JSON.parse(localStorage.getItem('meuCarrinho')) || [];

const listaProdutosHTML = document.querySelector('.product-list');
const valorTotalHTML = document.querySelector('#total-geral');
const subtotalHTML = document.querySelector('.subtotal-valor');
const slides = document.querySelectorAll(".carousel img");
let currentSlide = 0;

function renderizarCarrinho() {
    if (!listaProdutosHTML) return;

    listaProdutosHTML.innerHTML = '';
    let somaTotal = 0;

    if (carrinho.length === 0) {
        listaProdutosHTML.innerHTML = '<p style="padding: 20px; text-align: center;">Seu carrinho está vazio.</p>';
    }

    carrinho.forEach(item => {
        const subtotalItem = item.preco * item.qtd;
        somaTotal += subtotalItem;

        // Importante: No onclick, passamos o item.id para as funções
        listaProdutosHTML.innerHTML += `
            <article class="product-item">
                <img src="img/produto${item.id}.avif" alt="${item.nome}" class="p-img" onerror="this.src='https://via.placeholder.com/100'">
                <div class="p-details">
                    <h2 class="p-name">${item.nome}</h2>
                    <button class="remove-btn" onclick="deletarItem(${item.id})">Remover</button>
                </div>
                <div class="p-quantity">
                    <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                </div>
                <div class="p-price">R$ ${subtotalItem.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</div>
            </article>
        `;
    });

    const totalFormatado = somaTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2});
    if (valorTotalHTML) valorTotalHTML.innerText = `R$ ${totalFormatado}`;
    if (subtotalHTML) subtotalHTML.innerText = `R$ ${totalFormatado}`;
}

function adicionarAoCarrinho(id, nome, preco) {
    const produto = carrinho.find(p => Number(p.id) === Number(id));
    
    if (produto) {
        produto.qtd++;
    } else {
        carrinho.push({ id: Number(id), nome, preco, qtd: 1 });
    }
    
    salvarNoStorage();
    alert(`${nome} adicionado ao carrinho!`);
}

function alterarQuantidade(id, mudanca) {
    const produto = carrinho.find(p => Number(p.id) === Number(id));
    if (produto) {
        produto.qtd += mudanca;
        if (produto.qtd < 1) return deletarItem(id);
        renderizarCarrinho();
    }
}

function deletarItem(id) {
    carrinho = carrinho.filter(item => Number(item.id) !== Number(id));
    salvarNoStorage();
    renderizarCarrinho();
}

function limparCarrinho() {
    carrinho = [];
    renderizarCarrinho();
    salvarNoStorage();
}

function salvarNoStorage() {
    localStorage.setItem('meuCarrinho', JSON.stringify(carrinho));
}

function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    if (slides.length === 0) return;
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    if (slides.length === 0) return;
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (slides.length > 0) setInterval(nextSlide, 4000);

const menuProdutos = document.querySelectorAll(".navbar ul li")[1];
if (menuProdutos) {
    menuProdutos.addEventListener("click", () => {
        const catalog = document.querySelector(".catalog");
        if(catalog) catalog.scrollIntoView({ behavior: "smooth" });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrinho();
    
    const btnCheckout = document.querySelector('.checkout-btn');
    if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
            if (carrinho.length > 0) {
                alert("Pedido confirmado!");
                limparCarrinho();
            } else {
                alert("Carrinho vazio!");
                
            }
        });
    }
     const btnIrCarrinho = document.querySelector('#btn-ir-carrinho');
        
        if (btnIrCarrinho) {
            btnIrCarrinho.addEventListener('click', () => {
                // Se o arquivo carrinho.html estiver na mesma pasta que o index.html:
                window.location.href = "../carrinho.index/carrinho.html";
                
                // Se o carrinho.html estiver dentro de uma pasta chamada 'carrinho.index':
                // window.location.href = "carrinho.index/carrinho.html";
            });
        }
});

function getPosts() {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
    .then(res => res.json())
    .then(data => console.log(data));
}

function postProduto() {
    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Bloom Beauty", body: "Teste", userId: 1 })
    })
    .then(res => res.json())
    .then(data => console.log(data));
}

function finalizarCompra() {
    if (carrinho.length > 0) {
        alert("Pedido confirmado com sucesso!");
        limparCarrinho();
    } else {
        alert("Seu carrinho está vazio!");
    }
}

getPosts();
postProduto();