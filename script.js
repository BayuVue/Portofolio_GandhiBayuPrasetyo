document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. LOGIKA FILTER PORTFOLIO (Kategori Work) ---
    const tabButtons = document.querySelectorAll(".tab-btn");
    const projectCards = document.querySelectorAll(".project-card");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            tabButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const selectedCategory = button.getAttribute("data-category");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                if (selectedCategory === "all" || cardCategory === selectedCategory) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // --- 2. LOGIKA HUBUNGAN FORM INTERAKTIF (WA & EMAIL) ---
    const waButton = document.getElementById("whatsappSubmitBtn");
    const contactForm = document.getElementById("portfolioContactForm");
    const whatsappNumber = "6285782010901"; 

    // Aksi tombol WhatsApp di dalam Form Kontak
    waButton.addEventListener("click", function () {
        const name = document.getElementById("senderName").value;
        const email = document.getElementById("senderEmail").value;
        const message = document.getElementById("senderMessage").value;

        if (!name || !message) {
            alert("Silakan lengkapi Nama dan Pesan Anda terlebih dahulu sebelum mengirim ke WhatsApp.");
            return;
        }

        const formattedText = `Halo Gandhi, Nama saya *${name}* (${email}).%0A%0A*Pesan:*%0A${message}`;
        const waUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${formattedText}`;
        
        window.open(waUrl, "_blank");
    });

    // Aksi submit form utama (Kirim Langsung ke Gmail via Formspree secara Background)
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Mencegah reload halaman secara mentah

        const name = document.getElementById("senderName").value;
        const submitBtn = contactForm.querySelector(".btn-email-submit");

        // Ubah tulisan tombol agar user tahu pesan sedang diproses
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = "Mengirim... ⏳";
        submitBtn.disabled = true;

        // Mengirim data form secara background ke endpoint Formspree di HTML
        fetch(contactForm.action, {
            method: contactForm.method,
            body: new FormData(contactForm),
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                alert(`Terima kasih ${name}, pesan Anda berhasil dikirim langsung ke Gmail Gandhi!`);
                contactForm.reset(); // Bersihkan isi form setelah sukses terkirim
            } else {
                alert("Waduh, terjadi kesalahan saat mengirim pesan. Pastikan ID Formspree sudah benar.");
            }
        }).catch(error => {
            alert("Gagal terhubung ke server. Periksa kembali koneksi internet Anda.");
        }).finally(() => {
            // Kembalikan status tombol ke kondisi semula setelah proses selesai
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        });
    });
});