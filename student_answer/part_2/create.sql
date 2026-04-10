
-- TABLE genre
CREATE TABLE genre (
    genre_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

-- TABLE keyword
CREATE TABLE keyword (
    keyword_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

-- TABLE language
CREATE TABLE language (
    language_id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL,
    name TEXT NOT NULL
);

-- TABLE production_company
CREATE TABLE production_company (
    company_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    origin_country TEXT
);

-- TABLE gender
CREATE TABLE gender (
    gender_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

-- TABLE department
CREATE TABLE department (
    department_id INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name TEXT NOT NULL
);

-- TABLE person
CREATE TABLE person (
    person_id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    birthDate TEXT,
    popularity REAL,
    gender_id INTEGER,
    FOREIGN KEY (gender_id) REFERENCES gender(gender_id)
);

-- TABLE movie
CREATE TABLE movie (
    movie_id INTEGER PRIMARY KEY AUTOINCREMENT,
    adult BOOLEAN NOT NULL,
    budget INTEGER,
    original_language TEXT,
    original_title TEXT NOT NULL,
    overview TEXT,
    popularity REAL,
    status TEXT,
    title TEXT NOT NULL,
    vote_average REAL,
    vote_count INTEGER
);

-- TABLE movie_genre
CREATE TABLE movie_genre (
    movie_id INTEGER NOT NULL,
    genre_id INTEGER NOT NULL,
    PRIMARY KEY (movie_id, genre_id),
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (genre_id) REFERENCES genre(genre_id)
);

-- TABLE movie_keyword
CREATE TABLE movie_keyword (
    movie_id INTEGER NOT NULL,
    keyword_id INTEGER NOT NULL,
    PRIMARY KEY (movie_id, keyword_id),
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (keyword_id) REFERENCES keyword(keyword_id)
);

-- TABLE movie_language
CREATE TABLE movie_language (
    movie_id INTEGER NOT NULL,
    language_id INTEGER NOT NULL,
    PRIMARY KEY (movie_id, language_id),
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (language_id) REFERENCES language(language_id)
);

-- TABLE movie_company
CREATE TABLE movie_company (
    movie_id INTEGER NOT NULL,
    company_id INTEGER NOT NULL,
    PRIMARY KEY (movie_id, company_id),
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (company_id) REFERENCES production_company(company_id)
);

-- TABLE movie_cast
CREATE TABLE movie_cast (
    movie_cast_id INTEGER PRIMARY KEY AUTOINCREMENT,
    movie_id INTEGER NOT NULL,
    gender_id INTEGER,
    person_id INTEGER NOT NULL,
    character_name TEXT,
    cast_order INTEGER,
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (gender_id) REFERENCES gender(gender_id),
    FOREIGN KEY (person_id) REFERENCES person(person_id)
);

-- TABLE movie_crew
CREATE TABLE movie_crew (
    movie_id INTEGER NOT NULL,
    department_id INTEGER NOT NULL,
    person_id INTEGER NOT NULL,
    job TEXT NOT NULL,
    PRIMARY KEY (movie_id, department_id, person_id),
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (department_id) REFERENCES department(department_id),
    FOREIGN KEY (person_id) REFERENCES person(person_id)
);
