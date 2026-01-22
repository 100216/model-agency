"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { type Model, initialModels, initialPendingModels } from "./models-data"

type ModelsContextType = {
  models: Model[]
  pendingModels: Model[]
  addPendingModel: (model: Omit<Model, "id" | "approved" | "createdAt">) => void
  approveModel: (id: string) => void
  rejectModel: (id: string) => void
  getModelById: (id: string) => Model | undefined
  getModelByEmail: (email: string) => Model | undefined // Added for login
  updateModel: (id: string, updates: Partial<Model>) => void // Added for profile editing
}

const ModelsContext = createContext<ModelsContextType | null>(null)

export function ModelsProvider({ children }: { children: ReactNode }) {
  const [models, setModels] = useState<Model[]>(initialModels)
  const [pendingModels, setPendingModels] = useState<Model[]>(initialPendingModels)

  const addPendingModel = (modelData: Omit<Model, "id" | "approved" | "createdAt">) => {
    const newModel: Model = {
      ...modelData,
      id: `pending-${Date.now()}`,
      approved: false,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setPendingModels((prev) => [...prev, newModel])
  }

  const approveModel = (id: string) => {
    const model = pendingModels.find((m) => m.id === id)
    if (model) {
      const approvedModel = { ...model, id: `model-${Date.now()}`, approved: true }
      setModels((prev) => [...prev, approvedModel])
      setPendingModels((prev) => prev.filter((m) => m.id !== id))
    }
  }

  const rejectModel = (id: string) => {
    setPendingModels((prev) => prev.filter((m) => m.id !== id))
  }

  const getModelById = (id: string) => {
    return models.find((m) => m.id === id)
  }

  const getModelByEmail = (email: string) => {
    return models.find((m) => m.email === email && m.approved)
  }

  const updateModel = (id: string, updates: Partial<Model>) => {
    setModels((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)))
  }

  return (
    <ModelsContext.Provider
      value={{
        models,
        pendingModels,
        addPendingModel,
        approveModel,
        rejectModel,
        getModelById,
        getModelByEmail,
        updateModel,
      }}
    >
      {children}
    </ModelsContext.Provider>
  )
}

export function useModels() {
  const context = useContext(ModelsContext)
  if (!context) {
    throw new Error("useModels must be used within ModelsProvider")
  }
  return context
}
