/**
 * ============================================================================
 * SHREE GANESHA MISTHAN BHANDAR — INTERACTIVE STOREFRONT LOGIC
 * ============================================================================
 */

(function () {
    "use strict";

    const CART_STORAGE_KEY = "sgmb_pickup_cart_v1";

    const UNIT_RULES = {
        kg: { min: 0.25, step: 0.25, defaultQty: 1, displayUnit: "kg" },
        litre: { min: 0.5, step: 0.5, defaultQty: 1, displayUnit: "litre" },
        plate: { min: 1, step: 1, defaultQty: 1, displayUnit: "plate" },
        piece: { min: 1, step: 1, defaultQty: 1, displayUnit: "piece" }
    };

    const CATEGORY_LABELS = {
        dairy: "Dairy Products",
        sweets: "Indian Sweets",
        snacks: "Snacks & Namkeen"
    };

    const publishedItems = MENU_ITEMS.filter(function (item) {
        return item.published === true;
    });

    const state = {
        activeCategory: "all",
        searchQuery: "",
        cardSelections: {}, // { [itemId]: { unit, qty } }
        cart: loadCart()
    };

    // Initialize default selection for every published menu item
    publishedItems.forEach(function (item) {
        const firstPrice = item.prices[0];
        const rule = UNIT_RULES[firstPrice.unit] || UNIT_RULES.piece;
        state.cardSelections[item.id] = {
            unit: firstPrice.unit,
            qty: rule.defaultQty
        };
    });

    // DOM Elements
    const els = {
        navToggle: document.getElementById("nav-toggle"),
        navMenu: document.getElementById("nav-menu"),
        navLinks: document.querySelectorAll(".nav-link"),
        navCartCount: document.getElementById("nav-cart-count"),
        openCartBtn: document.getElementById("open-cart-btn"),
        closeCartBtn: document.getElementById("close-cart-btn"),
        cartDrawer: document.getElementById("cart-drawer"),
        cartBackdrop: document.getElementById("cart-backdrop"),
        cartItemsContainer: document.getElementById("cart-items-container"),
        cartFooter: document.getElementById("cart-footer"),
        cartSubtotal: document.getElementById("cart-subtotal"),
        customerName: document.getElementById("customer-name"),
        pickupNote: document.getElementById("pickup-note"),
        checkoutWhatsappBtn: document.getElementById("checkout-whatsapp-btn"),
        copyOrderBtn: document.getElementById("copy-order-btn"),
        clearCartBtn: document.getElementById("clear-cart-btn"),
        floatingCartBar: document.getElementById("floating-cart-bar"),
        floatingCartCount: document.getElementById("floating-cart-count"),
        floatingCartTotal: document.getElementById("floating-cart-total"),
        featuredGrid: document.getElementById("featured-grid"),
        categoryFilters: document.getElementById("category-filters"),
        menuSearch: document.getElementById("menu-search"),
        clearSearchBtn: document.getElementById("clear-search-btn"),
        resetFiltersBtn: document.getElementById("reset-filters-btn"),
        menuResultCount: document.getElementById("menu-result-count"),
        menuGrid: document.getElementById("menu-grid"),
        menuEmptyState: document.getElementById("menu-empty-state"),
        contactWhatsappBtn: document.getElementById("contact-whatsapp-btn"),
        contactWhatsappDisplay: document.getElementById("contact-whatsapp-display"),
        footerWhatsappDisplay: document.getElementById("footer-whatsapp-display"),
        cartWhatsappHint: document.getElementById("cart-whatsapp-hint"),
        lightbox: document.getElementById("gallery-lightbox"),
        lightboxImg: document.getElementById("lightbox-img"),
        lightboxCaption: document.getElementById("lightbox-caption"),
        lightboxClose: document.getElementById("lightbox-close"),
        toast: document.getElementById("toast"),
        copyrightYear: document.getElementById("copyright-year")
    };

    let toastTimer = null;

    // ==================== HELPER UTILITIES ====================

    function formatNPR(amount) {
        const rounded = Math.round(amount * 100) / 100;
        const formatted = Number.isInteger(rounded)
            ? rounded.toLocaleString("en-US")
            : rounded.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return BUSINESS_CONFIG.currencySymbol + " " + formatted;
    }

    function formatQty(qty, unit) {
        const cleanQty = Math.round(qty * 100) / 100;
        const label = unit === "piece" && cleanQty > 1
            ? "pieces"
            : unit === "plate" && cleanQty > 1
                ? "plates"
                : unit;
        return cleanQty + " " + label;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function getUnitRule(unit) {
        return UNIT_RULES[unit] || UNIT_RULES.piece;
    }

    function getPriceEntry(item, unit) {
        return item.prices.find(function (p) { return p.unit === unit; }) || item.prices[0];
    }

    function showToast(message) {
        if (!els.toast) return;
        els.toast.textContent = message;
        els.toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            els.toast.hidden = true;
        }, 2600);
    }

    function loadCart() {
        try {
            const raw = localStorage.getItem(CART_STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
        } catch (err) {
            // Ignore storage errors in restricted environments
        }
    }

    // ==================== WHATSAPP MESSAGE BUILDERS ====================

    function buildSingleItemWhatsAppMessage(item, unit, qty) {
        const priceObj = getPriceEntry(item, unit);
        const subtotal = Math.round(priceObj.price * qty * 100) / 100;
        const lines = [
            "Namaste " + BUSINESS_CONFIG.name + "!",
            "I would like to place a pickup order:",
            "",
            "- " + item.name + " (" + item.nameHi + ")",
            "  Quantity: " + formatQty(qty, unit) + " @ " + formatNPR(priceObj.price) + priceObj.shortLabel,
            "  Item Total: " + formatNPR(subtotal),
            "",
            "Pickup Location: " + BUSINESS_CONFIG.address,
            "(In-store pickup only — I will collect and pay at the shop.)"
        ];
        return lines.join("\n");
    }

    function buildCartWhatsAppMessage() {
        const customerName = els.customerName ? els.customerName.value.trim() : "";
        const pickupNote = els.pickupNote ? els.pickupNote.value.trim() : "";
        let total = 0;

        const itemLines = state.cart.map(function (entry, index) {
            const lineTotal = Math.round(entry.unitPrice * entry.qty * 100) / 100;
            total += lineTotal;
            return (
                (index + 1) + ". " + entry.name + " (" + entry.nameHi + ")\n" +
                "   " + formatQty(entry.qty, entry.unit) + " x " + formatNPR(entry.unitPrice) + entry.shortLabel + " = " + formatNPR(lineTotal)
            );
        });

        const lines = [
            "Namaste " + BUSINESS_CONFIG.name + "!",
            "Here is my pickup order:",
            ""
        ].concat(itemLines).concat([
            "",
            "Estimated Total: " + formatNPR(total) + " (" + BUSINESS_CONFIG.currency + ")"
        ]);

        if (customerName) {
            lines.push("Customer Name: " + customerName);
        }
        if (pickupNote) {
            lines.push("Pickup Note / Time: " + pickupNote);
        }

        lines.push("");
        lines.push("Pickup Location: " + BUSINESS_CONFIG.address);
        lines.push("Note: In-store pickup only. I will collect and pay at the counter.");

        return lines.join("\n");
    }

    function openWhatsAppWithMessage(message) {
        const phone = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, "");
        const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
        window.open(url, "_blank", "noopener,noreferrer");
    }

    // ==================== RENDERING: FEATURED SWEETS ====================

    function renderFeatured() {
        if (!els.featuredGrid) return;
        const featured = publishedItems.filter(function (item) { return item.featured; }).slice(0, 6);

        els.featuredGrid.innerHTML = featured.map(function (item) {
            const primary = item.prices[0];
            const secondary = item.prices[1]
                ? " • " + formatNPR(item.prices[1].price) + item.prices[1].shortLabel
                : "";

            return (
                '<article class="featured-card">' +
                    '<div class="featured-media">' +
                        '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy">' +
                        '<span class="featured-badge">' + escapeHtml(CATEGORY_LABELS[item.category] || item.category) + '</span>' +
                    '</div>' +
                    '<div class="featured-body">' +
                        '<div class="featured-title-row">' +
                            '<h3>' + escapeHtml(item.name) + '</h3>' +
                            '<span class="featured-hi">' + escapeHtml(item.nameHi) + '</span>' +
                        '</div>' +
                        '<p class="featured-desc">' + escapeHtml(item.description) + '</p>' +
                        '<div class="featured-footer">' +
                            '<span class="featured-price">' + formatNPR(primary.price) + primary.shortLabel + escapeHtml(secondary) + '</span>' +
                            '<button type="button" class="featured-jump-btn" data-jump-item="' + escapeHtml(item.name) + '">Order Now</button>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join("");
    }

    // ==================== RENDERING: CATEGORY FILTERS ====================

    function renderCategoryFilters() {
        if (!els.categoryFilters) return;

        els.categoryFilters.innerHTML = MENU_CATEGORIES.map(function (cat) {
            const count = cat.id === "all"
                ? publishedItems.length
                : publishedItems.filter(function (item) { return item.category === cat.id; }).length;
            const isActive = state.activeCategory === cat.id;

            return (
                '<button type="button" role="tab" aria-selected="' + (isActive ? "true" : "false") + '" ' +
                    'class="filter-pill' + (isActive ? " active" : "") + '" data-category="' + escapeHtml(cat.id) + '">' +
                    '<span>' + escapeHtml(cat.label) + '</span>' +
                    '<span class="filter-count">' + count + '</span>' +
                '</button>'
            );
        }).join("");
    }

    // ==================== RENDERING: DIGITAL MENU ====================

    function getFilteredItems() {
        const query = state.searchQuery.trim().toLowerCase();

        return publishedItems.filter(function (item) {
            const matchesCategory = state.activeCategory === "all" || item.category === state.activeCategory;
            if (!matchesCategory) return false;
            if (!query) return true;

            const catLabel = (CATEGORY_LABELS[item.category] || "").toLowerCase();
            return (
                item.name.toLowerCase().includes(query) ||
                item.nameHi.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                catLabel.includes(query)
            );
        });
    }

    function renderMenu() {
        if (!els.menuGrid) return;
        const items = getFilteredItems();

        if (els.menuResultCount) {
            els.menuResultCount.textContent = "Showing " + items.length + " of " + publishedItems.length + " available items";
        }

        if (items.length === 0) {
            els.menuGrid.innerHTML = "";
            if (els.menuEmptyState) els.menuEmptyState.hidden = false;
            return;
        }

        if (els.menuEmptyState) els.menuEmptyState.hidden = true;

        els.menuGrid.innerHTML = items.map(function (item) {
            const sel = state.cardSelections[item.id];
            const activePriceObj = getPriceEntry(item, sel.unit);
            const lineTotal = Math.round(activePriceObj.price * sel.qty * 100) / 100;

            const priceTagsHtml = item.prices.map(function (p) {
                return '<span class="price-tag-pill">' + formatNPR(p.price) + p.shortLabel + '</span>';
            }).join("");

            const unitSelectorHtml = item.prices.length > 1
                ? '<div class="unit-selector" role="group" aria-label="Choose pricing unit for ' + escapeHtml(item.name) + '">' +
                    item.prices.map(function (p) {
                        const activeClass = p.unit === sel.unit ? " active" : "";
                        return (
                            '<button type="button" class="unit-btn' + activeClass + '" ' +
                                'data-action="select-unit" data-id="' + escapeHtml(item.id) + '" data-unit="' + escapeHtml(p.unit) + '">' +
                                escapeHtml(p.label) + " (" + formatNPR(p.price) + ")" +
                            '</button>'
                        );
                    }).join("") +
                  '</div>'
                : "";

            const verifyBadgeHtml = item.verificationBadge
                ? '<span class="menu-card-verify-tag">' + escapeHtml(item.verificationBadge) + '</span>'
                : "";

            const visualTagHtml = item.hasRealPhoto === false
                ? '<span class="menu-card-visual-tag">Illustration</span>'
                : "";

            return (
                '<article class="menu-card" data-item-id="' + escapeHtml(item.id) + '">' +
                    '<div class="menu-card-media">' +
                        '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy">' +
                        '<span class="menu-card-cat">' + escapeHtml(CATEGORY_LABELS[item.category] || item.category) + '</span>' +
                        verifyBadgeHtml +
                        visualTagHtml +
                    '</div>' +
                    '<div class="menu-card-body">' +
                        '<h3 class="menu-card-title">' + escapeHtml(item.name) + '</h3>' +
                        '<div class="menu-card-hi">' + escapeHtml(item.nameHi) + '</div>' +
                        '<p class="menu-card-desc">' + escapeHtml(item.description) + '</p>' +
                        '<div class="price-list-tags">' + priceTagsHtml + '</div>' +
                        unitSelectorHtml +
                        '<div class="qty-price-row">' +
                            '<div class="qty-stepper">' +
                                '<button type="button" class="qty-btn" data-action="qty-dec" data-id="' + escapeHtml(item.id) + '" aria-label="Decrease quantity for ' + escapeHtml(item.name) + '">−</button>' +
                                '<span class="qty-value" data-qty-display="' + escapeHtml(item.id) + '">' + escapeHtml(formatQty(sel.qty, sel.unit)) + '</span>' +
                                '<button type="button" class="qty-btn" data-action="qty-inc" data-id="' + escapeHtml(item.id) + '" aria-label="Increase quantity for ' + escapeHtml(item.name) + '">+</button>' +
                            '</div>' +
                            '<span class="line-total" data-total-display="' + escapeHtml(item.id) + '">' + formatNPR(lineTotal) + '</span>' +
                        '</div>' +
                        '<div class="menu-card-actions">' +
                            '<button type="button" class="btn-card btn-add-cart" data-action="add-cart" data-id="' + escapeHtml(item.id) + '">Add to Cart</button>' +
                            '<button type="button" class="btn-card btn-card-wa" data-action="order-wa" data-id="' + escapeHtml(item.id) + '">Order on WhatsApp</button>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join("");
    }

    // ==================== CART MANAGEMENT ====================

    function addToCart(itemId) {
        const item = publishedItems.find(function (p) { return p.id === itemId; });
        if (!item) return;

        const sel = state.cardSelections[itemId];
        const priceObj = getPriceEntry(item, sel.unit);
        const cartKey = item.id + "::" + sel.unit;
        const existing = state.cart.find(function (c) { return c.key === cartKey; });

        if (existing) {
            existing.qty = Math.round((existing.qty + sel.qty) * 100) / 100;
        } else {
            state.cart.push({
                key: cartKey,
                id: item.id,
                name: item.name,
                nameHi: item.nameHi,
                unit: sel.unit,
                shortLabel: priceObj.shortLabel,
                unitPrice: priceObj.price,
                qty: sel.qty
            });
        }

        saveCart();
        renderCart();
        showToast("Added " + formatQty(sel.qty, sel.unit) + " " + item.name + " to your order");
    }

    function updateCartQty(cartKey, deltaSign) {
        const entry = state.cart.find(function (c) { return c.key === cartKey; });
        if (!entry) return;

        const rule = getUnitRule(entry.unit);
        const nextQty = Math.round((entry.qty + deltaSign * rule.step) * 100) / 100;

        if (nextQty < rule.min) {
            state.cart = state.cart.filter(function (c) { return c.key !== cartKey; });
        } else {
            entry.qty = nextQty;
        }

        saveCart();
        renderCart();
    }

    function removeFromCart(cartKey) {
        state.cart = state.cart.filter(function (c) { return c.key !== cartKey; });
        saveCart();
        renderCart();
    }

    function clearCart() {
        state.cart = [];
        saveCart();
        renderCart();
        showToast("Cart cleared");
    }

    function renderCart() {
        const itemCount = state.cart.length;
        const subtotal = state.cart.reduce(function (sum, entry) {
            return sum + Math.round(entry.unitPrice * entry.qty * 100) / 100;
        }, 0);

        if (els.navCartCount) {
            els.navCartCount.textContent = String(itemCount);
        }

        if (els.floatingCartBar) {
            els.floatingCartBar.hidden = itemCount === 0;
            if (els.floatingCartCount) {
                els.floatingCartCount.textContent = itemCount + (itemCount === 1 ? " item" : " items");
            }
            if (els.floatingCartTotal) {
                els.floatingCartTotal.textContent = formatNPR(subtotal);
            }
        }

        if (els.cartSubtotal) {
            els.cartSubtotal.textContent = formatNPR(subtotal);
        }

        if (!els.cartItemsContainer || !els.cartFooter) return;

        if (itemCount === 0) {
            els.cartFooter.hidden = true;
            els.cartItemsContainer.innerHTML =
                '<div class="cart-empty">' +
                    '<h3>Your pickup cart is empty</h3>' +
                    '<p>Select your favorite sweets, snacks, or fresh dairy items from the menu to prepare your WhatsApp pickup order.</p>' +
                '</div>';
            return;
        }

        els.cartFooter.hidden = false;
        els.cartItemsContainer.innerHTML = state.cart.map(function (entry) {
            const lineTotal = Math.round(entry.unitPrice * entry.qty * 100) / 100;
            return (
                '<div class="cart-item">' +
                    '<div>' +
                        '<h3 class="cart-item-title">' + escapeHtml(entry.name) + '</h3>' +
                        '<div class="cart-item-meta">' + escapeHtml(entry.nameHi) + ' • ' + formatNPR(entry.unitPrice) + escapeHtml(entry.shortLabel) + '</div>' +
                    '</div>' +
                    '<div class="cart-item-right">' +
                        '<span class="cart-item-total">' + formatNPR(lineTotal) + '</span>' +
                    '</div>' +
                    '<div class="cart-item-controls">' +
                        '<div class="qty-stepper">' +
                            '<button type="button" class="qty-btn" data-cart-action="dec" data-key="' + escapeHtml(entry.key) + '" aria-label="Decrease quantity">−</button>' +
                            '<span class="qty-value">' + escapeHtml(formatQty(entry.qty, entry.unit)) + '</span>' +
                            '<button type="button" class="qty-btn" data-cart-action="inc" data-key="' + escapeHtml(entry.key) + '" aria-label="Increase quantity">+</button>' +
                        '</div>' +
                        '<button type="button" class="cart-remove-btn" data-cart-action="remove" data-key="' + escapeHtml(entry.key) + '">Remove</button>' +
                    '</div>' +
                '</div>'
            );
        }).join("");
    }

    function openCartDrawer() {
        if (!els.cartDrawer || !els.cartBackdrop) return;
        els.cartBackdrop.hidden = false;
        els.cartDrawer.classList.add("open");
        els.cartDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeCartDrawer() {
        if (!els.cartDrawer || !els.cartBackdrop) return;
        els.cartDrawer.classList.remove("open");
        els.cartDrawer.setAttribute("aria-hidden", "true");
        els.cartBackdrop.hidden = true;
        document.body.style.overflow = "";
    }

    // ==================== LIGHTBOX ====================

    function openLightbox(src, caption) {
        if (!els.lightbox || !els.lightboxImg || !els.lightboxCaption) return;
        els.lightboxImg.src = src;
        els.lightboxImg.alt = caption;
        els.lightboxCaption.textContent = caption;
        els.lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        if (!els.lightbox) return;
        els.lightbox.hidden = true;
        if (els.lightboxImg) els.lightboxImg.src = "";
        document.body.style.overflow = "";
    }

    // ==================== EVENT LISTENERS ====================

    function bindEvents() {
        // Mobile navigation toggle
        if (els.navToggle && els.navMenu) {
            els.navToggle.addEventListener("click", function () {
                const isOpen = els.navMenu.classList.toggle("open");
                els.navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            });

            els.navLinks.forEach(function (link) {
                link.addEventListener("click", function () {
                    els.navMenu.classList.remove("open");
                    els.navToggle.setAttribute("aria-expanded", "false");
                });
            });
        }

        // Featured jump-to-menu
        if (els.featuredGrid) {
            els.featuredGrid.addEventListener("click", function (e) {
                const btn = e.target.closest("[data-jump-item]");
                if (!btn) return;
                const query = btn.getAttribute("data-jump-item") || "";
                state.activeCategory = "all";
                state.searchQuery = query;
                if (els.menuSearch) els.menuSearch.value = query;
                if (els.clearSearchBtn) els.clearSearchBtn.hidden = !query;
                renderCategoryFilters();
                renderMenu();
                const menuSection = document.getElementById("menu");
                if (menuSection) menuSection.scrollIntoView({ behavior: "smooth" });
            });
        }

        // Category filter click
        if (els.categoryFilters) {
            els.categoryFilters.addEventListener("click", function (e) {
                const pill = e.target.closest("[data-category]");
                if (!pill) return;
                state.activeCategory = pill.getAttribute("data-category");
                renderCategoryFilters();
                renderMenu();
            });
        }

        // Search input
        if (els.menuSearch) {
            els.menuSearch.addEventListener("input", function () {
                state.searchQuery = els.menuSearch.value;
                if (els.clearSearchBtn) {
                    els.clearSearchBtn.hidden = state.searchQuery.trim() === "";
                }
                renderMenu();
            });
        }

        if (els.clearSearchBtn) {
            els.clearSearchBtn.addEventListener("click", function () {
                state.searchQuery = "";
                if (els.menuSearch) els.menuSearch.value = "";
                els.clearSearchBtn.hidden = true;
                renderMenu();
                if (els.menuSearch) els.menuSearch.focus();
            });
        }

        if (els.resetFiltersBtn) {
            els.resetFiltersBtn.addEventListener("click", function () {
                state.activeCategory = "all";
                state.searchQuery = "";
                if (els.menuSearch) els.menuSearch.value = "";
                if (els.clearSearchBtn) els.clearSearchBtn.hidden = true;
                renderCategoryFilters();
                renderMenu();
            });
        }

        // Menu card interactions (unit select, qty stepper, add to cart, single WhatsApp order)
        if (els.menuGrid) {
            els.menuGrid.addEventListener("click", function (e) {
                const target = e.target.closest("[data-action]");
                if (!target) return;

                const action = target.getAttribute("data-action");
                const itemId = target.getAttribute("data-id");
                const item = publishedItems.find(function (p) { return p.id === itemId; });
                if (!item) return;

                const sel = state.cardSelections[itemId];

                if (action === "select-unit") {
                    const nextUnit = target.getAttribute("data-unit");
                    const rule = getUnitRule(nextUnit);
                    sel.unit = nextUnit;
                    sel.qty = rule.defaultQty;
                    renderMenu();
                } else if (action === "qty-inc" || action === "qty-dec") {
                    const rule = getUnitRule(sel.unit);
                    const sign = action === "qty-inc" ? 1 : -1;
                    const nextQty = Math.round((sel.qty + sign * rule.step) * 100) / 100;
                    if (nextQty >= rule.min) {
                        sel.qty = nextQty;
                        const qtyEl = els.menuGrid.querySelector('[data-qty-display="' + itemId + '"]');
                        const totalEl = els.menuGrid.querySelector('[data-total-display="' + itemId + '"]');
                        const priceObj = getPriceEntry(item, sel.unit);
                        if (qtyEl) qtyEl.textContent = formatQty(sel.qty, sel.unit);
                        if (totalEl) totalEl.textContent = formatNPR(priceObj.price * sel.qty);
                    }
                } else if (action === "add-cart") {
                    addToCart(itemId);
                } else if (action === "order-wa") {
                    const msg = buildSingleItemWhatsAppMessage(item, sel.unit, sel.qty);
                    openWhatsAppWithMessage(msg);
                    showToast("Opening WhatsApp for " + item.name);
                }
            });
        }

        // Cart drawer open/close
        if (els.openCartBtn) els.openCartBtn.addEventListener("click", openCartDrawer);
        if (els.floatingCartBar) els.floatingCartBar.addEventListener("click", openCartDrawer);
        if (els.closeCartBtn) els.closeCartBtn.addEventListener("click", closeCartDrawer);
        if (els.cartBackdrop) els.cartBackdrop.addEventListener("click", closeCartDrawer);

        // Cart item buttons
        if (els.cartItemsContainer) {
            els.cartItemsContainer.addEventListener("click", function (e) {
                const btn = e.target.closest("[data-cart-action]");
                if (!btn) return;
                const action = btn.getAttribute("data-cart-action");
                const key = btn.getAttribute("data-key");

                if (action === "inc") updateCartQty(key, 1);
                else if (action === "dec") updateCartQty(key, -1);
                else if (action === "remove") removeFromCart(key);
            });
        }

        if (els.clearCartBtn) {
            els.clearCartBtn.addEventListener("click", clearCart);
        }

        if (els.checkoutWhatsappBtn) {
            els.checkoutWhatsappBtn.addEventListener("click", function () {
                if (state.cart.length === 0) return;
                const msg = buildCartWhatsAppMessage();
                openWhatsAppWithMessage(msg);
                showToast("Opening WhatsApp with your order");
            });
        }

        if (els.copyOrderBtn) {
            els.copyOrderBtn.addEventListener("click", function () {
                if (state.cart.length === 0) return;
                const msg = buildCartWhatsAppMessage();
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(msg).then(function () {
                        showToast("Order message copied!");
                    }).catch(function () {
                        showToast("Unable to copy automatically");
                    });
                } else {
                    const ta = document.createElement("textarea");
                    ta.value = msg;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand("copy");
                    document.body.removeChild(ta);
                    showToast("Order message copied!");
                }
            });
        }

        // Contact section WhatsApp button
        if (els.contactWhatsappBtn) {
            els.contactWhatsappBtn.addEventListener("click", function () {
                const msg = "Namaste " + BUSINESS_CONFIG.name + "! I would like to inquire about sweets / dairy pickup at Bhumahi, 12 Chok.";
                openWhatsAppWithMessage(msg);
            });
        }

        // Gallery Lightbox
        document.querySelectorAll(".gallery-trigger").forEach(function (trigger) {
            trigger.addEventListener("click", function () {
                const src = trigger.getAttribute("data-image");
                const caption = trigger.getAttribute("data-caption") || "";
                openLightbox(src, caption);
            });
        });

        if (els.lightboxClose) els.lightboxClose.addEventListener("click", closeLightbox);
        if (els.lightbox) {
            els.lightbox.addEventListener("click", function (e) {
                if (e.target === els.lightbox) closeLightbox();
            });
        }

        // Escape key closes modals
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                closeCartDrawer();
                closeLightbox();
                if (els.navMenu && els.navMenu.classList.contains("open")) {
                    els.navMenu.classList.remove("open");
                    if (els.navToggle) els.navToggle.setAttribute("aria-expanded", "false");
                }
            }
        });

        // Active navigation link highlighting on scroll
        const sections = document.querySelectorAll("main section[id]");
        if ("IntersectionObserver" in window && sections.length > 0) {
            const observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    els.navLinks.forEach(function (link) {
                        const href = link.getAttribute("href");
                        link.classList.toggle("active", href === "#" + id);
                    });
                });
            }, { rootMargin: "-35% 0px -55% 0px" });

            sections.forEach(function (sec) { observer.observe(sec); });
        }
    }

    // ==================== INITIALIZATION ====================

    function syncBusinessInfo() {
        if (els.contactWhatsappDisplay) {
            els.contactWhatsappDisplay.textContent = BUSINESS_CONFIG.whatsappDisplayPlaceholder;
        }
        if (els.footerWhatsappDisplay) {
            els.footerWhatsappDisplay.textContent = BUSINESS_CONFIG.whatsappDisplayPlaceholder;
        }
        if (els.cartWhatsappHint && !BUSINESS_CONFIG.isWhatsappPlaceholder) {
            els.cartWhatsappHint.hidden = true;
        }
        if (els.copyrightYear) {
            els.copyrightYear.textContent = String(new Date().getFullYear());
        }
    }

    function init() {
        syncBusinessInfo();
        renderFeatured();
        renderCategoryFilters();
        renderMenu();
        renderCart();
        bindEvents();
    }

    init();
})();
