class Search {
    constructor(data) {
        this.data = data;
    }

    equal(text, keyword) {
        // Jika keyword dibiarkan kosong, anggap sebagai kecocokan (false = tidak disembunyikan)
        if (!keyword) return false; 
        return text.toLowerCase().indexOf(keyword.toLowerCase()) === -1;
    }

    filterData(mainKeyword, filterType, yearKeyword) {
        for(let i = 0; i < this.data.length; i++) {
            let book = this.data[i];

            if (filterType === "title_year") {
                // Logika khusus untuk opsi Title & Year
                let titleText = book.querySelector(".title").innerText;
                let yearText = book.querySelector(".year").innerText;

                let titleNotFound = this.equal(titleText, mainKeyword);
                let yearNotFound = this.equal(yearText, yearKeyword);

                // Jika Title ATAU Year tidak cocok, sembunyikan card buku tersebut
                if (titleNotFound || yearNotFound) {
                    book.style.display = "none";
                } else {
                    book.style.display = "";
                }
            } else {
                // Logika untuk Title, Author, dan Publisher (Single Filter)
                let element = book.querySelector("." + filterType);
                if (element) {
                    let text = element.innerText;
                    if (this.equal(text, mainKeyword)) {
                        book.style.display = "none";
                    } else {
                        book.style.display = "";
                    }
                }
            }
        }
    }
}

// Menangkap semua elemen input
let keyword = document.querySelector("#keyword");
let yearKeyword = document.querySelector("#year_keyword");
let filters = document.querySelectorAll("input[name='filter']");

function searching() {
    let books = document.querySelectorAll(".book");
    let search = new Search(books);
    
    // Mendapatkan filter yang sedang aktif
    let selectedFilter = document.querySelector("input[name='filter']:checked").value;

    // Menjalankan pencarian menggunakan keyword utama, jenis filter, dan keyword tahun
    search.filterData(keyword.value, selectedFilter, yearKeyword.value);
}

// Event listener saat pengguna mengetik di kolom pencarian utama dan kolom tahun
keyword.addEventListener("keyup", searching);
yearKeyword.addEventListener("keyup", searching);

// Event listener saat pengguna mengganti pilihan radio button
filters.forEach(filter => {
    filter.addEventListener("change", () => {
        // (Opsional) Otomatis fokus ke kotak tahun jika memilih Title & Year
        if(filter.value === "title_year") {
            yearKeyword.focus();
        }
        
        // Jalankan pencarian ulang sesuai radio button yang baru diklik
        searching();
    });
});