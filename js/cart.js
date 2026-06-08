import { readCart, updateCartCount } from "./utils/common.js";

updateCartCount();
const cart = readCart();

const cartSelectAll = document.querySelector(".select-all");
const cartSelectAllText = cartSelectAll.textContent.trim();

function updateCartItems() {
  cartSelectAll.innerHTML = `<span class="check-box" aria-hidden="true"></span>전체선택 (${cart.length}/${cart.length})`;

  // 1. cart 배열 순회
  if (!cart) return;
  console.log(cart);
  // 2. html 생성
  // 3. html 나열
  createHTML(cart);
}
updateCartItems();

function createHTML(all) {
  const cartItemsHTML = all.map(
    (p) => `
      <article class="cart-item">
              <span class="item-check"><span class="check-box" aria-hidden="true"></span></span>
              <div class="cart-thumb">
                <img
                  src="${p.thumb}"
          alt="${p.title}"
                />
              </div>
              <div class="cart-item-info">
                <h2>${p.title}</h2>
                <p>${p.brand} | 블랙</p>
                <strong>189,000원</strong>
              </div>
              <div class="quantity-box" aria-label="수량">
                <button type="button" aria-label="수량 줄이기">-</button>
                <span>${p.qty}</span>
                <button type="button" aria-label="수량 늘리기">+</button>
              </div>
              <button type="button" class="remove-item" aria-label="${p.title} 삭제"></button>
            </article>
    `,
  );

  document.querySelector(".cart-list").innerHTML += cartItemsHTML.join("");
}

/**
<article class="cart-item">
              <span class="item-check"><span class="check-box" aria-hidden="true"></span></span>
              <div class="cart-thumb">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=240&q=80"
                  alt="프리미엄 무선 블루투스 헤드폰"
                />
              </div>
              <div class="cart-item-info">
                <h2>프리미엄 무선 블루투스 헤드폰</h2>
                <p>브랜드명 | 블랙</p>
                <strong>189,000원</strong>
              </div>
              <div class="quantity-box" aria-label="수량">
                <button type="button" aria-label="수량 줄이기">-</button>
                <span>1</span>
                <button type="button" aria-label="수량 늘리기">+</button>
              </div>
              <button type="button" class="remove-item" aria-label="프리미엄 무선 블루투스 헤드폰 삭제"></button>
            </article>
             */
