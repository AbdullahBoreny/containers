const express = require('express');
const { Todo } = require('../mongo');
const router = express.Router();
const client = require('../redis/index');
let added_todos = 0;
router.get('/', async (_, res) => {
  const todos = await Todo.find({});
  res.send(todos);
});


router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: req.body.done
  });
  added_todos++;
  await client.set("added_todos", added_todos);
  res.send(todo);
});


const singleRouter = express.Router();



/* DELETE todo. */
singleRouter.delete('/:id', async (req, res) => {
  const { id } = req.params;
  await Todo.findByIdAndDelete(id);
  res.sendStatus(200);
});

singleRouter.get('/:id', async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);
  res.json(todo);
});
singleRouter.put('/:id', async (req, res) => {
  const { text, done } = req.body;
  const { id } = req.params;

  const todo = await Todo.findByIdAndUpdate(
    id,
    { text, done },
    { new: true }
  );

  res.json(todo);
});

router.use(singleRouter);

module.exports = router;
