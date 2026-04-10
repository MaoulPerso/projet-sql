const q15 = `
SELECT
    t.name AS Type,

    IFNULL(
        CAST(
            SUM(CASE WHEN p.pokedex_number BETWEEN 1 AND 151 THEN ps.total_stat END) * 1.0 /
            COUNT(CASE WHEN p.pokedex_number BETWEEN 1 AND 151 THEN 1 END)
        AS INTEGER), 0
    ) AS "Moyenne gen 1 total stat",

    IFNULL(
        CAST(
            SUM(CASE WHEN p.pokedex_number BETWEEN 252 AND 386 THEN ps.total_stat END) * 1.0 /
            COUNT(CASE WHEN p.pokedex_number BETWEEN 252 AND 386 THEN 1 END)
        AS INTEGER), 0
    ) AS "Moyenne gen 3 total stat",

    IFNULL(
        CAST(
            SUM(CASE WHEN p.pokedex_number BETWEEN 494 AND 649 THEN ps.total_stat END) * 1.0 /
            COUNT(CASE WHEN p.pokedex_number BETWEEN 494 AND 649 THEN 1 END)
        AS INTEGER), 0
    ) AS "Moyenne gen 5 total stat",

    IFNULL(
        CAST(
            SUM(CASE WHEN p.pokedex_number BETWEEN 722 AND 807 THEN ps.total_stat END) * 1.0 /
            COUNT(CASE WHEN p.pokedex_number BETWEEN 722 AND 807 THEN 1 END)
        AS INTEGER), 0
    ) AS "Moyenne gen 7 total stat"

FROM type t
JOIN pokemon_type pt ON t.type_id = pt.type_id
JOIN pokemon p ON pt.pokemon_id = p.pokemon_id
JOIN (
    SELECT
        pokemon_id,
        hp + attack + defense + spe_attack + spe_defense + speed AS total_stat
    FROM base_stat
) ps ON p.pokemon_id = ps.pokemon_id

GROUP BY t.type_id
ORDER BY t.type_id;
`;

module.exports = q15;
