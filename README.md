# Mongoose Practice — Fruits and People

This is a small Node.js practice file from when I was learning MongoDB with Mongoose. It is not a full app — just a script I used to understand schemas, models, and relationships between documents.

The script connects to a local MongoDB database called `fruitsDB`. It defines a fruit schema with name, rating, and review, and a person schema with name and age. A person can have a favourite fruit embedded inside their document.

I practiced inserting many documents at once with `insertMany`, reading them back with `find`, and updating a person's favourite fruit. The commented-out lines are earlier experiments I kept for reference.

## How to run it

You need Node.js and MongoDB running locally:

```
npm install
node app.js
```

Fuad Tafese — github.com/fuad-tafese-dev
