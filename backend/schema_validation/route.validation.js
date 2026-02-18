const { body, param } = require('express-validator')



const getTodoValidator = [
	param("id").isInt().withMessage("ID must be a number")
]


const addTodoValidator = [
	body("title").trim().notEmpty().withMessage('Title is required'),
	body("completed").isBoolean().withMessage('completed must be a boolean')
]


const updateTodoValidator = [
	param('id').isInt().withMessage('ID must be a number'),
	body("title").trim().notEmpty().withMessage("Title is required"),
	body("completed").isBoolean().withMessage("completed must be a boolean")
]

const deleteTodoValidator = [
	param("id").isInt().withMessage('ID must be a number')
]

module.exports = {
	getTodoValidator,
	addTodoValidator,
	updateTodoValidator,
	deleteTodoValidator
}
