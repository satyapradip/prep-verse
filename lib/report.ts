export const reportQuery = `SELECT r.name, COUNT(*) AS joined_rows,
       COUNT(t.id) AS tickets
FROM routes AS r
LEFT JOIN tickets AS t ON t.route_id = r.id
GROUP BY r.id, r.name
ORDER BY r.id`;
