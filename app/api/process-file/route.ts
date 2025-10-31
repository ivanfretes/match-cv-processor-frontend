import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No se proporcionó ningún archivo" }, { status: 400 })
    }

    // Validar tamaño del archivo (máx. 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: "El archivo es demasiado grande. Máximo 10MB" }, { status: 400 })
    }

    // Validar tipo de archivo
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
      "text/csv",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Tipo de archivo no permitido" }, { status: 400 })
    }

    // Leer el contenido del archivo
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Aquí puedes procesar el archivo según tus necesidades
    // Por ejemplo: extraer texto, analizar datos, guardar en base de datos, etc.

    console.log("[v0] Archivo recibido:", {
      nombre: file.name,
      tipo: file.type,
      tamaño: file.size,
      bufferLength: buffer.length,
    })

    // Simular procesamiento
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Ejemplo de respuesta exitosa
    return NextResponse.json({
      success: true,
      message: `Archivo "${file.name}" procesado correctamente`,
      data: {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        processedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("[v0] Error al procesar archivo:", error)
    return NextResponse.json({ error: "Error interno al procesar el archivo" }, { status: 500 })
  }
}
