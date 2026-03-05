const state = {
  posts: [
    {
      author: "Ірина",
      content: "Привіт! Запустила свій перший pet-project 🚀",
      date: new Date(Date.now() - 1000 * 60 * 12),
      likes: 4,
      comments: ["Круто!", "Чекаємо демо 🙌"],
    },
    {
      author: "Макс",
      content: "Хто йде на JavaScript meetup у п'ятницю?",
      date: new Date(Date.now() - 1000 * 60 * 60 * 2),
      likes: 2,
      comments: ["Я буду"],
    },
  ],
};

const postsEl = document.getElementById("posts");
const template = document.getElementById("postTemplate");
const form = document.getElementById("postForm");
const authorInput = document.getElementById("authorInput");
const contentInput = document.getElementById("contentInput");
const charCount = document.getElementById("charCount");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");

const formatDate = (date) =>
  date.toLocaleString("uk-UA", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" });

function renderPosts(filter = "") {
  postsEl.innerHTML = "";
  const normalized = filter.trim().toLowerCase();

  state.posts
    .filter((post) => {
      if (!normalized) return true;
      return (
        post.author.toLowerCase().includes(normalized) ||
        post.content.toLowerCase().includes(normalized)
      );
    })
    .forEach((post) => {
      const node = template.content.firstElementChild.cloneNode(true);
      node.querySelector(".post-author").textContent = post.author;
      node.querySelector(".post-date").textContent = formatDate(post.date);
      node.querySelector(".post-content").textContent = post.content;

      const likeBtn = node.querySelector(".like-btn");
      const likeCounter = likeBtn.querySelector("span");
      likeCounter.textContent = String(post.likes);

      likeBtn.addEventListener("click", () => {
        post.likes += 1;
        likeCounter.textContent = String(post.likes);
        likeBtn.classList.add("active");
      });

      const commentsEl = node.querySelector(".comments");
      const renderComments = () => {
        commentsEl.innerHTML = "";
        post.comments.forEach((comment) => {
          const item = document.createElement("div");
          item.className = "comment-item";
          item.textContent = comment;
          commentsEl.appendChild(item);
        });
      };
      renderComments();

      node.querySelector(".comment-btn").addEventListener("click", () => {
        const text = prompt("Ваш коментар:");
        if (!text) return;
        post.comments.push(text.trim());
        renderComments();
        commentsEl.classList.add("open");
      });

      commentsEl.addEventListener("click", () => commentsEl.classList.toggle("open"));
      postsEl.appendChild(node);
    });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const author = authorInput.value.trim();
  const content = contentInput.value.trim();
  if (!author || !content) return;

  state.posts.unshift({
    author,
    content,
    date: new Date(),
    likes: 0,
    comments: [],
  });

  form.reset();
  charCount.textContent = "0/280";
  renderPosts(searchInput.value);
});

contentInput.addEventListener("input", () => {
  charCount.textContent = `${contentInput.value.length}/280`;
});

searchInput.addEventListener("input", () => {
  renderPosts(searchInput.value);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

renderPosts();
