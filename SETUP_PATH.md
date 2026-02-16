# Error: path con carácter "#" (null byte)

Si ves:

```
The argument 'path' must be a string ... without null bytes.
Received '...CV_C\x00#_NET...'
```

**Causa:** La ruta del proyecto contiene `#` (ej. `CV_C#_NET`). En el pipeline de build ese carácter se convierte en null byte (`\x00`) y Node.js rechaza el path.

**Solución:** Usar una ruta **sin** el carácter `#`.

1. Cierra Cursor y cualquier terminal que use esta carpeta.
2. Renombra la carpeta padre, por ejemplo:
   - `CV_C#_NET` → `CV_CSharp_NET` o `CV-C-NET`
3. Vuelve a abrir el proyecto desde la nueva ruta.
4. En la terminal, desde la nueva ruta:
   ```bash
   npm run dev
   ```

Ejemplo de ruta correcta:
`D:\PersonalProjects\CV_CSharp_NET\Cursor\portfolio`

Mientras tanto, asegúrate de ejecutar siempre **`npm run dev`** (no `next dev` a secillas) para usar Webpack en lugar de Turbopack.
