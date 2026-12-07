
const express = require('express');
const books = require('./booksdb.js');
const users = require('./auth_users.js').users;
const public_users = express.Router();

public_users.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password required'
        });
    }

    if (users.some(user => user.username === username)) {
        return res.status(409).json({
            message: 'User already exists'
        });
    }

    users.push({ username, password });

    res.status(200).json({
        message: 'User successfully registered'
    });
});

public_users.get('/', async (req, res) => {
    const result = await Promise.resolve(books);
    res.json(result);
});

public_users.get('/isbn/:isbn', async (req, res) => {
    const book = await Promise.resolve(
        books[req.params.isbn]
    );

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    res.json(book);
});

public_users.get('/author/:author', async (req, res) => {
    const result = await Promise.resolve(
        Object.values(books).filter(book =>
            book.author.toLowerCase() ===
            req.params.author.toLowerCase()
        )
    );

    res.json(result);
});

public_users.get('/title/:title', async (req, res) => {
    const result = await Promise.resolve(
        Object.values(books).filter(book =>
            book.title.toLowerCase() ===
            req.params.title.toLowerCase()
        )
    );

    res.json(result);
});

public_users.get('/review/:isbn', (req, res) => {
    const book = books[req.params.isbn];

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    res.json(book.reviews);
});

const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function getAllBooks() {
    const response = await axios.get(BASE_URL + '/');
    return response.data;
}

async function getBookByISBN(isbn) {
    const response = await axios.get(
        BASE_URL + '/isbn/' + isbn
    );
    return response.data;
}

async function getBooksByAuthor(author) {
    const response = await axios.get(
        BASE_URL + '/author/' + encodeURIComponent(author)
    );
    return response.data;
}

async function getBooksByTitle(title) {
    const response = await axios.get(
        BASE_URL + '/title/' + encodeURIComponent(title)
    );
    return response.data;
}

module.exports.general = public_users;
