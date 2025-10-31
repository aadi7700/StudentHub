import React, { useEffect, useState } from 'react';
import FormInput from '../components/shared/FormInput';
import Card from '../components/shared/Card';

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [title, setTitle] = useState('');
  const [link, setLink] = useState('');
  const [tag, setTag] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');

  const validateYoutubeUrl = (url) => {
    const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    return pattern.test(url);
  };

  const extractVideoId = (url) => {
    const regExp = /(?:youtube\.com.*(?:\/|v=|vi=|u\/\w\/|embed\/)|youtu\.be\/)([^\?&\"'>]+)/;
    const match = url.match(regExp);
    return match && match[1] ? match[1] : null;
  };

  useEffect(() => {
    fetch('http://localhost:4000/api/videos')
      .then((res) => res.json())
      .then(setVideos)
      .catch((err) => console.error('Error loading videos:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !link || !tag) {
      setError('All fields are required.');
      return;
    }
    if (!validateYoutubeUrl(link)) {
      setError('Invalid YouTube link.');
      return;
    }

    const videoId = extractVideoId(link);
    if (!videoId) {
      setError('Invalid YouTube URL.');
      return;
    }

    const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

    const newVideo = { title, link, tag, thumbnail };

    try {
      const res = await fetch('http://localhost:4000/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newVideo),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Failed to add video');
        return;
      }

      setVideos([data, ...videos]);
      setTitle('');
      setLink('');
      setTag('');
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Server error');
    }
  };

  const handleUpvote = async (id) => {
    try {
      const res = await fetch(`http://localhost:4000/api/videos/${id}/upvote`, {
        method: 'POST',
      });
      const updated = await res.json();
      setVideos((prev) => prev.map((v) => (v._id === updated._id ? updated : v)));
    } catch (error) {
      console.error('Upvote failed:', error);
    }
  };

  // ✅ Group videos by subject/tag
  const groupedVideos = videos.reduce((acc, video) => {
    const subject = video.tag.trim().toLowerCase(); // Normalize tag
    if (!acc[subject]) acc[subject] = [];
    acc[subject].push(video);
    return acc;
  }, {});

  // ✅ Filtered subjects based on search
  const filteredSubjects = Object.keys(groupedVideos).filter((subject) =>
    subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>🎥 Shared Videos by Subject</h2>

      {/* ✅ Search bar */}
      <input
        type="text"
        placeholder="🔍 Search subjects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '10px',
          width: '100%',
          maxWidth: '400px',
          marginBottom: '20px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />

      {/* Add video button */}
      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          marginBottom: 20,
          padding: '10px 20px',
          backgroundColor: showForm ? '#999' : '#004080',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer',
        }}
      >
        {showForm ? 'Cancel' : '➕ Add Video'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ maxWidth: 400, marginTop: 10 }}>
          <FormInput
            label="Video Title"
            value={title}
            onChange={setTitle}
            placeholder="Enter video title"
          />
          <FormInput
            label="YouTube Link"
            value={link}
            onChange={setLink}
            placeholder="Enter YouTube URL"
            type="url"
          />
          <FormInput
            label="Subject / Tag"
            value={tag}
            onChange={setTag}
            placeholder="e.g. Math, Physics"
          />
          {error && <p style={{ color: 'red', marginBottom: 10 }}>{error}</p>}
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
            Submit
          </button>
        </form>
      )}

      {/* Display filtered subjects */}
      <div style={{ marginTop: 30 }}>
        {filteredSubjects.length === 0 ? (
          <p>No matching subjects found.</p>
        ) : (
          filteredSubjects.map((subject) => (
            <div key={subject} style={{ marginBottom: 40 }}>
              <h3 style={{ borderBottom: '2px solid #ccc', paddingBottom: 5, textTransform: 'capitalize' }}>
                📚 {subject}
              </h3>
              {groupedVideos[subject].map((video) => (
                <Card
                  key={video._id}
                  title={video.title}
                  upvotes={video.upvotes}
                  onUpvote={() => handleUpvote(video._id)}
                >
                  <img
                    src={video.thumbnail}
                    alt={`Thumbnail of ${video.title}`}
                    style={{ width: '100%', maxWidth: 360, borderRadius: 8 }}
                  />
                  <p><strong>Subject:</strong> {video.tag}</p>
                  <a href={video.link} target="_blank" rel="noopener noreferrer">
                    Watch Video 🔗
                  </a>
                </Card>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Videos;
