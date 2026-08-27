/* =========================================================
   SMARTMART SUPER STORE
   COMPLETE APP.JS
   Vanilla JavaScript + DummyJSON REST API

   LOGIN
   Username: Asad
   Password: asad2321

   API
   GET    /products
   GET    /users
   POST   /products/add
   PUT    /products/:id
   PATCH  /products/:id
   DELETE /products/:id
   POST   /carts/add
========================================================= */

"use strict";


/* =========================================================
   API CONFIGURATION
========================================================= */

const API_BASE = "https://dummyjson.com";


/* =========================================================
   GLOBAL STATE
========================================================= */

let products = [];
let customers = [];
let cart = [];
let sales = [];
let apiLogs = [];

let currentUser = null;
let editingProductId = null;


/* =========================================================
   PAKISTAN REALISTIC PRODUCT PRICES
========================================================= */

const PAKISTAN_PRICES = {

    /* =========================
       BEAUTY
    ========================= */

    "Essence Mascara Lash Princess": 1299,
    "Eyeshadow Palette with Mirror": 2499,
    "Powder Canister": 899,
    "Red Lipstick": 699,
    "Red Nail Polish": 399,

    /* =========================
       FRAGRANCES
    ========================= */

    "Calvin Klein CK One": 8999,
    "Chanel Coco Noir Eau De": 28500,
    "Dior J'adore": 32000,
    "Dolce Shine Eau de": 14500,
    "Gucci Bloom Eau de": 28500,

    /* =========================
       FURNITURE
    ========================= */

    "Annibale Colombo Bed": 85000,
    "Annibale Colombo Sofa": 125000,
    "Bedside Table African Cherry": 18500,
    "Knives": 2499,
    "Wooden Bathroom Vanity": 45000,

    /* =========================
       GROCERIES
    ========================= */

    "Apple": 450,
    "Beef Steak": 2200,
    "Cat Food": 1250,
    "Chicken Meat": 780,
    "Cooking Oil": 650,
    "Cucumber": 180,
    "Dog Food": 1800,
    "Eggs": 360,
    "Fish Steak": 1600,
    "Green Bell Pepper": 300,
    "Green Chili Pepper": 220,
    "Honey Jar": 1450,
    "Ice Cream": 850,
    "Juice": 350,
    "Kiwi": 750,
    "Lemon": 280,
    "Milk": 280,
    "Mulberry": 850,
    "Nescafe Coffee": 1450,
    "Noodles": 180,
    "Olive Oil": 2200,
    "Onion": 180,
    "Orange": 450,
    "Papaya": 300,
    "Peach": 650,
    "Potato": 100,
    "Rice": 420,
    "Salt": 100,
    "Soy Sauce": 450,
    "Strawberry": 850,
    "Sugar": 190,
    "Tea": 1350,
    "Tomato": 350,
    "Tuna Fish": 950,
    "Water": 100,

    /* =========================
       CLOTHING
    ========================= */

    "Black Whiskers": 799,
    "Blue Frock": 2499,
    "Man Plaid Shirt": 2999,
    "Man Short Sleeve Shirt": 1899,
    "Men Check Shirt": 2499,
    "Nike Air Jordan 1 Red": 28000,
    "Nike Baseball Cap": 3499,
    "Sandals": 1999,
    "Sunglasses": 2499,
    "T-shirt": 1799,

    /* =========================
       ELECTRONICS
    ========================= */

    "Gigabyte Aorus": 85000,
    "Gaming Laptop": 185000,
    "iPhone": 285000,
    "MacBook": 350000,
    "Samsung Galaxy": 165000,
    "Smartphone": 85000,
    "Tablet": 55000,
    "TV": 125000,
    "Monitor": 45000,
    "Keyboard": 5500,
    "Mouse": 3500,
    "Headphones": 6500,
    "Laptop": 150000,

    /* =========================
       VEHICLES
    ========================= */

    "Bicycle": 35000,
    "Car": 4500000,
    "Motorcycle": 250000,
    "Truck": 8500000,

    /* =========================
       ACCESSORIES
    ========================= */

    "Handbag": 4500,
    "Wallet": 1800,
    "Watch": 6500,
    "Perfume": 4500,

    /* =========================
       PERSONAL CARE
    ========================= */

    "Shampoo": 650,
    "Soap": 180,
    "Toothpaste": 350,
    "Tissue": 450,
    "Detergent": 850
};


/* =========================================================
   GET REALISTIC PAKISTANI PRICE
========================================================= */

function getPakistanPrice(product) {

    const title =
        String(product?.title || "").trim();


    /* Exact product price */

    if (
        Object.prototype.hasOwnProperty.call(
            PAKISTAN_PRICES,
            title
        )
    ) {

        return PAKISTAN_PRICES[title];

    }


    const name =
        title.toLowerCase();


    /* =========================
       GROCERY KEYWORDS
    ========================= */

    if (name.includes("milk")) {
        return 280;
    }

    if (
        name.includes("rice") ||
        name.includes("basmati")
    ) {
        return 420;
    }

    if (name.includes("sugar")) {
        return 190;
    }

    if (name.includes("salt")) {
        return 100;
    }

    if (name.includes("oil")) {

        if (name.includes("olive")) {
            return 2200;
        }

        return 650;
    }

    if (name.includes("chicken")) {
        return 780;
    }

    if (name.includes("beef")) {
        return 2200;
    }

    if (name.includes("fish")) {
        return 1600;
    }

    if (name.includes("potato")) {
        return 100;
    }

    if (name.includes("onion")) {
        return 180;
    }

    if (name.includes("tomato")) {
        return 350;
    }

    if (name.includes("apple")) {
        return 450;
    }

    if (name.includes("orange")) {
        return 450;
    }

    if (name.includes("banana")) {
        return 220;
    }

    if (name.includes("lemon")) {
        return 280;
    }

    if (name.includes("egg")) {
        return 360;
    }


    /* =========================
       ELECTRONICS
    ========================= */

    if (
        name.includes("iphone") ||
        name.includes("smartphone")
    ) {
        return 85000;
    }

    if (name.includes("samsung")) {
        return 165000;
    }

    if (
        name.includes("laptop") ||
        name.includes("macbook")
    ) {
        return 150000;
    }

    if (name.includes("tablet")) {
        return 55000;
    }

    if (
        name.includes("monitor") ||
        name.includes("display")
    ) {
        return 45000;
    }

    if (name.includes("keyboard")) {
        return 5500;
    }

    if (name.includes("mouse")) {
        return 3500;
    }

    if (
        name.includes("headphone") ||
        name.includes("headset")
    ) {
        return 6500;
    }


    /* =========================
       CLOTHING
    ========================= */

    if (
        name.includes("shirt") ||
        name.includes("t-shirt")
    ) {
        return 2499;
    }

    if (
        name.includes("shoe") ||
        name.includes("sandal")
    ) {
        return 3999;
    }

    if (name.includes("cap")) {
        return 3499;
    }

    if (name.includes("sunglass")) {
        return 2499;
    }


    /* =========================
       PERSONAL CARE
    ========================= */

    if (name.includes("shampoo")) {
        return 650;
    }

    if (name.includes("soap")) {
        return 180;
    }

    if (name.includes("toothpaste")) {
        return 350;
    }

    if (name.includes("tissue")) {
        return 450;
    }


    /* =========================
       FRAGRANCE
    ========================= */

    if (
        name.includes("perfume") ||
        name.includes("fragrance") ||
        name.includes("eau de")
    ) {
        return 8500;
    }


    /* =========================
       CATEGORY FALLBACK
    ========================= */

    const category =
        String(product?.category || "")
            .toLowerCase();


    if (
        category.includes("grocer") ||
        category.includes("food")
    ) {
        return 500;
    }

    if (
        category.includes("beauty") ||
        category.includes("skin")
    ) {
        return 1500;
    }

    if (
        category.includes("fragrance") ||
        category.includes("perfume")
    ) {
        return 8500;
    }

    if (
        category.includes("smartphone") ||
        category.includes("mobile")
    ) {
        return 85000;
    }

    if (category.includes("laptop")) {
        return 150000;
    }

    if (category.includes("vehicle")) {
        return 250000;
    }

    if (
        category.includes("mens") ||
        category.includes("men")
    ) {
        return 2500;
    }

    if (
        category.includes("womens") ||
        category.includes("women")
    ) {
        return 3500;
    }


    return 999;
}


/* =========================================================
   DOM HELPER
========================================================= */

const $ = (id) => document.getElementById(id);


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(value) {

    if (
        value === null ||
        value === undefined
    ) {
        return "";
    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


/* =========================================================
   MONEY FORMAT
========================================================= */

function formatMoney(value) {

    return `Rs. ${Number(value || 0).toLocaleString(
        "en-PK",
        {
            maximumFractionDigits: 2
        }
    )}`;

}


/* =========================================================
   TOAST
========================================================= */

function showToast(
    message,
    type = "success"
) {

    const container =
        $("toastContainer");


    if (!container) {
        return;
    }


    const toast =
        document.createElement("div");


    toast.className =
        `toast ${type}`;


    toast.textContent =
        message;


    container.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.remove();

        },
        3000
    );

}


/* =========================================================
   API LOGGING
========================================================= */

function addApiLog(
    method,
    url,
    status,
    success = true
) {

    apiLogs.unshift({

        method,
        url,
        status,
        success,

        time:
            new Date().toISOString()

    });


    if (apiLogs.length > 100) {

        apiLogs =
            apiLogs.slice(0, 100);

    }


    localStorage.setItem(
        "smartmart_api_logs",
        JSON.stringify(apiLogs)
    );


    renderApiLogs();

}


/* =========================================================
   LOAD API LOGS
========================================================= */

function loadApiLogs() {

    try {

        apiLogs =
            JSON.parse(
                localStorage.getItem(
                    "smartmart_api_logs"
                ) || "[]"
            );

    } catch {

        apiLogs = [];

    }


    renderApiLogs();

}


/* =========================================================
   RENDER API LOGS
========================================================= */

function renderApiLogs() {

    const container =
        $("apiLog");


    if (!container) {
        return;
    }


    if (!apiLogs.length) {

        container.innerHTML = `

            <div class="no-log">

                <i class="fa-solid fa-terminal"></i>

                <p>
                    No API requests yet.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML =
        apiLogs.map(log => {

            const methodClass =
                String(
                    log.method
                ).toLowerCase();


            const time =
                new Date(
                    log.time
                ).toLocaleTimeString();


            return `

                <div class="log-item">

                    <span class="method ${methodClass}">
                        ${escapeHTML(log.method)}
                    </span>

                    <div class="log-url">
                        ${escapeHTML(log.url)}
                    </div>

                    <div class="log-time">
                        ${escapeHTML(
                            String(log.status)
                        )}
                        <br>
                        ${escapeHTML(time)}
                    </div>

                </div>

            `;

        }).join("");

}


/* =========================================================
   API REQUEST
========================================================= */

async function apiRequest(
    endpoint,
    options = {}
) {

    const method =
        String(
            options.method || "GET"
        ).toUpperCase();


    const url =
        `${API_BASE}${endpoint}`;


    try {

        const response =
            await fetch(
                url,
                {
                    ...options,

                    headers: {

                        "Content-Type":
                            "application/json",

                        ...(options.headers || {})

                    }
                }
            );


        let data = {};


        try {

            data =
                await response.json();

        } catch {

            data = {};

        }


        addApiLog(
            method,
            url,
            response.status,
            response.ok
        );


        if (!response.ok) {

            throw new Error(
                data.message ||
                `Request failed: ${response.status}`
            );

        }


        return data;

    } catch (error) {

        console.error(
            "API ERROR:",
            error
        );


        /*
           Avoid duplicate ERROR logs
        */

        const latest =
            apiLogs[0];


        if (
            !latest ||
            latest.url !== url ||
            latest.status !== "ERROR"
        ) {

            addApiLog(
                method,
                url,
                "ERROR",
                false
            );

        }


        throw error;

    }

}


/* =========================================================
   LOGIN SETUP
========================================================= */

function setupLogin() {

    const loginForm =
        $("loginForm");


    if (!loginForm) {
        return;
    }


    const passwordInput =
        $("password");


    const togglePassword =
        $("togglePassword");


    /* =========================
       PASSWORD TOGGLE
    ========================= */

    if (
        togglePassword &&
        passwordInput
    ) {

        togglePassword.addEventListener(
            "click",
            function () {

                if (
                    passwordInput.type ===
                    "password"
                ) {

                    passwordInput.type =
                        "text";


                    togglePassword.innerHTML =
                        `<i class="fa-solid fa-eye-slash"></i>`;

                } else {

                    passwordInput.type =
                        "password";


                    togglePassword.innerHTML =
                        `<i class="fa-solid fa-eye"></i>`;

                }

            }
        );

    }


    /* =========================
       LOGIN SUBMIT
    ========================= */

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const username =
                $("username")?.value
                    .trim();


            const password =
                $("password")?.value
                    .trim();


            const message =
                $("loginMessage");


            if (
                !username ||
                !password
            ) {

                if (message) {

                    message.textContent =
                        "Please enter username and password.";

                }


                return;

            }


            /*
               LOGIN CREDENTIALS

               Username: Asad
               Password: asad2321
            */

            if (
                username === "Asad" &&
                password === "asad2321"
            ) {

                currentUser = {

                    id: 1,

                    username: "Asad",

                    firstName: "Asad",

                    lastName: "Admin",

                    image:
                        "https://dummyjson.com/icon/Asad/128"

                };


                localStorage.setItem(
                    "smartmart_user",
                    JSON.stringify(
                        currentUser
                    )
                );


                if (message) {
                    message.textContent = "";
                }


                showApp();


                showToast(
                    "Login successful!"
                );

            } else {

                if (message) {

                    message.textContent =
                        "Invalid username or password.";

                }


                showToast(
                    "Wrong login details.",
                    "error"
                );

            }

        }
    );

}


/* =========================================================
   SESSION CHECK
========================================================= */

function checkSession() {

    try {

        const savedUser =
            localStorage.getItem(
                "smartmart_user"
            );


        if (savedUser) {

            currentUser =
                JSON.parse(
                    savedUser
                );


            showApp();

        } else {

            showLogin();

        }

    } catch {

        localStorage.removeItem(
            "smartmart_user"
        );


        showLogin();

    }

}


/* =========================================================
   SHOW LOGIN
========================================================= */

function showLogin() {

    $("loginScreen")
        ?.classList
        .remove("hidden");


    $("app")
        ?.classList
        .add("hidden");

}


/* =========================================================
   SHOW APPLICATION
========================================================= */

function showApp() {

    $("loginScreen")
        ?.classList
        .add("hidden");


    $("app")
        ?.classList
        .remove("hidden");


    updateUserUI();


    loadDashboardData();

}


/* =========================================================
   UPDATE USER UI
========================================================= */

function updateUserUI() {

    if (!currentUser) {
        return;
    }


    const name =
        currentUser.firstName ||
        currentUser.username ||
        "Admin";


    if ($("userName")) {

        $("userName").textContent =
            name;

    }


    if (
        $("userImage") &&
        currentUser.image
    ) {

        $("userImage").src =
            currentUser.image;

    }

}


/* =========================================================
   LOGOUT
========================================================= */

function setupLogout() {

    const button =
        $("logoutBtn");


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            currentUser = null;

            localStorage.removeItem(
                "smartmart_user"
            );


            cart = [];


            showLogin();


            showToast(
                "You have been logged out."
            );

        }
    );

}


/* =========================================================
   NAVIGATION
========================================================= */

function setupNavigation() {

    const navItems =
        document.querySelectorAll(
            ".nav-item"
        );


    navItems.forEach(
        button => {

            button.addEventListener(
                "click",
                function () {

                    const page =
                        button.dataset.page;


                    if (!page) {
                        return;
                    }


                    switchPage(page);


                    if (
                        window.innerWidth <=
                        800
                    ) {

                        closeSidebar();

                    }

                }
            );

        }
    );


    document
        .querySelectorAll(
            "[data-page-btn]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    function () {

                        const page =
                            button.dataset.pageBtn;


                        if (page) {

                            switchPage(
                                page
                            );

                        }

                    }
                );

            }
        );

}


/* =========================================================
   SWITCH PAGE
========================================================= */

function switchPage(pageName) {

    if (!pageName) {
        return;
    }


    document
        .querySelectorAll(".page")
        .forEach(
            page => {

                page.classList.add(
                    "hidden"
                );

            }
        );


    const target =
        $(`${pageName}Page`);


    if (target) {

        target.classList.remove(
            "hidden"
        );

    }


    document
        .querySelectorAll(
            ".nav-item"
        )
        .forEach(
            item => {

                item.classList.toggle(
                    "active",
                    item.dataset.page ===
                    pageName
                );

            }
        );


    const titles = {

        dashboard: [
            "Dashboard",
            "Welcome back to SmartMart"
        ],

        products: [
            "Products",
            "Manage your store inventory"
        ],

        billing: [
            "Billing / POS",
            "Create and complete customer sales"
        ],

        customers: [
            "Customers",
            "Customer records and contact information"
        ],

        sales: [
            "Sales",
            "View completed transactions"
        ],

        api: [
            "API Activity",
            "Monitor REST API requests"
        ]

    };


    if (
        titles[pageName] &&
        $("pageTitle") &&
        $("pageSubtitle")
    ) {

        $("pageTitle").textContent =
            titles[pageName][0];


        $("pageSubtitle").textContent =
            titles[pageName][1];

    }


    switch (pageName) {

        case "dashboard":

            updateDashboard();

            renderRecentProducts();

            break;


        case "products":

            renderProducts();

            break;


        case "billing":

            renderBillingProducts();

            renderCart();

            break;


        case "customers":

            renderCustomers();

            break;


        case "sales":

            renderSales();

            break;


        case "api":

            renderApiLogs();

            break;

    }

}


/* =========================================================
   MOBILE SIDEBAR
========================================================= */

function setupMobileMenu() {

    const button =
        $("mobileMenuBtn");


    const sidebar =
        document.querySelector(
            ".sidebar"
        );


    if (
        !button ||
        !sidebar
    ) {

        console.warn(
            "Mobile menu button or sidebar not found."
        );


        return;
    }


    /* =========================
       BUTTON
    ========================= */

    button.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            event.stopPropagation();


            sidebar.classList.toggle(
                "mobile-open"
            );

        }
    );


    /* =========================
       SIDEBAR CLICK
    ========================= */

    sidebar.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

        }
    );


    /* =========================
       OUTSIDE CLICK
    ========================= */

    document.addEventListener(
        "click",
        function (event) {

            if (
                window.innerWidth <= 800 &&
                sidebar.classList.contains(
                    "mobile-open"
                )
            ) {

                if (
                    !sidebar.contains(
                        event.target
                    ) &&
                    !button.contains(
                        event.target
                    )
                ) {

                    closeSidebar();

                }

            }

        }
    );


    /* =========================
       ESCAPE
    ========================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key ===
                "Escape"
            ) {

                closeSidebar();

            }

        }
    );


    /* =========================
       RESIZE
    ========================= */

    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 800
            ) {

                closeSidebar();

            }

        }
    );

}


/* =========================================================
   CLOSE SIDEBAR
========================================================= */

function closeSidebar() {

    const sidebar =
        document.querySelector(
            ".sidebar"
        );


    if (!sidebar) {
        return;
    }


    sidebar.classList.remove(
        "mobile-open"
    );

}


/* =========================================================
   DASHBOARD DATA
========================================================= */

async function loadDashboardData() {

    await Promise.all([
        loadProducts(),
        loadCustomers()
    ]);


    updateDashboard();

    renderRecentProducts();

    populateCategoryFilter();

    renderBillingProducts();

    renderCustomers();

    renderSales();

}


/* =========================================================
   PRODUCTS GET
========================================================= */

async function loadProducts() {

    const loading =
        $("productsLoading");


    if (loading) {

        loading.style.display =
            "block";

    }


    try {

        const data =
            await apiRequest(
                "/products?limit=30&skip=0"
            );


        products =
            (data.products || [])
                .map(
                    product => ({

                        ...product,

                        /*
                           Replace DummyJSON USD
                           price with realistic PKR
                        */

                        price:
                            getPakistanPrice(
                                product
                            )

                    })
                );


        renderProducts();

        updateDashboard();

        renderRecentProducts();

        populateCategoryFilter();

        renderBillingProducts();


    } catch (error) {

        console.error(error);


        showToast(
            "Could not load products.",
            "error"
        );


        products = [];

    } finally {

        if (loading) {

            loading.style.display =
                "none";

        }

    }

}


/* =========================================================
   CUSTOMERS GET
========================================================= */

async function loadCustomers() {

    try {

        const data =
            await apiRequest(
                "/users?limit=30"
            );


        customers =
            data.users || [];


        renderCustomers();


    } catch (error) {

        console.error(error);


        showToast(
            "Could not load customers.",
            "error"
        );


        customers = [];

    }

}


/* =========================================================
   DASHBOARD STATS
========================================================= */

function updateDashboard() {

    const totalProducts =
        products.length;


    const storeValue =
        products.reduce(
            (
                sum,
                product
            ) => {

                return (
                    sum +
                    (
                        Number(
                            product.price
                        ) || 0
                    ) *
                    (
                        Number(
                            product.stock
                        ) || 0
                    )
                );

            },
            0
        );


    const lowStock =
        products.filter(
            product =>
                Number(
                    product.stock
                ) <= 10
        ).length;


    const categories =
        new Set(
            products.map(
                product =>
                    product.category
            )
        ).size;


    if ($("totalProducts")) {

        $("totalProducts").textContent =
            totalProducts;

    }


    if ($("storeValue")) {

        $("storeValue").textContent =
            formatMoney(
                storeValue
            );

    }


    if ($("lowStock")) {

        $("lowStock").textContent =
            lowStock;

    }


    if ($("categoryCount")) {

        $("categoryCount").textContent =
            categories;

    }

}


/* =========================================================
   RECENT PRODUCTS
========================================================= */

function renderRecentProducts() {

    const container =
        $("recentProducts");


    if (!container) {
        return;
    }


    if (!products.length) {

        container.innerHTML = `

            <div class="no-log">
                No products available.
            </div>

        `;

        return;
    }


    container.innerHTML =
        products
            .slice(0, 5)
            .map(
                product => `

                    <div class="recent-item">

                        <div class="recent-product">

                            <img
                                src="${escapeHTML(
                                    product.thumbnail || ""
                                )}"
                                alt=""
                            >

                            <div>

                                <strong>
                                    ${escapeHTML(
                                        product.title
                                    )}
                                </strong>

                                <small>
                                    ${escapeHTML(
                                        product.category || ""
                                    )}
                                </small>

                            </div>

                        </div>

                        <div class="recent-price">
                            ${formatMoney(
                                product.price
                            )}
                        </div>

                    </div>

                `
            )
            .join("");

}


/* =========================================================
   CATEGORY FILTER
========================================================= */

function populateCategoryFilter() {

    const select =
        $("categoryFilter");


    if (!select) {
        return;
    }


    const current =
        select.value;


    const categories =
        [
            ...new Set(
                products
                    .map(
                        product =>
                            product.category
                    )
                    .filter(Boolean)
            )
        ]
        .sort();


    select.innerHTML = `

        <option value="">
            All Categories
        </option>

        ${
            categories
                .map(
                    category => `

                        <option
                            value="${escapeHTML(
                                category
                            )}"
                        >
                            ${escapeHTML(
                                category
                            )}
                        </option>

                    `
                )
                .join("")
        }

    `;


    select.value =
        current;

}


/* =========================================================
   PRODUCTS TABLE
========================================================= */

function renderProducts() {

    const tbody =
        $("productsTable");


    if (!tbody) {
        return;
    }


    const search =
        (
            $("productSearch")?.value ||
            ""
        )
        .toLowerCase()
        .trim();


    const category =
        $("categoryFilter")?.value ||
        "";


    const filtered =
        products.filter(
            product => {

                const title =
                    String(
                        product.title || ""
                    )
                    .toLowerCase();


                const productCategory =
                    String(
                        product.category || ""
                    )
                    .toLowerCase();


                const matchesSearch =
                    !search ||
                    title.includes(search) ||
                    productCategory.includes(search);


                const matchesCategory =
                    !category ||
                    product.category === category;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            }
        );


    if (!filtered.length) {

        tbody.innerHTML = `

            <tr>

                <td colspan="6">

                    <div class="loading">
                        No products found.
                    </div>

                </td>

            </tr>

        `;

        return;
    }


    tbody.innerHTML =
        filtered
            .map(
                product => {

                    const stock =
                        Number(
                            product.stock
                        ) || 0;


                    const stockClass =
                        stock <= 10
                            ? "low"
                            : "";


                    const rating =
                        Number(
                            product.rating || 0
                        ).toFixed(1);


                    return `

                        <tr>

                            <td>

                                <div class="product-cell">

                                    <img
                                        src="${escapeHTML(
                                            product.thumbnail || ""
                                        )}"
                                        alt=""
                                    >

                                    <div>

                                        <strong>
                                            ${escapeHTML(
                                                product.title
                                            )}
                                        </strong>

                                        <small>
                                            #${escapeHTML(
                                                product.id
                                            )}
                                        </small>

                                    </div>

                                </div>

                            </td>


                            <td>
                                ${escapeHTML(
                                    product.category || "-"
                                )}
                            </td>


                            <td>

                                <strong>
                                    ${formatMoney(
                                        product.price
                                    )}
                                </strong>

                            </td>


                            <td>

                                <span
                                    class="stock ${stockClass}"
                                >
                                    ${stock}
                                </span>

                            </td>


                            <td>
                                ⭐ ${rating}
                            </td>


                            <td>

                                <div class="action-buttons">

                                    <button
                                        class="action-btn edit"
                                        onclick="editProduct(${product.id})"
                                        title="Edit"
                                    >
                                        <i class="fa-solid fa-pen"></i>
                                    </button>


                                    <button
                                        class="action-btn delete"
                                        onclick="deleteProduct(${product.id})"
                                        title="Delete"
                                    >
                                        <i class="fa-solid fa-trash"></i>
                                    </button>

                                </div>

                            </td>

                        </tr>

                    `;

                }
            )
            .join("");

}


/* =========================================================
   PRODUCT SEARCH
========================================================= */

function setupProductSearch() {

    $("productSearch")
        ?.addEventListener(
            "input",
            renderProducts
        );


    $("categoryFilter")
        ?.addEventListener(
            "change",
            renderProducts
        );


    $("refreshProducts")
        ?.addEventListener(
            "click",
            async function () {

                await loadProducts();


                showToast(
                    "Products refreshed."
                );

            }
        );

}


/* =========================================================
   PRODUCT MODAL
========================================================= */

function setupProductModal() {

    $("openAddProduct")
        ?.addEventListener(
            "click",
            openAddProductModal
        );


    $("closeProductModal")
        ?.addEventListener(
            "click",
            closeProductModal
        );


    $("cancelProduct")
        ?.addEventListener(
            "click",
            closeProductModal
        );


    $("productModal")
        ?.addEventListener(
            "click",
            function (event) {

                if (
                    event.target.id ===
                    "productModal"
                ) {

                    closeProductModal();

                }

            }
        );


    $("productForm")
        ?.addEventListener(
            "submit",
            saveProduct
        );

}


/* =========================================================
   OPEN ADD PRODUCT
========================================================= */

function openAddProductModal() {

    editingProductId = null;


    if ($("modalTitle")) {

        $("modalTitle").textContent =
            "Add Product";

    }


    if ($("saveProductText")) {

        $("saveProductText").textContent =
            "Save Product";

    }


    if ($("editProductId")) {

        $("editProductId").value =
            "";

    }


    $("productForm")
        ?.reset();


    $("productModal")
        ?.classList
        .remove("hidden");

}


/* =========================================================
   OPEN EDIT PRODUCT
========================================================= */

function openEditProductModal(product) {

    editingProductId =
        product.id;


    if ($("modalTitle")) {

        $("modalTitle").textContent =
            "Edit Product";

    }


    if ($("saveProductText")) {

        $("saveProductText").textContent =
            "Update Product";

    }


    if ($("editProductId")) {

        $("editProductId").value =
            product.id;

    }


    if ($("productTitle")) {

        $("productTitle").value =
            product.title || "";

    }


    if ($("productCategory")) {

        $("productCategory").value =
            product.category ||
            "groceries";

    }


    if ($("productPrice")) {

        $("productPrice").value =
            product.price || 0;

    }


    if ($("productStock")) {

        $("productStock").value =
            product.stock || 0;

    }


    if ($("productDescription")) {

        $("productDescription").value =
            product.description || "";

    }


    $("productModal")
        ?.classList
        .remove("hidden");

}


/* =========================================================
   CLOSE PRODUCT MODAL
========================================================= */

function closeProductModal() {

    $("productModal")
        ?.classList
        .add("hidden");


    editingProductId = null;

}


/* =========================================================
   SAVE PRODUCT
   POST / PUT
========================================================= */

async function saveProduct(event) {

    event.preventDefault();


    const title =
        $("productTitle")
            ?.value
            .trim() || "";


    const category =
        $("productCategory")
            ?.value ||
        "groceries";


    const price =
        Number(
            $("productPrice")
                ?.value || 0
        );


    const stock =
        Number(
            $("productStock")
                ?.value || 0
        );


    const description =
        $("productDescription")
            ?.value
            .trim() || "";


    if (!title) {

        showToast(
            "Product name is required.",
            "error"
        );


        return;
    }


    if (price < 0) {

        showToast(
            "Price cannot be negative.",
            "error"
        );


        return;
    }


    if (stock < 0) {

        showToast(
            "Stock cannot be negative.",
            "error"
        );


        return;
    }


    const productData = {

        title,

        category,

        price,

        stock,

        description

    };


    try {

        /* =========================
           PUT EXISTING PRODUCT
        ========================= */

        if (editingProductId) {

            const updated =
                await apiRequest(
                    `/products/${editingProductId}`,
                    {

                        method: "PUT",

                        body:
                            JSON.stringify(
                                productData
                            )

                    }
                );


            const index =
                products.findIndex(
                    product =>
                        product.id ===
                        editingProductId
                );


            if (index !== -1) {

                products[index] = {

                    ...products[index],

                    ...productData,

                    ...updated,

                    price:
                        Number(
                            productData.price
                        )

                };

            }


            showToast(
                "Product updated successfully."
            );


        } else {

            /* =========================
               POST NEW PRODUCT
            ========================= */

            const created =
                await apiRequest(
                    "/products/add",
                    {

                        method: "POST",

                        body:
                            JSON.stringify({

                                ...productData,

                                userId:
                                    currentUser?.id ||
                                    1

                            })

                    }
                );


            products.unshift({

                ...created,

                price

            });


            showToast(
                "Product created successfully."
            );

        }


        closeProductModal();


        updateDashboard();

        renderProducts();

        renderRecentProducts();

        populateCategoryFilter();

        renderBillingProducts();


    } catch (error) {

        console.error(error);


        showToast(
            "Could not save product.",
            "error"
        );

    }

}


/* =========================================================
   EDIT PRODUCT GLOBAL
========================================================= */

window.editProduct =
    function (id) {

        const product =
            products.find(
                item =>
                    item.id === id
            );


        if (!product) {

            showToast(
                "Product not found.",
                "error"
            );


            return;
        }


        openEditProductModal(
            product
        );

    };


/* =========================================================
   PATCH PRODUCT
   Optional direct PATCH function
========================================================= */

window.patchProduct =
    async function (
        id,
        changes = {}
    ) {

        const product =
            products.find(
                item =>
                    item.id === id
            );


        if (!product) {

            showToast(
                "Product not found.",
                "error"
            );


            return;
        }


        try {

            const updated =
                await apiRequest(
                    `/products/${id}`,
                    {

                        method: "PATCH",

                        body:
                            JSON.stringify(
                                changes
                            )

                    }
                );


            const index =
                products.findIndex(
                    item =>
                        item.id === id
                );


            if (index !== -1) {

                products[index] = {

                    ...products[index],

                    ...changes,

                    ...updated

                };

            }


            renderProducts();

            renderBillingProducts();

            renderRecentProducts();

            updateDashboard();


            showToast(
                "Product patched successfully."
            );


            return updated;

        } catch (error) {

            console.error(error);


            showToast(
                "PATCH request failed.",
                "error"
            );

        }

    };


/* =========================================================
   DELETE PRODUCT
========================================================= */

window.deleteProduct =
    async function (id) {

        const product =
            products.find(
                item =>
                    item.id === id
            );


        if (!product) {
            return;
        }


        const confirmed =
            confirm(
                `Delete "${product.title}"?`
            );


        if (!confirmed) {
            return;
        }


        try {

            await apiRequest(
                `/products/${id}`,
                {
                    method: "DELETE"
                }
            );


            products =
                products.filter(
                    item =>
                        item.id !== id
                );


            cart =
                cart.filter(
                    item =>
                        item.id !== id
                );


            updateDashboard();

            renderProducts();

            renderRecentProducts();

            renderBillingProducts();

            renderCart();

            populateCategoryFilter();


            showToast(
                "Product deleted successfully."
            );


        } catch (error) {

            console.error(error);


            showToast(
                "Could not delete product.",
                "error"
            );

        }

    };


/* =========================================================
   BILLING PRODUCTS
========================================================= */

function renderBillingProducts() {

    const container =
        $("billingProducts");


    if (!container) {
        return;
    }


    if (!products.length) {

        container.innerHTML = `

            <div class="loading">
                No products available.
            </div>

        `;

        return;
    }


    container.innerHTML =
        products
            .slice(0, 30)
            .map(
                product => `

                    <div
                        class="billing-product"
                        onclick="addToCart(${product.id})"
                    >

                        <img
                            src="${escapeHTML(
                                product.thumbnail || ""
                            )}"
                            alt=""
                        >

                        <h4>
                            ${escapeHTML(
                                product.title
                            )}
                        </h4>

                        <p>
                            ${formatMoney(
                                product.price
                            )}
                        </p>

                        <small>
                            Stock:
                            ${Number(
                                product.stock
                            ) || 0}
                        </small>

                    </div>

                `
            )
            .join("");

}


/* =========================================================
   ADD TO CART
========================================================= */

window.addToCart =
    function (id) {

        const product =
            products.find(
                item =>
                    item.id === id
            );


        if (!product) {
            return;
        }


        const stock =
            Number(
                product.stock
            ) || 0;


        if (stock <= 0) {

            showToast(
                "This product is out of stock.",
                "error"
            );


            return;
        }


        const existing =
            cart.find(
                item =>
                    item.id === id
            );


        if (existing) {

            if (
                existing.quantity >=
                stock
            ) {

                showToast(
                    "Maximum available stock reached.",
                    "error"
                );


                return;
            }


            existing.quantity++;

        } else {

            cart.push({

                id:
                    product.id,

                title:
                    product.title,

                price:
                    Number(
                        product.price
                    ) || 0,

                quantity: 1

            });

        }


        renderCart();


        showToast(
            `${product.title} added to cart.`
        );

    };


/* =========================================================
   RENDER CART
========================================================= */

function renderCart() {

    const container =
        $("cartItems");


    if (!container) {
        return;
    }


    if (!cart.length) {

        container.innerHTML = `

            <div class="cart-empty">

                <i class="fa-solid fa-cart-shopping"></i>

                <p>
                    Your cart is empty
                </p>

            </div>

        `;


        updateBillSummary();


        return;
    }


    container.innerHTML =
        cart
            .map(
                item => `

                    <div class="cart-item">

                        <div>

                            <strong>
                                ${escapeHTML(
                                    item.title
                                )}
                            </strong>

                            <small>
                                ${formatMoney(
                                    item.price
                                )}
                                × ${item.quantity}
                            </small>

                        </div>


                        <div class="cart-controls">

                            <button
                                type="button"
                                onclick="changeCartQuantity(
                                    ${item.id},
                                    -1
                                )"
                            >
                                −
                            </button>


                            <strong>
                                ${item.quantity}
                            </strong>


                            <button
                                type="button"
                                onclick="changeCartQuantity(
                                    ${item.id},
                                    1
                                )"
                            >
                                +
                            </button>


                            <strong>
                                ${formatMoney(
                                    item.price *
                                    item.quantity
                                )}
                            </strong>

                        </div>

                    </div>

                `
            )
            .join("");


    updateBillSummary();

}


/* =========================================================
   CHANGE CART QUANTITY
========================================================= */

window.changeCartQuantity =
    function (
        id,
        change
    ) {

        const item =
            cart.find(
                product =>
                    product.id === id
            );


        if (!item) {
            return;
        }


        const product =
            products.find(
                product =>
                    product.id === id
            );


        if (!product) {
            return;
        }


        const newQuantity =
            item.quantity +
            change;


        if (
            newQuantity <= 0
        ) {

            cart =
                cart.filter(
                    product =>
                        product.id !== id
                );

        } else if (
            newQuantity >
            Number(
                product.stock
            )
        ) {

            showToast(
                "Not enough stock available.",
                "error"
            );


            return;

        } else {

            item.quantity =
                newQuantity;

        }


        renderCart();

    };


/* =========================================================
   BILL SUMMARY
========================================================= */

function updateBillSummary() {

    const subtotal =
        cart.reduce(
            (
                sum,
                item
            ) =>
                sum +
                (
                    item.price *
                    item.quantity
                ),
            0
        );


    let discount =
        Number(
            $("discount")
                ?.value || 0
        );


    if (discount < 0) {
        discount = 0;
    }


    if (discount > subtotal) {
        discount = subtotal;
    }


    const total =
        Math.max(
            0,
            subtotal - discount
        );


    if ($("billSubtotal")) {

        $("billSubtotal").textContent =
            formatMoney(
                subtotal
            );

    }


    if ($("billTotal")) {

        $("billTotal").textContent =
            formatMoney(
                total
            );

    }

}


/* =========================================================
   DISCOUNT
========================================================= */

function setupDiscount() {

    $("discount")
        ?.addEventListener(
            "input",
            updateBillSummary
        );

}


/* =========================================================
   COMPLETE SALE
========================================================= */

function setupCompleteSale() {

    $("completeSale")
        ?.addEventListener(
            "click",
            completeSale
        );

}


/* =========================================================
   COMPLETE SALE
========================================================= */

async function completeSale() {

    if (!cart.length) {

        showToast(
            "Please add products to the cart.",
            "error"
        );


        return;
    }


    const subtotal =
        cart.reduce(
            (
                sum,
                item
            ) =>
                sum +
                (
                    item.price *
                    item.quantity
                ),
            0
        );


    const discount =
        Math.min(
            Math.max(
                Number(
                    $("discount")
                        ?.value || 0
                ),
                0
            ),
            subtotal
        );


    const total =
        subtotal -
        discount;


    const invoice =
        generateInvoiceNumber();


    const saleData = {

        invoice,

        items:
            cart.map(
                item => ({

                    productId:
                        item.id,

                    title:
                        item.title,

                    quantity:
                        item.quantity,

                    price:
                        item.price

                })
            ),

        subtotal,

        discount,

        total,

        date:
            new Date()
                .toISOString(),

        userId:
            currentUser?.id ||
            1

    };


    try {

        /*
           POST SALE TO DUMMYJSON
        */

        await apiRequest(
            "/carts/add",
            {

                method: "POST",

                body:
                    JSON.stringify({

                        userId:
                            currentUser?.id ||
                            1,

                        products:
                            cart.map(
                                item => ({

                                    id:
                                        item.id,

                                    quantity:
                                        item.quantity

                                })
                            )

                    })

            }
        );


        /* =========================
           SAVE SALE LOCALLY
        ========================= */

        sales.unshift(
            saleData
        );


        localStorage.setItem(
            "smartmart_sales",
            JSON.stringify(
                sales
            )
        );


        /* =========================
           UPDATE STOCK LOCALLY
        ========================= */

        cart.forEach(
            item => {

                const product =
                    products.find(
                        product =>
                            product.id ===
                            item.id
                    );


                if (product) {

                    product.stock =
                        Math.max(
                            0,
                            Number(
                                product.stock
                            ) -
                            item.quantity
                        );

                }

            }
        );


        /* =========================
           CLEAR CART
        ========================= */

        cart = [];


        if ($("discount")) {

            $("discount").value =
                0;

        }


        renderCart();

        renderProducts();

        renderBillingProducts();

        updateDashboard();

        renderSales();


        if ($("invoiceNumber")) {

            $("invoiceNumber")
                .textContent =
                invoice;

        }


        showToast(
            `Sale ${invoice} completed successfully.`
        );


    } catch (error) {

        console.error(error);


        showToast(
            "Could not complete sale.",
            "error"
        );

    }

}


/* =========================================================
   GENERATE INVOICE
========================================================= */

function generateInvoiceNumber() {

    const random =
        Math.floor(
            1000 +
            Math.random() *
            9000
        );


    return (
        `INV-${Date.now()
            .toString()
            .slice(-6)}-${random}`
    );

}


/* =========================================================
   UPDATE INVOICE NUMBER
========================================================= */

function updateInvoiceNumber() {

    if ($("invoiceNumber")) {

        $("invoiceNumber")
            .textContent =
            generateInvoiceNumber();

    }

}


/* =========================================================
   LOAD SALES
========================================================= */

function loadSales() {

    try {

        sales =
            JSON.parse(
                localStorage.getItem(
                    "smartmart_sales"
                ) || "[]"
            );

    } catch {

        sales = [];

    }


    renderSales();

}


/* =========================================================
   RENDER SALES
========================================================= */

function renderSales() {

    const tbody =
        $("salesTable");


    if (!tbody) {
        return;
    }


    if (!sales.length) {

        tbody.innerHTML = `

            <tr>

                <td colspan="5">

                    <div class="loading">
                        No sales completed yet.
                    </div>

                </td>

            </tr>

        `;


        return;
    }


    tbody.innerHTML =
        sales
            .map(
                sale => {

                    const date =
                        new Date(
                            sale.date
                        )
                        .toLocaleString();


                    const itemCount =
                        (sale.items || [])
                            .reduce(
                                (
                                    sum,
                                    item
                                ) =>
                                    sum +
                                    (
                                        Number(
                                            item.quantity
                                        ) || 0
                                    ),
                                0
                            );


                    return `

                        <tr>

                            <td>
                                <strong>
                                    ${escapeHTML(
                                        sale.invoice
                                    )}
                                </strong>
                            </td>


                            <td>
                                ${escapeHTML(
                                    date
                                )}
                            </td>


                            <td>
                                ${itemCount}
                            </td>


                            <td>
                                ${formatMoney(
                                    sale.discount
                                )}
                            </td>


                            <td>
                                <strong>
                                    ${formatMoney(
                                        sale.total
                                    )}
                                </strong>
                            </td>

                        </tr>

                    `;

                }
            )
            .join("");

}


/* =========================================================
   CUSTOMERS
========================================================= */

function renderCustomers() {

    const tbody =
        $("customersTable");


    if (!tbody) {
        return;
    }


    const search =
        (
            $("customerSearch")
                ?.value || ""
        )
        .toLowerCase()
        .trim();


    const filtered =
        customers.filter(
            customer => {

                const fullName =
                    `${customer.firstName || ""} ${customer.lastName || ""}`
                        .toLowerCase();


                return (

                    !search ||

                    fullName.includes(
                        search
                    ) ||

                    String(
                        customer.email ||
                        ""
                    )
                    .toLowerCase()
                    .includes(
                        search
                    ) ||

                    String(
                        customer.phone ||
                        ""
                    )
                    .toLowerCase()
                    .includes(
                        search
                    )

                );

            }
        );


    if (!filtered.length) {

        tbody.innerHTML = `

            <tr>

                <td colspan="5">

                    <div class="loading">
                        No customers found.
                    </div>

                </td>

            </tr>

        `;


        return;
    }


    tbody.innerHTML =
        filtered
            .map(
                customer => {

                    const name =
                        `${customer.firstName || ""} ${customer.lastName || ""}`;


                    return `

                        <tr>

                            <td>

                                <div class="product-cell">

                                    <img
                                        src="${escapeHTML(
                                            customer.image || ""
                                        )}"
                                        alt=""
                                    >

                                    <div>

                                        <strong>
                                            ${escapeHTML(
                                                name
                                            )}
                                        </strong>

                                        <small>
                                            #${escapeHTML(
                                                customer.id
                                            )}
                                        </small>

                                    </div>

                                </div>

                            </td>


                            <td>
                                ${escapeHTML(
                                    customer.email ||
                                    "-"
                                )}
                            </td>


                            <td>
                                ${escapeHTML(
                                    customer.phone ||
                                    "-"
                                )}
                            </td>


                            <td>
                                ${escapeHTML(
                                    customer.age ||
                                    "-"
                                )}
                            </td>


                            <td>
                                ${escapeHTML(
                                    customer.gender ||
                                    "-"
                                )}
                            </td>

                        </tr>

                    `;

                }
            )
            .join("");

}


/* =========================================================
   CUSTOMER SEARCH
========================================================= */

function setupCustomerSearch() {

    $("customerSearch")
        ?.addEventListener(
            "input",
            renderCustomers
        );

}


/* =========================================================
   CLEAR API LOG
========================================================= */

function setupApiLog() {

    $("clearApiLog")
        ?.addEventListener(
            "click",
            function () {

                apiLogs = [];


                localStorage.removeItem(
                    "smartmart_api_logs"
                );


                renderApiLogs();


                showToast(
                    "API activity log cleared."
                );

            }
        );

}


/* =========================================================
   KEYBOARD EVENTS
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        /*
           ESC = Product modal close
        */

        if (
            event.key === "Escape" &&
            !$("productModal")
                ?.classList
                .contains("hidden")
        ) {

            closeProductModal();

        }

    }
);


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "SmartMart application starting..."
        );


        /* API logs */

        loadApiLogs();


        /* Sales */

        loadSales();


        /* Login */

        setupLogin();


        /* Logout */

        setupLogout();


        /* Navigation */

        setupNavigation();


        /* Mobile sidebar */

        setupMobileMenu();


        /* Product search */

        setupProductSearch();


        /* Product modal */

        setupProductModal();


        /* Discount */

        setupDiscount();


        /* Complete sale */

        setupCompleteSale();


        /* Customer search */

        setupCustomerSearch();


        /* API log */

        setupApiLog();


        /* Invoice */

        updateInvoiceNumber();


        /* Session */

        checkSession();

    }
);