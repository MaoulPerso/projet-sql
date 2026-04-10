const q13 = `
WITH pokemon_types AS (
    SELECT
        p.pokemon_id,
        p.name AS "Nom du pokemon",
        t.type_id
    FROM
        pokemon p
    JOIN
        pokemon_type pt ON p.pokemon_id = pt.pokemon_id
    JOIN
        type t ON pt.type_id = t.type_id
),
move_types AS (
    SELECT
        pm.pokemon_id,
        m.move_id,
        m.type_id
    FROM
        pokemon_move pm
    JOIN
        move m ON pm.move_id = m.move_id
),
pokemon_same_type_moves AS (
    SELECT
        pt."Nom du pokemon",
        pt.pokemon_id,
        COUNT(mt.move_id) AS "Nombre capacité avec le même type"
    FROM
        pokemon_types pt
    JOIN
        move_types mt ON pt.pokemon_id = mt.pokemon_id AND pt.type_id = mt.type_id
    GROUP BY
        pt.pokemon_id, pt."Nom du pokemon"
)
SELECT
    "Nom du pokemon",
    "Nombre capacité avec le même type"
FROM
    pokemon_same_type_moves
ORDER BY
    "Nombre capacité avec le même type" DESC,
    "Nom du pokemon" ASC
LIMIT 10;
`;

module.exports = q13;
