const q8 = `
SELECT
  type.name AS "Nom du type",
  COUNT(pt.pokemon_id) AS "Nombre de pokemon",
  SUM(CASE WHEN pt.slot = 1 THEN 1 ELSE 0 END) AS "Nombre de pokemon avec le type slot 1",
  SUM(CASE WHEN pt.slot = 2 THEN 1 ELSE 0 END) AS "Nombre de pokemon avec le type slot 2"
FROM type
LEFT JOIN pokemon_type AS pt ON type.type_id = pt.type_id
GROUP BY type.type_id
ORDER BY 
  COUNT(pt.pokemon_id) DESC,
  SUM(CASE WHEN pt.slot = 1 THEN 1 ELSE 0 END) DESC;
`;

module.exports = q8;