import { MongoClient } from "mongodb";

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Завдання 1
async function findAllStudents(db) {
  const students = await db.collection("students").find({}).toArray();
  console.log("Усі студенти:");
  console.log(students);
}

async function findFrontendStudents(db) {
  const students = await db.collection("students").find({ specialty: "Frontend" }).toArray();
  console.log('Студенти зі спеціальністю "Frontend":');
  console.log(students);
}

// Завдання 2
async function updateSingleGroup(db) {
  const result = await db.collection("groups").updateOne(
    { name: "WEB-21" },
    { $set: { curator: "Dr. Black" } }
  );

  console.log(`Змінено документів: ${result.modifiedCount}`);
}

async function updateStudentsAge(db) {
    const result = await db.collection("students").updateMany(
        {},
        { $set: { age: 20 } }
    );

    console.log(`Оновлено студентів: ${result.modifiedCount}`)
}

// Завдання 3
async function deleteOneStudent(db) {
    const result = await db.collection("students").deleteOne(
        { name: "Ірина" }
    )

    console.log(`Видалено документів: ${result.deletedCount}`)
}

async function dropCoursesCollection(db) {
    try {
        const result = await db.collection("courses").drop();
        console.log(`Колекцію courses видалено: ${result} `)
    } catch (err) {
        console.log("Колекції courses не існує або її не вдалося видалити.")
    }
}

async function runPersonal() {
    try {
        await client.connect();
        const db = client.db("student_db");

        await findAllStudents(db);
        await findFrontendStudents(db);

        await updateSingleGroup(db);
        await updateStudentsAge(db);

        await deleteOneStudent(db);
        await dropCoursesCollection(db);
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

runPersonal()
