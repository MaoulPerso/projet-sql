const q10 = `
WITH ranked_moves AS (
    SELECT
        t.name AS "Type",
        m.name AS "Capacité",
        m.power AS "Puissance",
        ROW_NUMBER() OVER (PARTITION BY t.name ORDER BY m.power DESC) AS max_rank,
        ROW_NUMBER() OVER (PARTITION BY t.name ORDER BY m.power ASC) AS min_rank
    FROM
        move m
    JOIN
        type t ON m.type_id = t.type_id
    WHERE
        m.power IS NOT NULL
)
SELECT
    max_r."Type",
    max_r."Capacité" AS "Meilleure capacité",
    max_r."Puissance" AS "Meilleure puissance",
    min_r."Capacité" AS "Pire capacité",
    min_r."Puissance" AS "Pire puissance"
FROM
    ranked_moves max_r
JOIN
    ranked_moves min_r ON max_r."Type" = min_r."Type"
WHERE
    max_r.max_rank = 1
    AND min_r.min_rank = 1
ORDER BY
    max_r."Type";
`;

module.exports = q10;
