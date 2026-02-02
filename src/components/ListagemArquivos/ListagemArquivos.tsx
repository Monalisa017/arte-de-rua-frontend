import { useEffect, useState } from "react"
import { supabase } from "../../supabaseClient"
import { Button, Stack, Typography } from "@mui/material"

interface ListaArquivosProps {
  usuarioPodeBaixar: boolean
}

interface Arquivo {
  id: string
  nome: string
  descricao: string
  caminho: string
}

export const ListaArquivos = ({ usuarioPodeBaixar }: ListaArquivosProps) => {
  const [arquivos, setArquivos] = useState<Arquivo[]>([])

  useEffect(() => {
    const fetchArquivos = async () => {
      const { data, error } = await supabase.from("arquivos").select("*")
      if (error) return console.log("Erro ao buscar arquivos:", error)
      setArquivos(data)
    }
    fetchArquivos()
  }, [])

  const handleDownload = async (caminho: string, nome: string) => {
    if (!usuarioPodeBaixar) return alert("Você não tem permissão para baixar.")

    const { data, error } = await supabase.storage
      .from("imagens")
      .download(caminho)

    if (error) return alert(`Erro ao baixar: ${error.message}`)

    const url = URL.createObjectURL(data)
    const link = document.createElement("a")
    link.href = url
    link.download = nome
    link.click()
  }

  return (
    <Stack spacing={2} sx={{ mt: 4 }}>
      <Typography variant="h6">Arquivos</Typography>
      {arquivos.map((arquivo) => (
        <Stack
          key={arquivo.id}
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ border: "1px solid #ccc", p: 1, borderRadius: 1 }}
        >
          <Typography>{arquivo.nome}</Typography>
          <Button
            variant="outlined"
            disabled={!usuarioPodeBaixar}
            onClick={() => handleDownload(arquivo.caminho, arquivo.nome)}
          >
            Baixar
          </Button>
        </Stack>
      ))}
    </Stack>
  )
}
