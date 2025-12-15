const express = require('express');
const cors = require('cors');

const Books = require('./booksSchema');
const connectDB = require('./MongodbConnect');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

// Default route
app.get('/', (req, res) => {
  res.send('Online Library Backend Running');
});

// GET all books

app.get('/allbooks', async (req, res) => {
  try {
    const books = await Books.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET single book by ID
app.get('/getbook/:id', async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD a new book
app.post('/addbooks', async (req, res) => {
  console.log("Received from frontend:", req.body);

  try {
    const newBook = new Books(req.body);
    await newBook.save();
    res.status(200).json({ message: 'Book added successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});



// UPDATE a book by ID
app.post('/updatebook/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const update = {
      booktitle: req.body.booktitle,
      PubYear: req.body.PubYear,
      author: req.body.author,
      Topic: req.body.Topic,
      formate: req.body.formate
    };

    console.log("Update request:", { id, update });

    const updatedBook = await Books.findByIdAndUpdate(
      id,
      { $set: update },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json({
      message: 'Book updated successfully',
      book: updatedBook
    });
  } catch (err) {
    console.error('Update error:', err);
    res.status(500).json({
      error: 'Failed to update book',
      details: err.message
    });
  }
});

// DELETE a book by ID
app.post('/deleteBook/:id', async (req, res) => {
  try {
    const deletedBook = await Books.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).send('Book Deleted');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Start server after DB connect
(async () => {
  await connectDB();
  app.listen(5000, () => {
    console.log('Server running on port 5000');
  });
})();
