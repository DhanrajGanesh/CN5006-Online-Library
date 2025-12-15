import { useState } from 'react';
import axios from 'axios';

function AddBook() {
  const [book, setBook] = useState({
    booktitle: '',
    author: '',
    PubYear: '',
    Topic: '',
    formate: ''
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        'http://localhost:5000/addbooks',
        book,
        { headers: { 'Content-Type': 'application/json' } }
      );

      alert('Book added successfully');

      setBook({
        booktitle: '',
        author: '',
        PubYear: '',
        Topic: '',
        formate: ''
      });
    } catch (error) {
      console.error(error);
      alert('Error adding book');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Add Book</h3>

      <form onSubmit={handleSubmit}>
  <input
    className="form-control mb-2"
    name="booktitle"
    placeholder="Book Title"
    value={book.booktitle}
    onChange={handleChange}
  />

  <input
    className="form-control mb-2"
    name="author"
    placeholder="Author"
    value={book.author}
    onChange={handleChange}
  />

  <input
    className="form-control mb-2"
    name="PubYear"
    placeholder="Publication Year"
    value={book.PubYear}
    onChange={handleChange}
  />

  <input
    className="form-control mb-2"
    name="Topic"
    placeholder="Topic"
    value={book.Topic}
    onChange={handleChange}
  />

  <input
    className="form-control mb-2"
    name="formate"
    placeholder="Format"
    value={book.formate}
    onChange={handleChange}
  />

  <button className="btn btn-success">Add Book</button>
</form>

    </div>
  );
}

export default AddBook;
