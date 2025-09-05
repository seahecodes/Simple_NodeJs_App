const { MongoClient } = require('mongodb');

async function populate() {
  const url = 'mongodb://localhost:27017';
  const dbName = 'users_db';
  const client = new MongoClient(url);

  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('users');

    await collection.deleteMany({});

    const users = [];
    for (let i = 1; i <= 1000; i++) {
      users.push({
        name: `User ${i}`,
        email: `user${i}@example.com`,
        age: Math.floor(Math.random() * (60 - 18 + 1)) + 18
      });
    }

    const result = await collection.insertMany(users);
    console.log(`Inserted ${result.insertedCount} users`);
  } catch (err) {
    console.error('Error populating data:', err);
  } finally {
    await client.close();
  }
}

populate();
