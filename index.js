const express = require('express');
const app = express();
const PORT = 3001;
const data = {
    "book":[
    {id: 101,title: "The Hobbit", author:"J.R.R Tolkien ", genre:"Fantasy", published_year:"1937",quantity: "50",publisher: "George Allen & Unwin"},
    {id: 102,title:"The Lord of the Rings",author: "J.R.R Tolkin",genre: "Fantasy",published_year:"1954",quantity:"75", publisher: "George Allen & Unwin"},
    {id: 103,title: "Dune", author: "Frank Herbert", genre: "Science Fiction", published_year:"1965", quantity:"40", publisher:"Chilton Books"},
    {id: 104,title: "1984", author: "George Orwell", genre: "Dystopian Fiction", published_year:"1949", quantity:"60", publisher:"Secker & Warburg"},
    {id: 105,title: "To Kill a Mockingbird", author:"Harper Lee ", genre:"Classic Fiction", published_year:"1960",quantity: "55",publisher: "J.B.Lippincott & Co"},
    {id: 106,title:"The Hitchhiker's Guide to the Galaxy",author: "Douglas Adams",genre: "Science Fiction Comedy",published_year:"1979",quantity:"30", publisher: "Pan Books"},
    {id: 107,title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", published_year:"1813", quantity:"25", publisher:"T. Egerton, Whitehall"},
    {id: 108,title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", genre: "Non-Fiction", published_year:"2011", quantity:"90", publisher:"Hebrew University of Jerusalem"},
    {id: 109,title: "Harry Potter and the Sorcerer's Stone", author: "J.K.Rowling", genre: "Fantasy", published_year:"1997", quantity:"150", publisher:"Bloombury Publishing"},
    
    ]
};


app.use(express.json());

app.get("/api/developer", (req, res)=>{
    res.status(200).json({developer:"Diana Brazil"})
    
});

  app.get("/api/books", (req,res)=>{
    res.status(200).json({books});
  });
  app.get("/api/books/few",(req, res)=>{
    res.status(200).json({books});
  });

  app.get("/api/books/id",(req,res)=>{
    res.status(200).json({books});
  });
  app.post("/api/books/add",(req,res)=>{
    
  })
