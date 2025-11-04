"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import type { Task } from "@/types/task"
import { Trash2, Edit2, Check, X } from "lucide-react"

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newTitle: string) => void
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)

  const handleEdit = () => {
    if (editTitle.trim() && editTitle !== task.title) {
      onEdit(task.id, editTitle.trim())
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setIsEditing(false)
  }

  return (
    <Card className="p-4 transition-all hover:shadow-md">
      <div className="flex items-center gap-3">
        <Checkbox checked={task.completed} onCheckedChange={() => onToggle(task.id)} className="mt-0.5" />

        {isEditing ? (
          <div className="flex flex-1 gap-2">
            <Input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleEdit()
                if (e.key === "Escape") handleCancel()
              }}
              className="flex-1"
              autoFocus
            />
            <Button size="icon" variant="ghost" onClick={handleEdit}>
              <Check className="h-4 w-4" />
              <span className="sr-only">Guardar</span>
            </Button>
            <Button size="icon" variant="ghost" onClick={handleCancel}>
              <X className="h-4 w-4" />
              <span className="sr-only">Cancelar</span>
            </Button>
          </div>
        ) : (
          <>
            <span
              className={`flex-1 text-sm ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
            >
              {task.title}
            </span>
            <div className="flex gap-1">
              <Button size="icon" variant="ghost" onClick={() => setIsEditing(true)} disabled={task.completed}>
                <Edit2 className="h-4 w-4" />
                <span className="sr-only">Editar</span>
              </Button>
              <Button size="icon" variant="ghost" onClick={() => onDelete(task.id)}>
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Eliminar</span>
              </Button>
            </div>
          </>
        )}
      </div>
    </Card>
  )
}
