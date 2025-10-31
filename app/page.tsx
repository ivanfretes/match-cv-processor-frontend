"use client"

import type React from "react"

import { useState } from "react"
import { Upload, FileText, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export default function FileUploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setResult(null)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      setFile(droppedFile)
      setResult(null)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  const processFile = async () => {
    if (!file) return

    setProcessing(true)
    setProgress(0)
    setResult(null)

    // Simular procesamiento del archivo
    const formData = new FormData()
    formData.append("file", file)

    try {
      // Simular progreso
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Llamar a la API para procesar el archivo
      const response = await fetch("/api/process-file", {
        method: "POST",
        body: formData,
      })

      clearInterval(interval)
      setProgress(100)

      const data = await response.json()

      if (response.ok) {
        setResult({ success: true, message: data.message })
      } else {
        setResult({ success: false, message: data.error || "Error al procesar el archivo" })
      }
    } catch (error) {
      setResult({ success: false, message: "Error de conexión al procesar el archivo" })
    } finally {
      setProcessing(false)
    }
  }

  const resetForm = () => {
    setFile(null)
    setProgress(0)
    setResult(null)
  }

  return (
    <main className="min-h-screen bg-background p-6 flex items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Subir y Procesar Archivo</CardTitle>
          <CardDescription>Selecciona un archivo para subirlo y procesarlo</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Zona de carga de archivos */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
          >
            <input type="file" id="file-input" className="hidden" onChange={handleFileChange} disabled={processing} />
            <label htmlFor="file-input" className="cursor-pointer">
              <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-sm text-foreground mb-2">
                <span className="font-semibold text-primary">Haz clic para subir</span> o arrastra y suelta
              </p>
              <p className="text-xs text-muted-foreground">Soporta PDF, DOC, DOCX, TXT, CSV, XLS, XLSX (máx. 10MB)</p>
            </label>
          </div>

          {/* Archivo seleccionado */}
          {file && (
            <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
              <FileText className="h-8 w-8 text-primary" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!processing && (
                <Button variant="ghost" size="sm" onClick={resetForm}>
                  Eliminar
                </Button>
              )}
            </div>
          )}

          {/* Barra de progreso */}
          {processing && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Procesando archivo...</span>
                <span className="text-foreground font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}

          {/* Resultado */}
          {result && (
            <div
              className={`flex items-start gap-3 p-4 rounded-lg ${
                result.success ? "bg-green-50 dark:bg-green-950/20" : "bg-red-50 dark:bg-red-950/20"
              }`}
            >
              {result.success ? (
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
              )}
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    result.success ? "text-green-900 dark:text-green-100" : "text-red-900 dark:text-red-100"
                  }`}
                >
                  {result.success ? "¡Éxito!" : "Error"}
                </p>
                <p
                  className={`text-sm ${
                    result.success ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"
                  }`}
                >
                  {result.message}
                </p>
              </div>
            </div>
          )}

          {/* Botón de acción */}
          <div className="flex gap-3">
            <Button onClick={processFile} disabled={!file || processing} className="flex-1" size="lg">
              {processing ? "Procesando..." : "Procesar Archivo"}
            </Button>
            {result && (
              <Button onClick={resetForm} variant="outline" size="lg">
                Nuevo Archivo
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
