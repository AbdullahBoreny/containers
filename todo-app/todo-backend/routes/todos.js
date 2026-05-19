const express = require('express');
const { Todo } = require('../mongo');
const router = express.Router();
const client = require('../redis/index');
let todoCount = 0;
router.get('/', async (_, res) => {
  const todos = await Todo.find({});
  res.send(todos);
});
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);
  res.json(todo);
});
router.put('/:id', async (req, res) => {
  const { text, done } = req.body;
  const { id } = req.params;
  const todo = await Todo.replaceOne({ _id: id }, { text: text, done: done });
  res.json(todo);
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

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params;
  req.todo = await Todo.findById(id);
  if (!req.todo) return res.sendStatus(404);

  next();
};

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await req.todo.delete();
  res.sendStatus(200);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  res.sendStatus(405); // Implement this
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  res.sendStatus(405); // Implement this
});

router.use('/:id', findByIdMiddleware, singleRouter);


module.exports = router;
