(function () {
  const products = [
    {
      id: 1,
      name: "Kanchipuram Tissue Silk Saree",
      category: "silk",
      price: 6490,
      label: "SILK",
      desc: "Handwoven zari border with matching unstitched blouse piece.",
      fabric: "Pure Mulberry & Tissue Silk • Dry Clean Only • 6.2m with Blouse",
      img: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=700"
    },
    {
      id: 2,
      name: "Chanderi Handblock Kurti Set",
      category: "kurti",
      price: 1850,
      label: "KURTI",
      desc: "Breathable cotton-silk straight kurta with contrast dupatta.",
      fabric: "Handloom Chanderi Silk Cotton • Cotton Lining Included",
      img: "https://images.pexels.com/photos/1457983/pexels-photo-1457983.jpeg?auto=compress&cs=tinysrgb&w=700"
    },
    {
      id: 3,
      name: "Bridal Maggam & Aari Blouse",
      category: "bridal",
      price: 3200,
      label: "BRIDAL",
      desc: "Custom-fitted bridal embroidery work tailored to your measurements.",
      fabric: "Raw Silk Base • Handcrafted Zardosi, Beads & Thread Work",
      img: "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=700"
    },
    {
      id: 4,
      name: "Banarasi Organza Festive Dupatta Set",
      category: "silk",
      price: 2790,
      label: "FESTIVE",
      desc: "Lightweight festive suit set with delicate floral weaving.",
      fabric: "Sheer Silk Organza • Scalloped Zari Border",
      img: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=700"
    },
    {
      id: 5,
      name: "Mulmul Everyday Floral Anarkali",
      category: "kurti",
      price: 1490,
      label: "DAILY",
      desc: "Soft flared daily wear with side pocket detailing.",
      fabric: "100% Pure Jaipur Mulmul Cotton • Pre-washed & Soft",
      img: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=700"
    },
    {
      id: 6,
      name: "Custom Lehenga & Blouse Styling",
      category: "bridal",
      price: 5500,
      label: "CUSTOM",
      desc: "Made-to-order festive lehenga with personalized blouse design.",
      fabric: "Tussar & Georgette Options • Can-can & Custom Fit Included",
      img: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=700"
    }
  ];

  let currentCategory = "all";
  let cart = [];

  const grid = document.getElementById("productGrid");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const filterBar = document.getElementById("filterBar");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const quickBackdrop = document.getElementById("quickBackdrop");

  function formatINR(num) {
    return "₹" + Number(num).toLocaleString("en-IN");
  }

  function applyFilters() {
    const query = (searchInput.value || "").toLowerCase().trim();
    const sort = sortSelect.value;

    let list = products.filter(function (p) {
      const matchCat = currentCategory === "all" || p.category === currentCategory;
      const matchText =
        p.name.toLowerCase().indexOf(query) !== -1 ||
        p.desc.toLowerCase().indexOf(query) !== -1;
      return matchCat && matchText;
    });

    if (sort === "low") list.sort(function (a, b) { return a.price - b.price; });
    if (sort === "high") list.sort(function (a, b) { return b.price - a.price; });

    renderProducts(list);
  }

  function renderProducts(list) {
    if (!list.length) {
      grid.innerHTML = '<p class="empty-grid-msg">No outfits match your filter or search.</p>';
      return;
    }

    grid.innerHTML = list
      .map(function (p) {
        return (
          '<div class="card">' +
            "<div>" +
              '<div class="img-wrap" data-action="quick" data-id="' + p.id + '">' +
                '<span class="img-fallback-label">' + p.label + "</span>" +
                '<img src="' + p.img + '" alt="' + p.name + '" />' +
                '<span class="quick-pill">Quick View</span>' +
              "</div>" +
              '<div class="card-body">' +
                '<span class="tag">' + p.category + "</span>" +
                '<h3 data-action="quick" data-id="' + p.id + '">' + p.name + "</h3>" +
                "<p>" + p.desc + "</p>" +
              "</div>" +
            "</div>" +
            '<div class="card-body card-body-actions">' +
              '<div class="price-row">' +
                '<span class="price">' + formatINR(p.price) + "</span>" +
                '<select class="size-select" id="size-' + p.id + '">' +
                  '<option value="S">Size: S</option>' +
                  '<option value="M" selected>Size: M</option>' +
                  '<option value="L">Size: L</option>' +
                  '<option value="XL">Size: XL</option>' +
                  '<option value="Custom">Custom Fit</option>' +
                "</select>" +
              "</div>" +
              '<button type="button" class="add-btn" data-action="add" data-id="' + p.id + '">+ Add to Shortlist</button>' +
            "</div>" +
          "</div>"
        );
      })
      .join("");

    grid.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        this.style.display = "none";
      });
    });
  }

  function openQuickModal(id) {
    const p = products.find(function (item) {
      return item.id === id;
    });
    if (!p) return;
    document.getElementById("qvImg").src = p.img;
    document.getElementById("qvTag").textContent = p.category;
    document.getElementById("qvTitle").textContent = p.name;
    document.getElementById("qvDesc").textContent = p.desc;
    document.getElementById("qvFabric").innerHTML = "<strong>Fabric &amp; Care:</strong> " + p.fabric;
    document.getElementById("qvPrice").textContent = formatINR(p.price);
    quickBackdrop.classList.add("open");
  }

  function addToCart(id) {
    const item = products.find(function (p) {
      return p.id === id;
    });
    if (!item) return;
    const sizeEl = document.getElementById("size-" + id);
    const size = sizeEl ? sizeEl.value : "M";
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      size: size,
      uid: String(Date.now()) + "-" + String(Math.random())
    });
    updateCartUI();
  }

  function removeFromCart(uid) {
    cart = cart.filter(function (item) {
      return item.uid !== uid;
    });
    updateCartUI();
  }

  function updateCartUI() {
    document.getElementById("cartCount").textContent = String(cart.length);
    const listEl = document.getElementById("cartList");
    if (!cart.length) {
      listEl.innerHTML = '<p class="empty-cart-msg">No outfits shortlisted yet. Tap "+ Add to Shortlist" on any piece.</p>';
      document.getElementById("cartTotal").textContent = "₹0";
      return;
    }
    let total = 0;
    listEl.innerHTML = cart
      .map(function (item) {
        total += item.price;
        return (
          '<div class="cart-item">' +
            "<div>" +
              "<strong>" + item.name + "</strong><br/>" +
              '<small class="cart-item-meta">Option: ' + item.size + " • " + formatINR(item.price) + "</small>" +
            "</div>" +
            '<button type="button" class="remove-btn" data-uid="' + item.uid + '">Remove</button>' +
          "</div>"
        );
      })
      .join("");
    document.getElementById("cartTotal").textContent = formatINR(total);
  }

  filterBar.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentCategory = btn.getAttribute("data-cat");
    filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    applyFilters();
  });

  grid.addEventListener("click", function (e) {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const action = target.getAttribute("data-action");
    const id = Number(target.getAttribute("data-id"));
    if (action === "add") addToCart(id);
    if (action === "quick") openQuickModal(id);
  });

  document.getElementById("cartList").addEventListener("click", function (e) {
    const rem = e.target.closest(".remove-btn");
    if (!rem) return;
    removeFromCart(rem.getAttribute("data-uid"));
  });

  searchInput.addEventListener("input", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

  document.getElementById("openCartBtn").addEventListener("click", function () {
    drawerBackdrop.classList.add("open");
  });
  document.getElementById("closeDrawerBtn").addEventListener("click", function () {
    drawerBackdrop.classList.remove("open");
  });
  drawerBackdrop.addEventListener("click", function (e) {
    if (e.target === drawerBackdrop) drawerBackdrop.classList.remove("open");
  });

  document.getElementById("closeQuickBtn").addEventListener("click", function () {
    quickBackdrop.classList.remove("open");
  });
  quickBackdrop.addEventListener("click", function (e) {
    if (e.target === quickBackdrop) quickBackdrop.classList.remove("open");
  });

  document.getElementById("sendWaBtn").addEventListener("click", function () {
    if (!cart.length) {
      alert("Please shortlist at least one item first.");
      return;
    }
    const summary = cart
      .map(function (i, idx) {
        return idx + 1 + ". " + i.name + " (" + i.size + ") - ₹" + i.price;
      })
      .join("%0A");
    const msg = "Hi Aaranya Boutique! I'd like to enquire about:%0A" + summary;
    window.open("https://wa.me/919000000000?text=" + msg, "_blank");
  });

  document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const outfit = document.getElementById("outfitType").value.trim();
    document.getElementById("bookingStatus").textContent =
      "Thank you, " +
      name +
      '! Your custom stitching request for "' +
      outfit +
      '" has been recorded. Our boutique team will contact you shortly.';
    e.target.reset();
  });

  applyFilters();
  updateCartUI();
})();
          
