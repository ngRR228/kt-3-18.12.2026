const test = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./kt-3-18.12.2026/scripts');

test('Book stores its title and author', () => {
  const book = new Book('Dune', 'Frank Herbert');

  assert.equal(book.title, 'Dune');
  assert.equal(book.author, 'Frank Herbert');
});

test('Book.getInfo returns the title and author', () => {
  const book = new Book('Dune', 'Frank Herbert');

  assert.equal(book.getInfo(), 'title: Dune , author: Frank Herbert');
});

test('Book.changeTitle updates the title', () => {
  const book = new Book('Dune', 'Frank Herbert');

  book.changeTitle('Dune Messiah');

  assert.equal(book.title, 'Dune Messiah');
});

test('EBook inherits title and author from Book and stores its format', () => {
  const ebook = new EBook('Dune', 'Frank Herbert', 'epub');

  assert.equal(ebook.title, 'Dune');
  assert.equal(ebook.author, 'Frank Herbert');
  assert.equal(ebook.format, 'epub');
  assert.ok(ebook instanceof Book);
});

test('EBook.getFileName returns the title with its file format', () => {
  const ebook = new EBook('Dune', 'Frank Herbert', 'epub');

  assert.equal(ebook.getFileName(), 'Dune.epub');
});
