"use client"

import { useState, useEffect } from "react"
import { TaskForm } from "@/components/task-form"
import { TaskList } from "@/components/task-list"
import { TaskFilters } from "@/components/task-filters"
import { TaskStats } from "@/components/task-stats"
import { SearchBar } from "@/components/search-bar"
import type { Task, FilterType } from "@/types/task"

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks")
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const editTask = (id: string, newTitle: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, title: newTitle } : task)))
  }

  // Filter tasks based on filter type and search query
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = filter === "all" ? true : filter === "active" ? !task.completed : task.completed

    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-foreground md:text-5xl">Gestión de Tareas</h1>
          <p className="text-muted-foreground">Organiza tus actividades diarias de manera eficiente</p>
        </div>

        <div className="space-y-6">
          <TaskForm onAddTask={addTask} />

          <TaskStats tasks={tasks} />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TaskFilters currentFilter={filter} onFilterChange={setFilter} />
            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          </div>

          <TaskList tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} onEditTask={editTask} />

          {filteredTasks.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">
                {searchQuery
                  ? "No se encontraron tareas que coincidan con tu búsqueda"
                  : filter === "active"
                    ? "No tienes tareas activas"
                    : filter === "completed"
                      ? "No tienes tareas completadas"
                      : "No hay tareas. Agrega una nueva tarea para comenzar."}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
