// -------------------------------------------------------------
// 1. ऐप का डमी डेटाबेस (डिफ़ॉल्ट बैलेंस और यूजर डिटेल्स)
// -------------------------------------------------------------
let userWallet = {
    username: "Rajdqubs",
    id: "149394",
    balance: 1302.20,      // स्क्रीनशॉट के अनुसार डिफ़ॉल्ट बैलेंस
    totalDeposit: 802477,  // डमी डिपॉजिट रिकॉर्ड
    totalWithdraw: 897917, // डमी विड्रॉल रिकॉर्ड
    totalReward: 24074.31
};

// -------------------------------------------------------------
// 2. टैब बदलने (Switch Tab) का फंक्शन
// -------------------------------------------------------------
function switchTab(tabId) {
    const tabs = ['home', 'payment', 'statistics', 'my'];
    
    // सभी टैब को छुपाएं और नीचे के बटन्स का एक्टिव कलर रीसेट करें
    tabs.forEach(id => {
        const tabEl = document.getElementById('tab-' + id);
        const btnEl = document.getElementById('btn-' + id);
        
        if (tabEl) tabEl.classList.add('hidden');
        if (btnEl) btnEl.classList.remove('active-tab', 'text-emerald-600');
    });

    // केवल चुने हुए टैब को स्क्रीन पर दिखाएं
    const activeTab = document.getElementById('tab-' + tabId);
    const activeBtn = document.getElementById('btn-' + tabId);
    
    if (activeTab) activeTab.classList.remove('hidden');
    if (activeBtn) activeBtn.classList.add('active-tab', 'text-emerald-600');
    
    // 'My' (प्रोफ़ाइल) टैब पर जाने पर ऐप का मेन हेडर छुपाएं, बाकी पर दिखाएं
    const appHeader = document.getElementById('app-header');
    if (appHeader) {
        if (tabId === 'my') {
            appHeader.classList.add('hidden');
        } else {
            appHeader.classList.remove('hidden');
        }
    }
}

// -------------------------------------------------------------
// 3. पॉपअप अलर्ट बंद करने का फंक्शन
// -------------------------------------------------------------
function closePopup() {
    const popup = document.getElementById('popup-leaderboard');
    if (popup) popup.classList.add('hidden');
}

// -------------------------------------------------------------
// 4. कस्टमर सर्विस पेज ओपन/क्लोज करना
// -------------------------------------------------------------
function openService() {
    const serviceLayer = document.getElementById('layer-service');
    if (serviceLayer) serviceLayer.classList.remove('hidden');
}

function closeService() {
    const serviceLayer = document.getElementById('layer-service');
    if (serviceLayer) serviceLayer.classList.add('hidden');
}

// -------------------------------------------------------------
// 5. टास्क क्लेम फंक्शन (कमीशन कैलकुलेटर)
// -------------------------------------------------------------
function claimTask(amount, rate) {
    // कमीशन या इनकम की गणना (जैसे: अमाउंट ₹1500 का 4% = ₹60)
    const profit = (amount * rate) / 100;
    
    // मुख्य वॉलेट बैलेंस में प्रॉफिट जोड़ना
    userWallet.balance += profit;
    userWallet.totalReward += profit;
    
    // स्क्रीन पर जहाँ-जहाँ बैलेंस लिखा है, उसे लाइव अपडेट करना
    updateUiBalances();
    
    // यूजर को सफलता का मैसेज दिखाना
    alert(`सफल! \nआपके खाते में ₹${profit.toFixed(2)} का टास्क कमीशन जोड़ दिया गया है।`);
}

// -------------------------------------------------------------
// 6. UI बैलेंस सिंक करने का फंक्शन
// -------------------------------------------------------------
function updateUiBalances() {
    const balanceElements = document.querySelectorAll('.user-balance-text');
    balanceElements.forEach(el => {
        el.innerText = userWallet.balance.toFixed(2);
    });
}

// -------------------------------------------------------------
// 7. ऐप शुरू होते ही डेटा लोड करना (Initialization)
// -------------------------------------------------------------
window.onload = function() {
    // सुनिश्चित करें कि लोडिंग के समय नाम और बैलेंस सही दिखें
    const headerName = document.getElementById('header-name');
    if (headerName) headerName.innerText = userWallet.username;
    
    updateUiBalances();
};