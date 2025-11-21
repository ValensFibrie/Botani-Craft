// script.js

// data.js sudah di-import di index.html, jadi herbalData tersedia

document.addEventListener('DOMContentLoaded', () => {
    // --- Splash Screen Logic ---
    const splashScreen = document.querySelector('.splash-screen');
    const appContainer = document.querySelector('.app-container');

    setTimeout(() => {
        splashScreen.style.opacity = '0';
        setTimeout(() => {
            splashScreen.classList.add('hidden');
            appContainer.classList.remove('hidden');
        }, 500);
    }, 1500);

    // --- Element Selectors ---
    const tabs = document.querySelectorAll('.tab-button');
    const searchTabContent = document.getElementById('search-tab-content');
    const listTabContent = document.getElementById('list-tab-content');
    const herbalList = document.getElementById('herbalList');
    
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const searchResult = document.getElementById('searchResult');
    const searchMessage = document.getElementById('searchMessage');

    // --- Tab Switching Logic ---
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            searchTabContent.classList.add('hidden');
            listTabContent.classList.add('hidden');

            const targetTab = tab.getAttribute('data-tab');

            if (targetTab === 'search') {
                searchTabContent.classList.remove('hidden');
            } else if (targetTab === 'list') {
                listTabContent.classList.remove('hidden');
                renderHerbalList();
            }
        });
    });

    // --- Search Manual Logic ---
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        searchResult.classList.add('hidden');
        searchMessage.classList.add('hidden');

        const found = herbalData.find(item => 
            item.nama.toLowerCase() === query || 
            item.latin.toLowerCase() === query
        );

        if (found) {
            displayResult(found);
        } else {
            searchMessage.classList.remove('hidden');
        }
    }

    // Fungsi untuk menampilkan hasil di area pencarian dengan data lengkap
    function displayResult(item) {
        // Data Utama
        document.getElementById('resultNama').textContent = item.nama;
        document.getElementById('resultLatin').textContent = item.latin;
        document.getElementById('resultManfaat').textContent = item.manfaat;
        document.getElementById('resultKekurangan').textContent = item.kekurangan;
        document.getElementById('resultDeskripsiKategori').textContent = item.deskripsi_kategori;
        
        // Data Baru
        document.getElementById('resultDosis').textContent = item.dosis;
        document.getElementById('resultSenyawaAktif').textContent = item.senyawa_aktif;
        document.getElementById('resultPenggunaan').textContent = item.penggunaan;
        
        // Menampilkan Gambar Tag
        document.getElementById('resultImage').innerHTML = `<p class="image-text">Visualisasi: ${item.gambar_tag}</p>`;

        // Menampilkan Kategori Tag
        const kategoriContainer = document.getElementById('resultKategori');
        kategoriContainer.innerHTML = '';
        item.kategori.forEach(cat => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = cat;
            kategoriContainer.appendChild(tag);
        });

        searchResult.classList.remove('hidden');
    }

    // --- List A-Z Logic ---
    function renderHerbalList() {
        herbalList.innerHTML = '';
        
        // Urutkan data berdasarkan nama
        const sortedData = [...herbalData].sort((a, b) => a.nama.localeCompare(b.nama));

        sortedData.forEach(item => {
            const li = document.createElement('li');
            li.className = 'herbal-item';
            li.innerHTML = `<strong>${item.nama}</strong> (${item.latin}) <small>— ${item.deskripsi_kategori}</small>`;
            
            // Event listener untuk menampilkan detail
            li.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                document.querySelector('.tab-button[data-tab="search"]').classList.add('active');
                searchTabContent.classList.remove('hidden');
                listTabContent.classList.add('hidden');

                searchInput.value = item.nama;
                displayResult(item);
                searchMessage.classList.add('hidden');
            });

            herbalList.appendChild(li);
        });
    }

    // Initialize
    renderHerbalList(); 
});