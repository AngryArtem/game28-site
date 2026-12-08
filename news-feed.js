(async function loadGame28News() {
  const feed = document.getElementById('newsFeed');
  if (!feed) return;

  try {
    const response = await fetch('/content/news.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Не удалось загрузить новости: ${response.status}`);

    const data = await response.json();
    const posts = Array.isArray(data.posts) ? data.posts : [];
    const visiblePosts = posts
      .filter((post) => post && post.published !== false)
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

    feed.replaceChildren();

    if (visiblePosts.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'news-status';
      empty.textContent = 'Пока нет опубликованных новостей.';
      feed.append(empty);
      return;
    }

    for (const post of visiblePosts) {
      const article = document.createElement('article');
      article.className = 'news-post';

      if (post.image) {
        const image = document.createElement('img');
        image.src = post.image;
        image.alt = post.title || 'Изображение новости GAME28';
        image.loading = 'lazy';
        article.append(image);
      }

      const content = document.createElement('div');
      content.className = 'news-content';

      const meta = document.createElement('div');
      meta.className = 'news-meta';
      const parsedDate = post.date ? new Date(post.date) : null;
      const dateText = parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toLocaleDateString('ru-RU')
        : '';
      meta.textContent = dateText ? `GAME28 · ${dateText}` : 'GAME28 · Новости';

      const heading = document.createElement('h3');
      heading.textContent = post.title || 'Новость GAME28';

      const paragraph = document.createElement('p');
      paragraph.textContent = post.body || '';

      content.append(meta, heading, paragraph);
      article.append(content);
      feed.append(article);
    }
  } catch (error) {
    console.error(error);
    feed.replaceChildren();
    const message = document.createElement('p');
    message.className = 'news-status';
    message.textContent = 'Не удалось загрузить новости. Проверь публикацию content/news.json.';
    feed.append(message);
  }
})();
