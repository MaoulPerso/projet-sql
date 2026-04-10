const q14 = `
WITH pokemon_stats AS (
    SELECT
        p.pokemon_id,
        p.name,
        p.pokedex_number,
        t.name AS type_name,
        t.type_id,
        SUM(s.value) AS total_base_stats,
        MAX(CASE WHEN s.base_stat_id = 1 THEN s.value END) AS hp,
        MAX(CASE WHEN s.base_stat_id = 2 THEN s.value END) AS attack,
        MAX(CASE WHEN s.base_stat_id = 3 THEN s.value END) AS defense,
        MAX(CASE WHEN s.base_stat_id = 4 THEN s.value END) AS spe_attack,
        MAX(CASE WHEN s.base_stat_id = 5 THEN s.value END) AS spe_defense,
        MAX(CASE WHEN s.base_stat_id = 6 THEN s.value END) AS speed
    FROM
        pokemon p
    JOIN
        pokemon_type pt ON p.pokemon_id = pt.pokemon_id
    JOIN
        type t ON pt.type_id = t.type_id
    JOIN
        pokemon_ability pa ON p.pokemon_id = pa.pokemon_id
    JOIN
        base_stat s ON p.pokemon_id = s.pokemon_id
    GROUP BY
        p.pokemon_id, p.name, p.pokedex_number, t.name, t.type_id
),

ranked_pokemon AS (
    SELECT
        type_id,
        type_name,
        name,
        pokedex_number,
        total_base_stats,
        hp,
        attack,
        defense,
        spe_attack,
        spe_defense,
        speed,
        ROW_NUMBER() OVER (
            PARTITION BY type_id, stat_name
            ORDER BY stat_value DESC, total_base_stats DESC, pokedex_number ASC
        ) AS stat_rank
    FROM (
        SELECT
            type_id,
            type_name,
            name,
            pokedex_number,
            total_base_stats,
            'hp' AS stat_name,
            hp AS stat_value,
            attack,
            defense,
            spe_attack,
            spe_defense,
            speed
        FROM pokemon_stats
        UNION ALL
        SELECT
            type_id,
            type_name,
            name,
            pokedex_number,
            total_base_stats,
            'attack' AS stat_name,
            attack AS stat_value,
            attack,
            defense,
            spe_attack,
            spe_defense,
            speed
        FROM pokemon_stats
        UNION ALL
        SELECT
            type_id,
            type_name,
            name,
            pokedex_number,
            total_base_stats,
            'defense' AS stat_name,
            defense AS stat_value,
            attack,
            defense,
            spe_attack,
            spe_defense,
            speed
        FROM pokemon_stats
        UNION ALL
        SELECT
            type_id,
            type_name,
            name,
            pokedex_number,
            total_base_stats,
            'spe_attack' AS stat_name,
            spe_attack AS stat_value,
            attack,
            defense,
            spe_attack,
            spe_defense,
            speed
        FROM pokemon_stats
        UNION ALL
        SELECT
            type_id,
            type_name,
            name,
            pokedex_number,
            total_base_stats,
            'spe_defense' AS stat_name,
            spe_defense AS stat_value,
            attack,
            defense,
            spe_attack,
            spe_defense,
            speed
        FROM pokemon_stats
        UNION ALL
        SELECT
            type_id,
            type_name,
            name,
            pokedex_number,
            total_base_stats,
            'speed' AS stat_name,
            speed AS stat_value,
            attack,
            defense,
            spe_attack,
            spe_defense,
            speed
        FROM pokemon_stats
    ) AS stats
)

SELECT
    type_name AS "Type",
    MAX(CASE WHEN stat_name = 'hp' THEN name END) AS "HP",
    MAX(CASE WHEN stat_name = 'attack' THEN name END) AS "Attaque",
    MAX(CASE WHEN stat_name = 'defense' THEN name END) AS "Défense",
    MAX(CASE WHEN stat_name = 'spe_attack' THEN name END) AS "Spé. Attaque",
    MAX(CASE WHEN stat_name = 'spe_defense' THEN name END) AS "Spé. Défense",
    MAX(CASE WHEN stat_name = 'speed' THEN name END) AS "Vitesse"
FROM
    ranked_pokemon
WHERE
    stat_rank = 1
GROUP BY
    type_id, type_name
ORDER BY
    type_id;
`;

module.exports = q14;
