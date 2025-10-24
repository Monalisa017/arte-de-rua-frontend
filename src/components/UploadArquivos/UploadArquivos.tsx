import { useState } from "react"
import { supabase } from "../../supabaseClient"
import { Button, Stack, TextField, Typography } from "@mui/material"

interface UploadArquivoProps {
  usuarioId: string
  escolaId?: string
}

export const UploadArquivo = ({ usuarioId, escolaId }: UploadArquivoProps) => {
  const [file, setFile] = useState<File | null>(null)
  const [descricao, setDescricao] = useState("")
  const [status, setStatus] = useState("")

  const handleUpload = async () => {
    if (!file) return setStatus("Selecione um arquivo primeiro.")

    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}.${fileExt}`
    const { data, error: uploadError } = await supabase.storage
      .from("imagens")
      .upload(fileName, file)

    if (uploadError) return setStatus(`Erro: ${uploadError.message}`)

    const caminho = data.path

    const { error: dbError } = await supabase.from("arquivos").insert([
      {
        nome: file.name,
        descricao,
        caminho,
        enviado_por: usuarioId,
        escola_id: escolaId || null,
      },
    ])

    if (dbError) return setStatus(`Erro DB: ${dbError.message}`)

    setStatus("Arquivo enviado com sucesso!")
    setFile(null)
    setDescricao("")
  }

  return (
    <Stack spacing={2} sx={{ maxWidth: 400, mt: 4 }}>
      <Typography variant="h6">Upload de Arquivo</Typography>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
      />
      <TextField
        label="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        fullWidth
      />
      <Button variant="contained" onClick={handleUpload}>
        Enviar
      </Button>
      {status && <Typography>{status}</Typography>}
    </Stack>
  )
}
