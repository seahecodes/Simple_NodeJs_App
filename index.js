const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const port = 3000;
const url = 'mongodb://localhost:27017';
const dbName = 'users_db';

app.get('/users/:id', async (req, res) => {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('users');

    let userId;
    try {
      userId = new ObjectId(req.params.id);
    } catch (err) {
      return res.status(400).json({ error: 'Invalid user ID format. Must be a valid 24-character hex string.' });
    }

    const user = await collection.findOne({ _id: userId, age: { $gt: 21 } });

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    await client.close();
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
