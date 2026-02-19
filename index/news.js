const RSS_URL =
  "https://api.rss2json.com/v1/api.json?rss_url=https://the-race.com/feed/&t=" +
  Date.now();





window.addEventListener("DOMContentLoaded", () => {

    fetch(RSS_URL)
        .then(res => res.json())
        .then(data => {
            console.log("Data loaded:", data);
            console.log(data.items.slice(0,6).map(i => i.thumbnail));



            const newsContainer = document.getElementById("news-container");

            const topArticles = data.items.slice(0, 3);
            const bottomArticles = data.items.slice(3, 6);


            topArticles.forEach(article => {
                const card = document.createElement("div");
                card.classList.add("news-card");

                card.innerHTML = `
                    <img src="${article.thumbnail}" alt="News Image">
                    <h3>${article.title}</h3>
                    <p>${article.description.substring(0, 120)}...</p>
                    <a href="${article.link}" target="_blank">Read More →</a>
                `;

                newsContainer.appendChild(card);
            });

            bottomArticles.forEach(article => {
                const card = document.createElement("div");
                card.classList.add("news-card");

                card.innerHTML = `
                    <img src="${article.thumbnail}" alt="News Image">
                    <h3>${article.title}</h3>
                    <p>${article.description.substring(0, 120)}...</p>
                    <a href="${article.link}" target="_blank">Read More →</a>
                `;

                newsContainer.appendChild(card);
            });
        })
        .catch(err => console.error("Error fetching news:", err));
});
