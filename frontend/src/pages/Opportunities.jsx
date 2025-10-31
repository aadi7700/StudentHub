import React, { useState } from 'react';
import useLocalStorage from '../utils/useLocalStorage';
import FormInput from '../components/shared/FormInput';
import Card from '../components/shared/Card';

const Opportunities = () => {
  const [opps, setOpps] = useLocalStorage('studenthub_opportunities', []);
  const [title, setTitle] = useState('');
  const [link, setLink] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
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
    if (!title.trim() || !link.trim() || !type.trim() || !description.trim()) {
      setError('All fields are required.');
      return;
    }
    if (!validateUrl(link)) {
      setError('Please enter a valid URL.');
      return;
    }
    setError('');

    const newOpp = {
      id: Date.now(),
      title: title.trim(),
      link: link.trim(),
      type: type.trim(),
      description: description.trim(),
      upvotes: 0,
    };

    setOpps([newOpp, ...opps]);
    setTitle('');
    setLink('');
    setType('');
    setDescription('');
  };

  const handleUpvote = (id) => {
    const updatedOpps = opps.map((opp) =>
      opp.id === id ? { ...opp, upvotes: opp.upvotes + 1 } : opp
    );
    setOpps(updatedOpps);
  };

  return (
    <div>
      <h2>🎯 Opportunities</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, marginTop: 20 }}>
        <FormInput
          label="Opportunity Title"
          value={title}
          onChange={setTitle}
          placeholder="Enter opportunity title"
        />
        <FormInput
          label="Link"
          value={link}
          onChange={setLink}
          placeholder="Enter opportunity URL"
          type="url"
        />
        <FormInput
          label="Type"
          value={type}
          onChange={setType}
          placeholder="e.g. Internship, Scholarship"
        />
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '.3rem' }}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the opportunity"
            rows={4}
            style={{
              width: '100%',
              padding: '0.5rem',
              fontSize: '1rem',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          />
        </div>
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
          Add Opportunity
        </button>
      </form>

      <div style={{ marginTop: 30 }}>
        {opps.length === 0 ? (
          <p>No opportunities shared yet.</p>
        ) : (
          opps.map((opp) => (
            <Card
              key={opp.id}
              title={opp.title}
              upvotes={opp.upvotes}
              onUpvote={() => handleUpvote(opp.id)}
            >
              <p><strong>Type:</strong> {opp.type}</p>
              <p>{opp.description}</p>
              <a
                href={opp.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Link 🔗
              </a>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Opportunities;
