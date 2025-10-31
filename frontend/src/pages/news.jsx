import React, { useState } from 'react';
import useLocalStorage from '../utils/useLocalStorage';
import FormInput from '../components/shared/FormInput';
import Card from '../components/shared/Card';

const News = () => {
  const [newsList, setNewsList] = useLocalStorage('studenthub_news', []);
  const [title, setTitle] = useState('');
  const [link, setLink] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !link.trim() || !category.trim()) {
      setError('All fields are required.');
      return;
    }
    if (!validateUrl(link)) {
      setError('Please enter a valid URL.');
      return;
    }
    setError('');

    const newNews = {
      id: Date.now(),
      title: title.trim(),
      link: link.trim(),
      category: category.trim(),
      upvotes: 0,
    };

    setNewsList([newNews, ...newsList]);
    setTitle('');
    setLink('');
    setCategory('');
  };

  const handleUpvote = (id) => {
    const updatedNews = newsList.map((news) =>
      news.id === id ? { ...news, upvotes: news.upvotes + 1 } : news
    );
    setNewsList(updatedNews);
  };

  return (
    <div>
      <h2>📰 Latest Relevant News</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, marginTop: 20 }}>
        <FormInput
          label="News Title"
          value={title}
          onChange={setTitle}
          placeholder="Enter news headline"
        />
        <FormInput
          label="Link"
          value={link}
          onChange={setLink}
          placeholder="Enter news URL"
          type="url"
        />
        <FormInput
          label="Category"
          value={category}
          onChange={setCategory}
          placeholder="e.g. Education, Tech"
        />
        {error && (
          <p style={{ color: 'red', marginBottom: 10 }}>{error}</p>
        )}
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#004080',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Add News
        </button>
      </form>

      <div style={{ marginTop: 30 }}>
        {newsList.length === 0 ? (
          <p>No news shared yet.</p>
        ) : (
          newsList.map((news) => (
            <Card
              key={news.id}
              title={news.title}
              upvotes={news.upvotes}
              onUpvote={() => handleUpvote(news.id)}
            >
              <p><strong>Category:</strong> {news.category}</p>
              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read Article 🔗
              </a>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default News;
