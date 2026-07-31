document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector("header");

    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("scrolled", window.scrollY > 40);
        });
    }

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    const overlay = document.getElementById("menuOverlay");

    function closeMenu() {
        menuToggle.classList.remove("active");
        navbar.classList.remove("active");
        overlay.classList.remove("active");
        document.body.classList.remove("menu-open");
    }

    if (menuToggle && navbar && overlay) {

        menuToggle.addEventListener("click", () => {

            menuToggle.classList.toggle("active");
            navbar.classList.toggle("active");
            overlay.classList.toggle("active");
            document.body.classList.toggle("menu-open");

        });

        overlay.addEventListener("click", closeMenu);

        navbar.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 992) {
                closeMenu();
            }
        });

    }

});
   
 /*=========================================
      COINGECKO LIVE API
=========================================*/

async function loadCryptoMarket() {

    try {

        const response = await fetch(
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false"
        );

        const data = await response.json();

        const rows = document.querySelectorAll(".market-row");

        data.forEach((coin, index) => {

            if (!rows[index]) return;

            rows[index].querySelector("img").src = coin.image;

            rows[index].querySelector("h3").textContent =
                coin.name;

            rows[index].querySelector("p").textContent =
                coin.symbol.toUpperCase();

            rows[index].children[1].textContent =
                "$" + coin.current_price.toLocaleString();
                const change = coin.price_change_percentage_24h ?? 0;

                rows[index].children[3].textContent =
                    "$" +
                    (coin.market_cap / 1000000000).toFixed(2) +
                    "B";
    
                if (change >= 0) {
    
                    rows[index].children[2].className = "positive";
    
                    rows[index].children[2].textContent =
                        "+" + change.toFixed(2) + "%";
    
                } else {
    
                    rows[index].children[2].className = "negative";
    
                    rows[index].children[2].textContent =
                        change.toFixed(2) + "%";
    
                }

        });

    } catch (error) {

        console.error(error);

    }

}

loadCryptoMarket();

setInterval(loadCryptoMarket,30000);

    /* ==========================
       COUNTER ANIMATION
    ========================== */

    const counters = document.querySelectorAll(".stats h2");

    counters.forEach(counter => {

        const text = counter.innerText;

        let target = 0;
        let suffix = "";

        if (text.includes("B")) {
            target = 38;
            suffix = "B+";
        }

        else if (text.includes("120")) {
            target = 120;
            suffix = "+";
        }

        else if (text.includes("25")) {
            target = 25;
            suffix = "M+";
        }

        let count = 0;

        const timer = setInterval(() => {

            count++;

            if (count >= target) {

                count = target;
                clearInterval(timer);

            }

            if (suffix === "B+") {

                counter.innerHTML = "$" + count + suffix;

            } else {

                counter.innerHTML = count + suffix;

            }

        }, 30);

    });

    /* ==========================
       BUTTON RIPPLE
    ========================== */

    document.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", function (e) {

            const circle = document.createElement("span");

            const diameter = Math.max(
                this.clientWidth,
                this.clientHeight
            );

            circle.style.width = diameter + "px";
            circle.style.height = diameter + "px";

            circle.style.position = "absolute";
            circle.style.borderRadius = "50%";
            circle.style.background = "rgba(255,255,255,.35)";
            circle.style.transform = "scale(0)";
            circle.style.animation = "ripple .6s linear";
            circle.style.pointerEvents = "none";

            const rect = this.getBoundingClientRect();

            circle.style.left =
                e.clientX - rect.left - diameter / 2 + "px";

            circle.style.top =
                e.clientY - rect.top - diameter / 2 + "px";

            this.style.position = "relative";
            this.style.overflow = "hidden";

            this.appendChild(circle);

            setTimeout(() => {

                circle.remove();

            }, 600);

        });

    });



    const card = document.querySelector(".glass-card");

    if (card) {
    
        card.addEventListener("mousemove", (e) => {
    
            const rect = card.getBoundingClientRect();
    
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
    
            const rotateY = (x / rect.width - 0.5) * 16;
            const rotateX = -(y / rect.height - 0.5) * 16;
    
            card.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
        });
    
        card.addEventListener("mouseleave", () => {
    
            card.style.transform = "rotateX(0deg) rotateY(0deg)";
    
        });
    
    }  /* ==========================
    RANDOM PRICE UPDATE
 ========================== */
 
 const prices = document.querySelectorAll(".green");
 
 function random(min, max) {
 
     return Math.floor(Math.random() * (max - min) + min);
 
 }
 
 setInterval(() => {
 
     if (prices.length >= 3) {
 
         prices[0].innerHTML = "$" + random(67000,69000);
         prices[1].innerHTML = "$" + random(3200,3900);
         prices[2].innerHTML = "$" + random(150,180);
 
     }
 
 },4000);
    /* ==========================
       HERO FADE IN
    ========================== */

    const hero = document.querySelector(".hero");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(40px)";
    hero.style.transition = "1.2s";

    setTimeout(() => {

        hero.style.opacity = "1";
        hero.style.transform = "translateY(0px)";

    }, 200);


/*=========================================
      LIVE MARKET ANIMATION
=========================================*/

const marketRows = document.querySelectorAll(".market-row");

function updateMarket() {

    if (!marketRows.length) return;

    marketRows.forEach((row,index)=>{

        const priceCell = row.children[1];
        const changeCell = row.children[2];

        let price = parseFloat(
            priceCell.innerText.replace("$","").replace(/,/g,"")
        );

        const move = (Math.random()*4-2);

        if(index===0){

            price = 68000 + Math.random()*1200;

        }

        if(index===1){

            price = 3600 + Math.random()*300;

        }

        if(index===2){

            price = 160 + Math.random()*18;

        }

        if(index===3){

            price = 700 + Math.random()*35;

        }

        if(index===4){

            price = 0.85 + Math.random()*0.18;

        }

        if(price > 100){

            priceCell.innerHTML =
            "$" + price.toLocaleString(undefined,{
                maximumFractionDigits:2
            });

        }else{

            priceCell.innerHTML =
            "$" + price.toFixed(3);

        }

        const percent = move.toFixed(2);

        if(move >= 0){

            changeCell.innerHTML = "+" + percent + "%";

            changeCell.classList.remove("negative");

            changeCell.classList.add("positive");

        }else{

            changeCell.innerHTML = percent + "%";

            changeCell.classList.remove("positive");

            changeCell.classList.add("negative");

        }

    });

}

setInterval(updateMarket,3000);

/*=========================================
        MARKET ROW HOVER EFFECT
=========================================*/

marketRows.forEach(row=>{

    row.addEventListener("mouseenter",()=>{

        row.style.transform="scale(1.02)";

    });

    row.addEventListener("mouseleave",()=>{

        row.style.transform="scale(1)";

    });

});

/*=========================================
        TRADE BUTTON EFFECT
=========================================*/

document.querySelectorAll(".market-row button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const coin = btn.parentElement
            .querySelector("h3").innerText;

        btn.innerHTML = "Opening...";

        btn.disabled = true;

        setTimeout(()=>{

            alert("Opening trading page for " + coin);

            btn.innerHTML = "Trade";

            btn.disabled = false;

        },800);

    });

});

/*=========================================
        TRADING DASHBOARD
=========================================*/

// Buy / Sell Tabs

const buyBtn = document.querySelector(".buy");
const sellBtn = document.querySelector(".sell");

if (buyBtn && sellBtn) {

    buyBtn.addEventListener("click", () => {

        buyBtn.classList.add("active");
        sellBtn.classList.remove("active");

        buyBtn.style.background = "#00c97d";
        sellBtn.style.background = "#1d2742";

    });

    sellBtn.addEventListener("click", () => {

        sellBtn.classList.add("active");
        buyBtn.classList.remove("active");

        sellBtn.style.background = "#ff4d67";
        buyBtn.style.background = "#1d2742";

    });

}

/*=========================================
        SWAP FORM
=========================================*/

const tradeForm = document.querySelector(".trade-card form");

if (tradeForm) {

    tradeForm.addEventListener("submit", function(e){

        e.preventDefault();

        const pay = this.querySelectorAll("input")[0].value;
        const receive = this.querySelectorAll("input")[1].value;

        if(pay === "" || receive === ""){

            alert("Please fill in all fields.");

            return;

        }

        const btn = this.querySelector(".swap-btn");

        btn.innerHTML = "Processing...";

        btn.disabled = true;

        setTimeout(()=>{

            btn.innerHTML = "Swap Successful ✓";

            btn.style.background =
            "linear-gradient(135deg,#00c97d,#00ff95)";

            setTimeout(()=>{

                btn.innerHTML = "Swap Now";

                btn.disabled = false;

                btn.style.background =
                "linear-gradient(135deg,#00d4ff,#8a2eff)";

                this.reset();

            },2500);

        },1800);

    });

}
/*=========================================
        LIVE BTC CHART
=========================================*/

let btcChart = null;

async function loadChart() {

    const canvas = document.getElementById("priceChart");

    // Stop if canvas doesn't exist
    if (!canvas) return;

    // Stop if Chart.js isn't loaded
    if (typeof Chart === "undefined") {
        console.error("Chart.js is missing.");
        return;
    }

    try {

        const response = await fetch(
            "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1"
        );

        if (!response.ok) {
            throw new Error("Unable to load chart data.");
        }

        const data = await response.json();

        const labels = data.prices.map((_, index) => index);

        const prices = data.prices.map(item => item[1]);

        const ctx = canvas.getContext("2d");

        // Destroy previous chart before creating another
        if (btcChart) {
            btcChart.destroy();
        }

        btcChart = new Chart(ctx, {

            type: "line",

            data: {
                labels,
                datasets: [{
                    data: prices,
                    borderColor: "#00d4ff",
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.4
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {

                    x: {
                        display: false,
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        ticks: {
                            color: "#ffffff"
                        },
                        grid: {
                            color: "rgba(255,255,255,.08)"
                        }
                    }

                }

            }

        });

    } catch (error) {

        console.error("Chart Error:", error);

    }

}

loadChart();

// Refresh chart every minute
setInterval(loadChart, 60000);

/*=========================================
        PORTFOLIO & WALLET
=========================================*/

// Portfolio Balance Animation

const portfolioBalance = document.getElementById("portfolioBalance");

if (portfolioBalance) {

    let targetBalance = 245860.45;
    let currentBalance = 0;

    function animateBalance() {

        currentBalance += targetBalance / 120;

        if (currentBalance >= targetBalance) {

            currentBalance = targetBalance;

        } else {

            requestAnimationFrame(animateBalance);

        }

        portfolioBalance.textContent =
            "$" + currentBalance.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

    }

    animateBalance();

}

/*=========================================
        DEPOSIT BUTTON
=========================================*/

const depositBtn = document.querySelector(".deposit-btn");

if (depositBtn) {

    depositBtn.addEventListener("click", () => {

        depositBtn.textContent = "Opening...";

        depositBtn.disabled = true;

        setTimeout(() => {

            alert("Deposit feature is not implemented yet.");

            depositBtn.textContent = "Deposit";

            depositBtn.disabled = false;

        }, 1000);

    });

}

/*=========================================
        WITHDRAW BUTTON
=========================================*/

const withdrawBtn = document.querySelector(".withdraw-btn");

if (withdrawBtn) {

    withdrawBtn.addEventListener("click", () => {

        withdrawBtn.textContent = "Opening...";

        withdrawBtn.disabled = true;

        setTimeout(() => {

            alert("Withdraw feature is not implemented yet.");

            withdrawBtn.textContent = "Withdraw";

            withdrawBtn.disabled = false;

        }, 1000);

    });

}

/*=========================================
        WALLET CONNECT
=========================================*/

const walletButtons = document.querySelectorAll(".wallet-btn");

walletButtons.forEach(button => {

    button.addEventListener("click", () => {

        const wallet =
            button.parentElement.querySelector("h3").textContent;

        button.textContent = "Connecting...";

        button.disabled = true;

        setTimeout(() => {

            button.textContent = "Connected ✓";

            button.style.background =
                "linear-gradient(135deg,#00c97d,#00ff95)";

            alert(wallet + " connected successfully (demo).");

        }, 1500);

    });

});

/*=========================================
        CARD HOVER ANIMATION
=========================================*/

document.querySelectorAll(
    ".balance-card,.assets-card,.wallet-card"
).forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

/*=========================================
        ASSET VALUE ANIMATION
=========================================*/

const assetValues =
document.querySelectorAll(".asset strong");

setInterval(() => {

    assetValues.forEach(value => {

        let amount = parseFloat(
            value.textContent.replace("$", "").replace(/,/g, "")
        );

        amount += (Math.random() - 0.5) * 800;

        if (amount < 0) amount = 0;

        value.textContent =
            "$" +
            amount.toLocaleString(undefined, {
                maximumFractionDigits: 0
            });

    });

}, 5000);

/*=========================================
        CRYPTO NEWS API
=========================================*/

const newsContainer = document.querySelector(".news-grid");

async function loadCryptoNews() {

    if (!newsContainer) return;

    try {

        const response = await fetch(
            "https://min-api.cryptocompare.com/data/v2/news/?lang=EN"
        );

        const result = await response.json();

        newsContainer.innerHTML = "";

        result.Data.slice(0,6).forEach(news=>{

            const card = document.createElement("div");

            card.className = "news-card";

            card.innerHTML = `

                <img src="${news.imageurl}" alt="News">

                <div class="news-content">

                    <h3>${news.title}</h3>

                    <p>${news.body.substring(0,120)}...</p>

                    <a href="${news.url}" target="_blank">

                        Read More

                    </a>

                </div>

            `;

            newsContainer.appendChild(card);

        });

    } catch(error){

        console.log(error);

    }

}

loadCryptoNews();

/*=========================================
        TRENDING COINS
=========================================*/

async function loadTrendingCoins(){

    const trending = document.querySelector(".trending-coins");

    if(!trending) return;

    try{

        const response = await fetch(
            "https://api.coingecko.com/api/v3/search/trending"
        );

        const data = await response.json();

        trending.innerHTML = "";

        data.coins.forEach(item=>{

            const coin = item.item;

            const div = document.createElement("div");

            div.className = "trend-item";

            div.innerHTML = `

                <img src="${coin.small}">

                <span>${coin.name}</span>

            `;

            trending.appendChild(div);

        });

    }catch(error){

        console.log(error);

    }

}

loadTrendingCoins();

/*=========================================
        FEAR & GREED INDEX
=========================================*/

async function loadFearGreed(){

    const index = document.getElementById("fearGreed");

    if(!index) return;

    try{

        const response = await fetch(
            "https://api.alternative.me/fng/"
        );

        const data = await response.json();

        index.innerHTML =

            data.data[0].value +

            " / 100 (" +

            data.data[0].value_classification +

            ")";

    }catch(error){

        console.log(error);

    }

}

loadFearGreed();

/*=========================================
        AUTO REFRESH
=========================================*/

setInterval(()=>{

    loadCryptoNews();

    loadTrendingCoins();

    loadFearGreed();

},60000);

/*=========================================
        MOBILE APP & NEWSLETTER
=========================================*/

// Store Buttons

const storeButtons = document.querySelectorAll(".store-btn");

storeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const originalText = button.innerHTML;

        button.disabled = true;

        button.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Redirecting...';

        setTimeout(() => {

            alert("Demo: App store page coming soon!");

            button.innerHTML = originalText;

            button.disabled = false;

        }, 1800);

    });

});

/*=========================================
        NEWSLETTER
=========================================*/

const newsletterForm =
document.querySelector(".newsletter-form");

if(newsletterForm){

    newsletterForm.addEventListener("submit", function(e){

        e.preventDefault();

        const input = this.querySelector("input");

        const email = input.value.trim();

        if(email === ""){

            alert("Please enter your email.");

            return;

        }

        const button = this.querySelector("button");

        button.disabled = true;

        button.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Subscribing';

        setTimeout(()=>{

            button.innerHTML =
            '<i class="fa-solid fa-check"></i> Subscribed';

            button.style.background =
            "linear-gradient(135deg,#00c97d,#00ff95)";

            alert("Thank you for subscribing!");

            input.value = "";

            setTimeout(()=>{

                button.innerHTML = "Subscribe";

                button.disabled = false;

                button.style.background = "#08121f";

            },2500);

        },1800);

    });

}

/*=========================================
        STORE BUTTON HOVER
=========================================*/

storeButtons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform =
        "translateY(-5px) scale(1.03)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform =
        "translateY(0) scale(1)";

    });

});

/*=========================================
        NEWS CARD ANIMATION
=========================================*/

const newsCards =
document.querySelectorAll(".news-card");

newsCards.forEach((card,index)=>{

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(()=>{

        card.style.transition = ".8s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    },250 * index);

});

/*=========================================
        TRENDING COINS ANIMATION
=========================================*/

const trending =
document.querySelector(".trending-coins");

if(trending){

    setInterval(()=>{

        trending.style.opacity = ".4";

        setTimeout(()=>{

            trending.style.opacity = "1";

        },500);

    },60000);

}

/*=========================================
        APP IMAGE EFFECT
=========================================*/

const appImage =
document.querySelector(".app-image img");

if(appImage){

    appImage.addEventListener("mousemove",()=>{

        appImage.style.transform =
        "scale(1.03)";

    });

    appImage.addEventListener("mouseleave",()=>{

        appImage.style.transform =
        "scale(1)";

    });

    appImage.style.transition=".4s";

}

/*=========================================
        LIVE CLOCK
=========================================*/

const liveClock = document.createElement("div");

liveClock.className = "live-clock";

document.body.appendChild(liveClock);

function updateClock(){

    const now = new Date();

    liveClock.innerHTML =
        "<strong>UTC:</strong> " +
        now.toUTCString();

}

updateClock();

setInterval(updateClock,1000);
