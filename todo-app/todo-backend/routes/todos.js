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

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params;
  req.todo = await Todo.findById(id);
  console.log(id)
  if (!req.todo) return res.sendStatus(404);

  next();
};

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {

  await Todo.deleteOne(req.todo._id)
  res.sendStatus(200);
});

singleRouter.get('/', async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findById(id);
  res.json(todo);
});
singleRouter.put('/', async (req, res) => {
  const { text, done } = req.body;
  const { id } = req.params;
  const todo = await Todo.replaceOne({ _id: id }, { text: text, done: done });
  res.json(todo);
});

router.use('/:id', findByIdMiddleware, singleRouter);


module.exports = router;
