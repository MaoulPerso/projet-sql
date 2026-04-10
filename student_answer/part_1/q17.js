const q17 = `
SELECT
    T.name AS Type,

    COUNT(M.move_id) AS "Nombre capacités",

    -- % Capacité précision 100%
    ROUND(SUM(CASE WHEN M.accuracy = 100 THEN 1 ELSE 0 END) * 100.0 / COUNT(M.move_id), 2) || '%' AS "Capacité précision 100%",

    -- % Capacité catégorie 'Physique'
    ROUND(SUM(CASE WHEN M.category = 'Physique' THEN 1 ELSE 0 END) * 100.0 / COUNT(M.move_id), 2) || '%' AS "Pourcentage capacité physique",

    -- % Capacité catégorie 'Spéciale'
    ROUND(SUM(CASE WHEN M.category = 'Spéciale' THEN 1 ELSE 0 END) * 100.0 / COUNT(M.move_id), 2) || '%' AS "Pourcentage capacité spéciale",

    -- % Capacité catégorie 'Statut'
    ROUND(SUM(CASE WHEN M.category = 'Statut' THEN 1 ELSE 0 END) * 100.0 / COUNT(M.move_id), 2) || '%' AS "Pourcentage capacité statut",

    -- % Capacité faible (power <= 40)
    ROUND(SUM(CASE WHEN M.power <= 40 THEN 1 ELSE 0 END) * 100.0 / COUNT(M.move_id), 2) || '%' AS "Pourcentage capacité faible",

    -- % Capacité forte (power >= 100)
    ROUND(SUM(CASE WHEN M.power >= 100 THEN 1 ELSE 0 END) * 100.0 / COUNT(M.move_id), 2) || '%' AS "Pourcentage capacité forte"

FROM
    type T
JOIN
    move M ON T.type_id = M.type_id
GROUP BY
    T.name, T.type_id
ORDER BY
    CASE T.name
        WHEN 'Acier' THEN 1
        WHEN 'Combat' THEN 2
        WHEN 'Dragon' THEN 3
        WHEN 'Eau' THEN 4
        WHEN 'Electrik' THEN 5
        WHEN 'Fée' THEN 6
        WHEN 'Feu' THEN 7
        WHEN 'Glace' THEN 8
        WHEN 'Insecte' THEN 9
        WHEN 'Normal' THEN 10
        WHEN 'Plante' THEN 11
        WHEN 'Poison' THEN 12
        WHEN 'Psy' THEN 13
        WHEN 'Roche' THEN 14
        WHEN 'Sol' THEN 15
        WHEN 'Spectre' THEN 16
        WHEN 'Ténèbres' THEN 17
        WHEN 'Vol' THEN 18
    END;
`;

module.exports = q17;
 