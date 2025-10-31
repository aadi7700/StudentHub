import React, { useEffect, useState } from 'react';
import Card from '../components/shared/Card';
import FormInput from '../components/shared/FormInput';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Fetch notes from backend on mount
    fetch('http://localhost:4000/api/notes')
      .then((res) => res.json())
      .then(setNotes)
      .catch((err) => console.error('Failed to load notes:', err));
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim() || !file) {
      setError('All fields including file upload are required.');
      return;
    }

    setError('');

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('subject', subject.trim());
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:4000/api/notes', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Failed to upload note');
        return;
      }

      setNotes([data, ...notes]);
      setTitle('');
      setSubject('');
      setFile(null);
      setShowForm(false);
    } catch (err) {
      setError('Network or server error.');
    }
  };

  // Group notes by subject
  const groupedNotes = notes.reduce((acc, note) => {
    const subj = note.subject.trim().toLowerCase();
    if (!acc[subj]) acc[subj] = [];
    acc[subj].push(note);
    return acc;
  }, {});

  // Filter subjects by search
  const filteredSubjects = Object.keys(groupedNotes).filter((subj) =>
    subj.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>📘 Share Class Notes (PDF/Image)</h2>

      <input
        type="text"
        placeholder="🔍 Search subjects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '10px',
          width: '100%',
          maxWidth: 400,
          marginBottom: 20,
          borderRadius: 6,
          border: '1px solid #ccc',
        }}
      />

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
        {showForm ? 'Cancel' : '➕ Add Note'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ maxWidth: 400, marginTop: 10 }}>
          <FormInput
            label="Note Title"
            value={title}
            onChange={setTitle}
            placeholder="Enter note title"
          />

          <FormInput
            label="Subject"
            value={subject}
            onChange={setSubject}
            placeholder="e.g. Chemistry"
          />

          <label style={{ display: 'block', marginBottom: 10 }}>
            Upload File (PDF or Image):
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={handleFileChange}
              style={{ marginTop: 5 }}
            />
          </label>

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

      <div style={{ marginTop: 30 }}>
        {filteredSubjects.length === 0 ? (
          <p>No matching subjects found.</p>
        ) : (
          filteredSubjects.map((subject) => (
            <div key={subject} style={{ marginBottom: 40 }}>
              <h3
                style={{
                  borderBottom: '2px solid #ccc',
                  paddingBottom: 5,
                  textTransform: 'capitalize',
                }}
              >
                📚 {subject}
              </h3>

              {groupedNotes[subject].map((note) => (
                <Card key={note._id} title={note.title} upvotes={note.upvotes} onUpvote={() => {}}>
                  <p><strong>Subject:</strong> {note.subject}</p>
                  {note.fileUrl && note.fileUrl.endsWith('.pdf') ? (
                    <a href={note.fileUrl} target="_blank" rel="noopener noreferrer">View PDF 📄</a>
                  ) : note.fileUrl ? (
                    <img
                      src={note.fileUrl}
                      alt={note.title}
                      style={{ maxWidth: '100%', maxHeight: 300, marginTop: 10 }}
                    />
                  ) : (
                    <p>No file available</p>
                  )}
                </Card>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
