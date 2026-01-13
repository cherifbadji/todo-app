const sampleTracks = [
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        albumCover: "https://e-cdns-images.dzcdn.net/images/cover/0b1a2926bcf7d1c6b6aabf8fcfe3474f/56x56-000000-80-0-0.jpg",
        preview: "https://cdns-preview-3.dzcdn.net/stream/c-3a4a0f4c6e3e4a7b1a6.mp3"
    },
    {
        title: "Levitating",
        artist: "Dua Lipa",
        albumCover: "https://e-cdns-images.dzcdn.net/images/cover/ae2c1f6d7b5c10ffb5a6e2dc7bfa4d7a/56x56-000000-80-0-0.jpg",
        preview: "https://cdns-preview-6.dzcdn.net/stream/c-6b5e7f4d8a7b1a6f3a.mp3"
    },
    {
        title: "Save Your Tears",
        artist: "The Weeknd",
        albumCover: "https://e-cdns-images.dzcdn.net/images/cover/7a8f9b2c5f6d4a2c4a8d/56x56-000000-80-0-0.jpg",
        preview: "https://cdns-preview-8.dzcdn.net/stream/c-8f7b1a4b6a5c3a7b.mp3"
    }
    ];

    function searchMusic() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    const filteredTracks = sampleTracks.filter(t => t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query));

    if(filteredTracks.length === 0) {
        resultsDiv.innerHTML = "Aucun résultat trouvé.";
        return;
    }

    filteredTracks.forEach(track => {
        const div = document.createElement("div");
        div.className = "track";

        div.innerHTML = `
        <img src="${track.albumCover}" alt="${track.title}">
        <div class="track-info">
            <h3>${track.title}</h3>
            <p>${track.artist}</p>
        </div>
        <audio class="audio-player" controls>
            <source src="${track.preview}" type="audio/mpeg">
        </audio>
        `;

        resultsDiv.appendChild(div);
    });
    }

