const express = require('express');
const router = express.Router();
const client = require('../redis/index');

const configs = require('../util/config');

let visits = 0;

/* GET index data. */
router.get('/', async (req, res) => {
  visits++;

  res.send({
    ...configs,
    visits
  });
});
router.get('/statistics', async (req, res) => {
  let added_todos = Number(await client.get("added_todos"));
  res.json({ added_todos });
});

module.exports = router;
