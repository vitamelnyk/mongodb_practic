import MongoClient from 'mongodb';
const url = 'mongodb://localhost:27017/student_db';
async function runMongoDBSetup() {
    const client = new MongoClient.MongoClient(url);
    try {
        await client.connect();
        console.log("1. Успішне підключення до MongoDB Server.");

        const db = client.db("student_db");
        console.log(`2. База даних '${db.databaseName}' обрана.`);

        await createAndInsertData(db);
    } catch (err) {
        console.error("Виникла помилка підключення/операції");
    } finally {
        await client.close();
        console.log("З'єднання закрито. Роботу завершено.");
    }
}

async function createAndInsertData(db) {
    const collectionName = "groups";

    try {
        await db.createCollection(collectionName);
        console.log(`3. Колекція '${collectionName}' створена.`);
    } catch (err) {
        if (err.code === 48) {
            console.log(`Колекція '${collectionName}' вже існує.`);
        } else {
            throw err;
        }
    }
    
    await insertInitialData(db);
}

async function insertInitialData(db) {
    const groupsCollection = db.collection("groups");
    const document = {
        name: "WEB-21",
        curator: "Mr.Smith",
        student_count: 28
    }
    const result = await groupsCollection.insertOne(document);
    console.log(`4. Документ вставлено. ID: ${result.insertedId}`);

    await insertMultipleDate(db);
}

async function insertMultipleDate(db) {
    const studentsCollection = db.collection("students");
    const documents = [
        { name: "Олена", specialty: "Frontend", group: "WEB-21" },
        { name: "Микола", specialty: "Backend", group: "WEB-21" },
        { name: "Ірина", specialty: "QA", group: "QA-22" }
    ];
    const result = await studentsCollection.insertMany(documents);
    console.log(`5. Вставлено ${result.insertedCount} нових студентів.`);
}
runMongoDBSetup();