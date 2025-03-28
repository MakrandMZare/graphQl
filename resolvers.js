let books = [
  { id: "1", title: "1984", author: "George Orwell" },
  { id: "2", title: "To Kill a Mockingbird", author: "Harper Lee" },
];

const resolvers = {
  Query: {
    books: () => books,
  },
  Mutation: {
    addBook: (_, { title, author }) => {
      const newBook = { id: `${books.length + 1}`, title, author };
      books.push(newBook);
      return newBook;
    },
  },
};

module.exports = resolvers;
