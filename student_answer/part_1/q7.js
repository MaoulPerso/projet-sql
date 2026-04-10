const q7 = `
SELECT
  pokemon.pokedex_number AS "N°",
  pokemon.name AS "Nom du pokemon",
  type1.name AS "Type 1",
  COALESCE(type2.name, 'N/A') AS "Type 2"
FROM pokemon
LEFT JOIN pokemon_type AS pt1 ON pokemon.pokemon_id = pt1.pokemon_id AND pt1.slot = 1
LEFT JOIN type AS type1 ON pt1.type_id = type1.type_id
LEFT JOIN pokemon_type AS pt2 ON pokemon.pokemon_id = pt2.pokemon_id AND pt2.slot = 2
LEFT JOIN type AS type2 ON pt2.type_id = type2.type_id
ORDER BY pokemon.pokedex_number ASC;
`;

module.exports = q7;