const API_KEY = "AIzaSyCV2BNbZ-JPWujkELibhKKdIlw8BxtwDqA";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const booksContainer = document.getElementById("booksContainer");

async function searchBooks() {

    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a book name.");
        return;
    }

    booksContainer.innerHTML = "<h2 class='welcome'>📚 Loading books...</h2>";

    try {

        const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&key=${API_KEY}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "API Error");
        }

        booksContainer.innerHTML = "";

        if (!data.items || data.items.length === 0) {
            booksContainer.innerHTML =
                "<h2 class='welcome'>😔 No books found.</h2>";
            return;
        }

        data.items.forEach(book => {

            const info = book.volumeInfo;

            const title = info.title || "No Title";

            const author = info.authors
                ? info.authors.join(", ")
                : "Unknown";

            const publisher = info.publisher || "Unknown";

            const year = info.publishedDate || "N/A";

            const rating = info.averageRating
                ? info.averageRating + " ⭐"
                : "Not Rated";

            const image = info.imageLinks
                ? info.imageLinks.thumbnail
                : "https://via.placeholder.com/150x220?text=No+Cover";

            const description = info.description
                ? info.description.substring(0, 150) + "..."
                : "No description available.";

            const previewLink = info.previewLink || info.infoLink || "#";

            const card = document.createElement("div");
            card.className = "book-card";

            card.innerHTML = `
                <img src="${image}" alt="${title}">

                <h3>${title}</h3>

                <p><strong>Author:</strong> ${author}</p>

                <p><strong>Publisher:</strong> ${publisher}</p>

                <p><strong>Published:</strong> ${year}</p>

                <p><strong>Rating:</strong> ${rating}</p>

                <p class="desc">${description}</p>

                <a href="${previewLink}" target="_blank">
                    <button>📖 Read Preview</button>
                </a>
            `;

            booksContainer.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        booksContainer.innerHTML = `
            <h2 class='welcome'>
                ❌ ${error.message}
            </h2>
        `;
    }
}

searchBtn.addEventListener("click", searchBooks);

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchBooks();
    }
});