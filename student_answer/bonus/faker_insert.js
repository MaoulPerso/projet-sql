const { faker } = require("@faker-js/faker");
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("../data/database.db");

// UTILS
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
  });
}

// INSERT GENRES
async function insertGenres() {
  const genres = [
    "Action", "Comedy", "Drama", "Thriller", "Horror",
    "Science Fiction", "Fantasy", "Romance", "Animation", "Adventure"
  ];

  for (const name of genres) {
    await run("INSERT INTO genre (name) VALUES (?)", [name]);
  }
}

// INSERT LANGUAGES
async function insertLanguages() {
  const languages = [
    ["en", "English"],
    ["fr", "French"],
    ["es", "Spanish"],
    ["de", "German"],
    ["jp", "Japanese"]
  ];

  for (const [code, name] of languages) {
    await run("INSERT INTO language (code, name) VALUES (?, ?)", [code, name]);
  }
}

// INSERT COMPANIES
async function insertCompanies() {
  for (let i = 0; i < 100; i++) {
    await run(
      "INSERT INTO production_company (name, origin_country) VALUES (?, ?)",
      [
        faker.company.name(),
        faker.location.countryCode()
      ]
    );
  }
}

// INSERT PERSONS
async function insertPersons() {
  for (let i = 0; i < 200; i++) {
    await run(
      `INSERT INTO person (firstName, lastName, birthDate, popularity, gender_id)
       VALUES (?, ?, ?, ?, ?)`,
      [
        faker.person.firstName(),
        faker.person.lastName(),
        faker.date.birthdate({ min: 1950, max: 2005, mode: "year" }).toISOString(),
        faker.number.float({ min: 0, max: 100 }),
        faker.number.int({ min: 1, max: 2 })
      ]
    );
  }
}

// INSERT MOVIES
async function insertMovies() {
  for (let i = 0; i < 150; i++) {
    await run(
      `INSERT INTO movie
      (adult, budget, original_language, original_title, overview,
       popularity, status, title, vote_average, vote_count)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        faker.datatype.boolean(),
        faker.number.int({ min: 100000, max: 200000000 }),
        "en",
        faker.lorem.words(3),
        faker.lorem.paragraph(),
        faker.number.float({ min: 0, max: 100 }),
        "Released",
        faker.lorem.words(3),
        faker.number.float({ min: 0, max: 10, precision: 0.1 }),
        faker.number.int({ min: 0, max: 50000 })
      ]
    );
  }
}

// MAIN
async function main() {
  try {
    console.log("Insertion des données...");

    await insertGenres();
    await insertLanguages();
    await insertCompanies();
    await insertPersons();
    await insertMovies();

    console.log("✅ Base de données remplie avec succès !");
    db.close();
  } catch (err) {
    console.error("❌ Erreur :", err);
    db.close();
  }
}

main();
