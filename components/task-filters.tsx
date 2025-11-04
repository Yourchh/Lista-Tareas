"use client"

import { Button } from "@/components/ui/button"
import type { FilterType } from "@/types/task"

interface TaskFiltersProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
}

export function TaskFilters({ currentFilter, onFilterChange }: TaskFiltersProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "Todas" },
    { value: "active", label: "Activas" },
    { value: "completed", label: "Completadas" },
  ]

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={currentFilter === filter.value ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  )
}
