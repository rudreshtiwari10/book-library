const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT =process.env.PORT || 5000;
app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}) .then(() => 
  console.log('Connected to MongoDB'))
  .catch((err) => console.log(err));


  const bookSchema = new mongoose.Schema({
    title:{type: String, required: true},
    author:{type: String, required: true},
    genre:{type: String, required: true},
    publishedDate:{type: Date, required: true},
    price:{type: Number, required: true},});

    const Book = mongoose.model('Book', bookSchema);

    app.get('/api/books', async (req, res) => {
      try {
        const {
            search,
            genre,
            sortBy='title',
            order='asc',
            page=1,
            limit=10,
        } = req.query;
        const query = {};
        if(search) {
            query.title={$regex: search, $options: 'i'};
        }
        if(genre) {
            query.genre=genre;
        }   
        const sortOptions={};
        sortOptions[sortBy] = order === 'desc' ? -1 : 1;
        
        const pageNum=parseInt(page);
        const limitNum=parseInt(limit);
        const skip = (pageNum - 1) * limitNum;
        const books = await Book.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum);
        const total = await Book.countDocuments(query);
        res.json({data:books,
            meta:{
                total,
                page: pageNum,
                pages:Math.ceil(total/limitNum)
            }
        });
      } catch (error) {
        res.status(500).json({ message: error.message });
      } 
      

    });
    app.get('/api/books/:id',async (req, res) => {
      try {
        const book = await Book.findById(req.params.id);
        if (!book) {
          return res.status(404).json({ message: 'Book not found' });
        }
        res.json(book);
    }catch (error) {
      res.status(500).json({ message: error.message });
    }
    });
app.put('/api/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(book);
  }catch(error) {
    res.status(500).json({ message: error.message });
  }
});
app.post('/api/books', async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.delete('/api/books/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  }catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
        



