const express = require('express')
const router = express.Router()
const { validationResult } = require('express-validator')
const { getTodoValidator, addTodoValidator, updateTodoValidator, deleteTodoValidator } = require('../schema_validation/route.validation')
let todos = []
let index = 1

function findTodo(id) {
	return todos.find(todo => todo.id === id)
}

router.get('/todos', (req, res) => {
	return res.status(200).json(todos)
})

router.get('/todos/:id', getTodoValidator, (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()){
		return res.status(400).json({ error: errors.array()[0].msg})
	}
	const id = parseInt(req.params.id)
	if (id <= 0) return res.status(400).json({ error: 'Invalid ID'})
	const todo = findTodo(id)
	if (!todo) return res.status(404).json({ error: 'Todo is not found'})
	return res.status(200).json({ message: '',
	todos: todos})
})

router.post('/todos', addTodoValidator, (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()){
		return res.status(400).json({ error: errors.array()[0].msg})
	}
	const { title, completed = false} = req.body
	if (!title || title.trim() === ""){
		return res.status(400).json({ error: 'Title is required'})
	}
	const newTodo = {
		id: index++,
		title: title.trim(),
		completed,
		createdAt: new Date().toISOString()
	}
	todos.push(newTodo)
	return res.status(201).json({ message: 'success',
		todo: newTodo
	})
})

router.put('/todos/:id', updateTodoValidator, (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()){
		return res.status(400).json({ error: errors.array()[0].msg})
	}
	const id = parseInt(req.params.id)
	if (id <= 0) return res.status(400).json({ error: 'Invalid ID'})
	const todo = findTodo(id)
	if (!todo) return res.status(404).json({ error: 'todo is not found'})
	const { title, completed } = req.body
	if (title !== undefined){
		if (title.trim() === '') return res.status(400).json({ error: 'title cannot be empty'})
		todo.title = title.trim()
	}
	if (completed !== undefined){
		todo.completed = completed
	}
	return res.status(200).json({ message: 'success',
		todo: todo
	})
})

router.delete('/todos/:id', deleteTodoValidator, (req, res) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()){
		return res.status(400).json({ error: errors.array()[0].msg})
	}
	const id = parseInt(req.params.id)
	if (id <= 0) return res.status(400).json({ error: 'some error'})
	const todoIndex = todos.findIndex(todo => todo.id === id)
	if (todoIndex === -1) return res.status(404).json({ error: 'todo is not found'})
	const deletedTodo = todos.splice(todoIndex, 1)
	return res.status(200).json({ message: 'deleted successfully',
			todo: deletedTodo[0]
	})
})


module.exports = router
