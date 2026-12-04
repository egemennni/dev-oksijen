
const noteForm = document.getElementById("noteForm");
const nameInput = document.getElementById("displayName");
const messageInput = document.getElementById("message");
const anonymousInput = document.getElementById("isAnonymous");
const formMessage = document.getElementById("formMessage");
const notesList = document.getElementById("notesList");

// Anonim seçilince isim alanını devre dışı bırak
anonymousInput.addEventListener("change", () => {
    nameInput.disabled = anonymousInput.checked;
    nameInput.required = !anonymousInput.checked;
    nameInput.placeholder = anonymousInput.checked
        ? "Anonim olarak gönderilecek"
        : "Nasıl hitap edelim?";
});

// Onaylanmış mesajları yükle
async function loadNotes() {
    try {
        const response = await fetch("/api/notes", {
            cache: "no-store"
        });

        const data = await response.json();

        notesList.replaceChildren();

        if (!data.isOpen) {
            const info = document.createElement("p");
            info.className = "page-description";
            info.style.textAlign = "center";
            info.textContent =
                "🎄 Mesajlar 1 Ocak günü burada açılacak. Şimdiden mesajını bırakabilirsin!";
            notesList.appendChild(info);
            return;
        }

        if (!data.notes || data.notes.length === 0) {
            const info = document.createElement("p");
            info.className = "page-description";
            info.style.textAlign = "center";
            info.textContent = "Henüz yayınlanan bir mesaj yok.";
            notesList.appendChild(info);
            return;
        }

        data.notes.forEach(note => {
            const card = document.createElement("article");
            card.className = "note-card";

            const message = document.createElement("p");
            message.textContent = note.message;

            const author = document.createElement("small");
            author.textContent = note.display_name || "Anonim";

            card.append(message, author);
            notesList.appendChild(card);
        });
    } catch (error) {
        notesList.textContent =
            "Mesajlar şu anda yüklenemedi. Lütfen daha sonra tekrar dene.";
        console.error("Mesaj yükleme hatası:", error);
    }
}

// Yeni mesaj gönder
noteForm.addEventListener("submit", async event => {
    event.preventDefault();

    const displayName = nameInput.value.trim();
    const message = messageInput.value.trim();
    const isAnonymous = anonymousInput.checked;

    if (!isAnonymous && !displayName) {
        formMessage.textContent = "Lütfen adını yaz veya anonim seçeneğini işaretle.";
        return;
    }

    if (!message) {
        formMessage.textContent = "Lütfen mesajını yaz.";
        return;
    }

    const submitButton = noteForm.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Gönderiliyor...";
    formMessage.textContent = "";

    try {
        const response = await fetch("/api/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                displayName,
                message,
                isAnonymous
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Mesaj gönderilemedi.");
        }

        formMessage.textContent =
            "✨ " + data.message;

        noteForm.reset();
        nameInput.disabled = false;
        nameInput.required = false;
        nameInput.placeholder = "Nasıl hitap edelim?";

    } catch (error) {
        formMessage.textContent = error.message;
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Mesajımı bırak ✨";
    }
});

// Sayfa açılınca mesajları kontrol et
loadNotes();
