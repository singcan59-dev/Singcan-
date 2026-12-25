    // Edit bagian ini untuk mengganti katalog, harga, kontak, dan testimoni.
    const store = {
      name: "Sanzzz Store",
      whatsapp: "6287778282500",
      instagram: "akunroblox_kamu",
      priceRanges: [
        { type: "Starter", range: "Rp25.000 – Rp75.000", note: "Untuk mulai bermain dengan budget hemat." },
        { type: "Premium", range: "Rp75.000 – Rp250.000", note: "Pilihan akun dengan item atau progres lebih." },
        { type: "Kolektor", range: "Rp250.000+", note: "Harga menyesuaikan item dan kelangkaan akun." }
      ],
      cardTextColors: [
        { name: "Nama akun", variable: "--card-heading-text" },
        { name: "Jenis akun", variable: "--card-type-text" },
        { name: "Deskripsi", variable: "--card-description-text" },
        { name: "Label harga", variable: "--card-price-label-text" },
        { name: "Harga", variable: "--card-price-text" },
        { name: "Teks tombol", variable: "--card-button-text" }
      ],
      accounts: [
        { name: "Akun Mobile Legend", type: "Starter", description: "Akun untuk mulai bermain. Detail isi akun dapat ditanyakan.", price: "Rp25.000 – Rp75.000", image: "WhatsApp Image 2026-12-26 at 02.22.43.jpeg" },
        { name: "Akun Mobile Legend", type: "Premium", description: "Pilihan untuk pemain yang mencari progres atau item tambahan.", price: "Rp75.000 – Rp250.000", image: "WhatsApp Image 2026-12-26 at 02.22.44.jpeg" },
        { name: "Akun Mobile Legend", type: "Kolektor", description: "Akun dengan item pilihan. Ketersediaan dan detail by request.", price: "Mulai Rp250.000", image: "WhatsApp Image 2026-12-26 at 02.22.44.jpeg" }
      ],
      testimonials: [
        { text: "Contoh isi ulasan. Ganti dengan pengalaman pembeli yang sebenarnya.", buyer: "Contoh testimoni" },
        { text: "Contoh isi ulasan. Ganti dengan pengalaman pembeli yang sebenarnya.", buyer: "Contoh testimoni" },
        { text: "Contoh isi ulasan. Ganti dengan pengalaman pembeli yang sebenarnya.", buyer: "Contoh testimoni" }
      ]
    };

    const iconForType = (type) => ({ Starter: "🌱", Premium: "⭐", Kolektor: "💎" }[type] || "🎮");
    const cardsRoot = document.querySelector("#account-cards");
    const filtersRoot = document.querySelector("#filters");
    let activeFilter = "Semua";

    document.querySelectorAll("[data-store-name]").forEach((node) => node.textContent = store.name);
    document.querySelector("#year").textContent = new Date().getFullYear();
    document.querySelectorAll("[data-whatsapp]").forEach((link) => {
      link.href = `https://wa.me/${store.whatsapp}?text=${encodeURIComponent("Halo, saya ingin bertanya tentang akun Roblox.")}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
    document.querySelectorAll("[data-instagram]").forEach((link) => {
      link.href = `https://instagram.com/${store.instagram}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    function renderFilters() {
      const types = ["Semua", ...new Set(store.accounts.map((account) => account.type))];
      filtersRoot.innerHTML = types.map((type) =>
        `<button class="filter-button${type === activeFilter ? " active" : ""}" type="button" data-filter="${type}">${type}</button>`
      ).join("");
      filtersRoot.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
          activeFilter = button.dataset.filter;
          renderFilters();
          renderAccounts();
        });
      });
    }

    function renderAccounts() {
      const accounts = store.accounts.filter((account) => activeFilter === "Semua" || account.type === activeFilter);
      if (!accounts.length) {
        cardsRoot.innerHTML = '<div class="empty-state">Belum ada akun di kategori ini.</div>';
        return;
      }
      cardsRoot.innerHTML = accounts.map((account) => {
        const image = account.image
          ? `<img src="${account.image}" alt="Foto ${account.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=&quot;image-fallback&quot; aria-hidden=&quot;true&quot;>🎮</div>'">`
          : `<div class="image-fallback" aria-hidden="true">${iconForType(account.type)}</div>`;
        return `<article class="card">
          <div class="card-image">${image}<span class="type-pill">${account.type}</span></div>
          <div class="card-content">
            <div class="card-details">
              <h3 class="card-title">${account.name}</h3>
              <p class="card-description">${account.description}</p>
            </div>
            <div class="card-bottom">
              <div class="card-price-details">
                <span class="price-label">Kisaran harga</span>
                <span class="price">${account.price}</span>
              </div>
              <a class="button small-button" href="https://wa.me/${store.whatsapp}?text=${encodeURIComponent(`Halo, saya tertarik dengan ${account.name}.`) }" target="_blank" rel="noopener noreferrer">Tanya</a>
            </div>
          </div>
        </article>`;
      }).join("");
    }

    document.querySelector("#card-color-list").innerHTML = store.cardTextColors.map((item) => {
      const color = getComputedStyle(document.documentElement).getPropertyValue(item.variable).trim();
      return `<div class="card-color-item">
        <span class="card-color-swatch" style="background-color: ${color}" aria-hidden="true"></span>
        <span><span class="card-color-name">${item.name}</span><span class="card-color-value">${color}</span></span>
      </div>`;
    }).join("");

    document.querySelector("#price-ranges").innerHTML = store.priceRanges.map((item) =>
      `<article class="price-item"><strong>${item.type}</strong><span>${item.range}</span><p>${item.note}</p></article>`
    ).join("");

    document.querySelector("#testimonials").innerHTML = store.testimonials.map((item) =>
      `<article class="quote"><div class="stars" aria-label="5 dari 5 bintang">★★★★★</div><blockquote>“${item.text}”</blockquote><div class="buyer">${item.buyer}</div></article>`
    ).join("");

    renderFilters();
    renderAccounts();
