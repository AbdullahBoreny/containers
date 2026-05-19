const express = require('express');
const { Todo } = require('../mongo');
const router = express.Router();
const client = require('../redis/index');
let todoCount = 0;
router.get('/', async (_, res) => {
  const todos = await Todo.find({});
  res.send(todos);
});


router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: req.body.done
  });
  todoCount++;
  await client.set("count", todoCount);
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

  const todo = await Todo.replaceOne({ _id: id }, { text: text, done: true });
  res.json(todo);
});


router.use(singleRouter);

module.exports = router;
