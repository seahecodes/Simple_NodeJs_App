# Simple_NodeJs_App

## Step 1: Installing MongoDB on macOS
### Install MongoDB Community Edition.

1. Tap the MongoDB Homebrew Tap:
```bash
brew tap mongodb/brew
```

2. Update Homebrew:
```bash
brew update
```

3. Install MongoDB:
```bash
brew install mongodb-community@8.0
```
This also installs mongosh (MongoDB shell).

## Step 2: Starting MongoDB Locally
### Run MongoDB as a background service.

1. Start MongoDB:
```bash
brew services start mongodb/brew/mongodb-community@8.0
```

2. Verify MongoDB:
```bash
mongosh
```
You should see a prompt like test>. Type exit to quit.

3. Command to stop mongodb
```bash
brew services stop mongodb/brew/mongodb-community@8.0
```


## Step 3: Setting Up the Project Directory

1. Create directory:
```bash
mkdir Simple_NodeJs_App
cd Simple_NodeJs_App
```

2. Initialize Node.js project:
```bash
npm init -y
```

3. Install dependencies:
```bash
npm install mongodb express
```


## Step 4: Creating the Database, Collection, and Inserting Sample Records
* MongoDB auto-creates databases and collections on the first insert.
* Use database: users_db
* Use collection: users

### 1. Run the populate js script which creates the db, table and inserts 1000 sample records
```bash
node populate.js
```
Output: Inserted 1000 users

2. Verify data
```bash
mongosh
use users_db
db.users.find().limit(5)
exit
```

## Step 5: Running the API
* Ensure MongoDB is running.
* Start Express server:
```bash
node index.js
```
Console output: `Server running at http://localhost:3000`


Step 6: Testing the API
```bash
mongosh
use users_db
db.users.findOne({ age: { $gt: 21 } })
```

### Test with curl:

1. Success (user exists and age > 21):
```bash
curl http://localhost:3000/users/68ba21f3ce9fac436e0b0c54
```

Output: {"_id":"68ba21f3ce9fac436e0b0c54","name":"User 1","email":"user1@example.com","age":52}

2. Not Found (no user or age <= 21):
```bash
curl http://localhost:3000/users/68ba21f3ce9fac436e0b0c65
```
Output: {"error":"User not found"}

3. Invalid ID:
```bash
curl http://localhost:3000/users/invalid
```
Output: {"error":"Invalid user ID format. Must be a valid 24-character hex string."}














