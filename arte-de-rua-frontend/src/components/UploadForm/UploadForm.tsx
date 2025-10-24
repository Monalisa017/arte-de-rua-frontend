import React, { useState } from "react";
import { supabase } from "../../supabaseClient";
import { Button, TextField, Typography } from "@mui/material";

export default function UploadForm({ schoolId }: { schoolId: number }) {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const fileExt = file.name.split(".").pop();
    const fileName = `${schoolId}/${Date.now()}.${fileExt}`;
    const { error: uploadError } = await supabase.storage
      .from("uploads")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      alert("Erro no upload: " + uploadError.message);
    } else {
      const publicUrl = supabase.storage.from("uploads").getPublicUrl(fileName);
      // Aqui você faria a chamada pra gravar metadados no banco via API ou direto SUPABASE
      console.log("URL do arquivo:", publicUrl.data.publicUrl);
      alert("Arquivo enviado com sucesso!");
    }
  };

  return (
    <div>
      <Typography variant="h6">Enviar imagem</Typography>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <TextField
        label="Descrição"
        variant="outlined"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        fullWidth
        sx={{ mt: 2 }}
      />
      <Button variant="contained" color="secondary" onClick={handleUpload} sx={{ mt: 2 }}>
        Enviar
      </Button>
    </div>
  );
}
