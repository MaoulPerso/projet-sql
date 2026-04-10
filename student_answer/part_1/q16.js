const q16 = `
WITH
TotalPokemon AS (
    SELECT COUNT(*) AS total FROM pokemon
),

TalentStats AS (
    SELECT
        pa.ability_id,
        COUNT(pa.pokemon_id) AS total_possession,
        SUM(CASE WHEN pa.is_hidden = 1 THEN 1 ELSE 0 END) AS hidden_count
    FROM pokemon_ability pa
    GROUP BY pa.ability_id
),

MaxTalent AS (
    SELECT MAX(total_possession) AS max_count
    FROM TalentStats
),

TypeDominant AS (
    SELECT
        pa.ability_id,
        t.name AS type_name,
        COUNT(*) AS type_count,
        ROW_NUMBER() OVER (
            PARTITION BY pa.ability_id
            ORDER BY COUNT(*) DESC, t.name ASC
        ) AS rn
    FROM pokemon_ability pa
    JOIN pokemon_type pt ON pa.pokemon_id = pt.pokemon_id
    JOIN type t ON pt.type_id = t.type_id
    GROUP BY pa.ability_id, t.type_id
)

SELECT
    a.name AS Talent,

    ts.total_possession AS "Nombre possédant le talent",

    td.type_name AS "Type possédant le plus le talent",

    ROUND(
        ts.total_possession * 100.0 / (SELECT total FROM TotalPokemon),
        2
    ) || '%' AS "Pourcentage possession",

    CASE
        WHEN ts.hidden_count = 0 THEN '0%'
        ELSE ROUND(
            ts.hidden_count * 100.0 / ts.total_possession,
            2
        ) || '%'
    END AS "Pourcentage possession cachée",

    ROUND(
        ts.total_possession * 100.0 / (SELECT max_count FROM MaxTalent),
        2
    ) || '%' AS "Pourcentage par rapport au talent le plus possédé"

FROM ability a
JOIN TalentStats ts ON a.ability_id = ts.ability_id
JOIN TypeDominant td ON a.ability_id = td.ability_id AND td.rn = 1

ORDER BY a.name ASC;
`;

module.exports = q16;
