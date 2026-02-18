"use client"

import React, { useEffect, useState, useRef } from "react"
import { toast } from "react-hot-toast"

const API_URL = "http://localhost:5000/api"

type Todo = {
	id: number
	title: string
	completed: boolean
	createdAt: string
}

const Page = () => {
	const [todos, setTodos] = useState<Todo[]>([])
	const [title, setTitle] = useState("")
	const [loading, setLoading] = useState(true)
	const [editingId, setEditingId] = useState<number | null>(null)
	const [editTitle, setEditTitle] = useState("")
	const editInputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		const fetchTodos = async () => {
			try {
				const res = await fetch(`${API_URL}/todos`)
				if (!res.ok) throw new Error("Failed to fetch todos")
				const data = await res.json()
				setTodos(Array.isArray(data) ? data : [])
			} catch (error: any) {
				toast.error(error.message)
			} finally {
				setLoading(false)
			}
		}
		fetchTodos()
	}, [])

	useEffect(() => {
		if (editingId !== null) editInputRef.current?.focus()
	}, [editingId])

	const addTodo = async () => {
		if (!title.trim()) return toast.error("Title is required")
		try {
			const res = await fetch(`${API_URL}/todos`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ title, completed: false }),
			})
			if (!res.ok) throw new Error("Failed to add todo")
			const data = await res.json()
			setTodos(prev => [...prev, data.todo])
			setTitle("")
			toast.success("Todo added!")
		} catch (error: any) {
			toast.error(error.message)
		}
	}

	const toggleTodo = async (id: number, completed: boolean) => {
		const todo = todos.find(t => t.id === id)
		if (!todo) return
		try {
			const res = await fetch(`${API_URL}/todos/${id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ title: todo.title, completed: !completed }),
			})
			if (!res.ok) throw new Error("Failed to update todo")
			setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !completed } : t))
		} catch (error: any) {
			toast.error(error.message)
		}
	}

	const saveEdit = async (id: number) => {
		if (!editTitle.trim()) return toast.error("Title cannot be empty")
		const todo = todos.find(t => t.id === id)
		if (!todo) return
		try {
			const res = await fetch(`${API_URL}/todos/${id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ title: editTitle.trim(), completed: todo.completed }),
			})
			if (!res.ok) throw new Error("Failed to update todo")
			const data = await res.json()
			setTodos(prev => prev.map(t => t.id === id ? { ...t, title: data.todo.title } : t))
			setEditingId(null)
			toast.success("Todo updated!")
		} catch (error: any) {
			toast.error(error.message)
		}
	}

	const deleteTodo = async (id: number) => {
		try {
			const res = await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" })
			if (!res.ok) throw new Error("Failed to delete todo")
			setTodos(prev => prev.filter(t => t.id !== id))
			toast.success("Todo deleted!")
		} catch (error: any) {
			toast.error(error.message)
		}
	}

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50">
				<p className="text-gray-500 text-lg">Loading...</p>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gray-50 py-10 px-4">
			<div className="max-w-lg mx-auto">

				{/* Header */}
				<h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">📝 Todo App</h1>
				<p className="text-center text-gray-400 text-sm mb-6">
					{todos.length === 0
						? "No tasks yet"
						: `${todos.filter(t => t.completed).length} / ${todos.length} completed`}
				</p>

				{/* Add Todo */}
				<div className="flex gap-2 mb-6">
					<input
						type="text"
						placeholder="Add a new task..."
						value={title}
						onChange={e => setTitle(e.target.value)}
						onKeyDown={e => e.key === "Enter" && addTodo()}
						className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white shadow-sm outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
					/>
					<button
						onClick={addTodo}
						className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-colors"
					>
						+ Add
					</button>
				</div>

				{/* Todo List */}
				{todos.length === 0 ? (
					<div className="text-center py-16">
						<p className="text-4xl mb-2">☑️</p>
						<p className="text-sm text-gray-400">Add a task to get started</p>
					</div>
				) : (
					<ul className="space-y-2">
						{todos.map(todo => (
							<li key={todo.id} className="bg-white border border-gray-100 rounded-lg px-4 py-3 shadow-sm">
								{editingId === todo.id ? (
									// Edit mode
									<div className="flex gap-2">
										<input
											ref={editInputRef}
											value={editTitle}
											onChange={e => setEditTitle(e.target.value)}
											onKeyDown={e => {
												if (e.key === "Enter") saveEdit(todo.id)
												if (e.key === "Escape") setEditingId(null)
											}}
											className="flex-1 border border-blue-300 rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-200"
										/>
										<button
											onClick={() => saveEdit(todo.id)}
											className="text-green-500 hover:text-green-600 text-sm font-medium px-2"
										>
											✓ Save
										</button>
										<button
											onClick={() => setEditingId(null)}
											className="text-gray-400 hover:text-gray-500 text-sm px-2"
										>
											✕
										</button>
									</div>
								) : (
									// View mode
									<div className="flex items-center gap-3">
										<input
											type="checkbox"
											checked={todo.completed}
											onChange={() => toggleTodo(todo.id, todo.completed)}
											className="w-4 h-4 accent-blue-500 cursor-pointer"
										/>
										<span className={`flex-1 text-sm ${todo.completed ? "line-through text-gray-400" : "text-gray-700"}`}>
											{todo.title}
										</span>
										<button
											onClick={() => { setEditingId(todo.id); setEditTitle(todo.title) }}
											className="text-gray-300 hover:text-blue-400 transition-colors"
											title="Edit"
										>
											✏️
										</button>
										<button
											onClick={() => deleteTodo(todo.id)}
											className="text-gray-300 hover:text-red-400 transition-colors"
											title="Delete"
										>
											🗑️
										</button>
									</div>
								)}
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	)
}

export default Page
