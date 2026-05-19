const express = require('express');
const router = express.Router();
const client = require('../redis/index');

const configs = require('../util/config')

let visits = 0

/* GET index data. */
router.get('/', async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});
router.get('/statistics', async (req, res) => {
  let count = await client.get("count");
  console.log(count)
  res.json({ todoCount: count });
});

module.exports = router;
