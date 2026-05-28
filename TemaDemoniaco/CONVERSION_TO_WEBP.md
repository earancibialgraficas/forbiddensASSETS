# 🛠️ Guía: Convertir Assets de SVG a WebP

Todos los assets están en formato **SVG** (vectorial). Para usarlos en producción, es recomendable convertirlos a **WebP** para mejor compresión y compatibilidad.

---

## 📋 Opciones de Conversión

### OPCIÓN 1: Online (Sin instalar nada) ⭐ RECOMENDADO PARA EMPEZAR

#### Convertidor Online: Cloudconvert
1. Ir a https://cloudconvert.com/svg-to-webp
2. Subir archivo SVG
3. Configurar:
   - Format: WebP
   - Quality: 85
   - Width: 400 (o mantener original)
4. Descargar
5. **Pros**: No instalar nada, interfaz simple
6. **Contras**: Uno por uno, límite de archivos gratuitos

#### Otro: Online-Convert
- Sitio: https://image.online-convert.com/convert-to-webp
- Permite multiples archivos

---

### OPCIÓN 2: Instalar ImageMagick + cwebp 🖥️

#### En Windows (CMD o PowerShell)

**Paso 1: Instalar Chocolatey** (gerenciador de paquetes)
```powershell
# Abre PowerShell como Administrador

# Ejecuta este comando
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Luego instala Chocolatey
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

**Paso 2: Instalar ImageMagick y WebP**
```powershell
choco install imagemagick.app
choco install webp
```

**Paso 3: Convertir SVG a WebP**
```powershell
# Cambiar a la carpeta del tema
cd "C:\Users\Orphen\Desktop\foro\TEMAS\TemaDemoniaco"

# Convertir UN archivo
convert backgrounds\main-bg.svg -quality 85 backgrounds\main-bg.webp

# Convertir TODOS los SVG recursivamente
foreach ($file in Get-ChildItem -Recurse -Include "*.svg") {
    $output = $file.FullName -replace '\.svg$', '.webp'
    convert $file.FullName -quality 85 $output
    Write-Host "Convertido: $($file.Name) -> $(Split-Path $output -Leaf)"
}
```

#### En Mac
```bash
# Instalar con Homebrew
brew install imagemagick webp

# Convertir todos
for file in **/*.svg; do
  convert "$file" -quality 85 "${file%.svg}.webp"
done
```

#### En Linux (Ubuntu/Debian)
```bash
sudo apt-get install imagemagick webp

# Convertir todos
for file in **/*.svg; do
  convert "$file" -quality 85 "${file%.svg}.webp"
done
```

---

### OPCIÓN 3: Script Batch (Windows) 🤖

Crear archivo `convert-to-webp.bat` en la carpeta `TemaDemoniaco`:

```batch
@echo off
REM Convertir todos los SVG a WebP

echo Iniciando conversion de SVG a WebP...
echo.

REM Cambiar a este directorio
cd /d "%~dp0"

REM Buscar todos los SVG y convertir
for /r . %%f in (*.svg) do (
    echo Convirtiendo: %%~nf
    convert "%%f" -quality 85 "%%~dpf%%~nf.webp"
)

echo.
echo Conversion completada!
pause
```

Luego simplemente **dobla clic** en el archivo .bat

---

### OPCIÓN 4: Usar VS Code con Extensión

1. Instalar extensión: **SVG to WebP**
   - ID: `thien-do.svg-to-webp`
   - Ir a: Extensions en VS Code → Buscar "svg to webp"

2. Click derecho en archivo SVG → "Convert to WebP"

---

## 🎯 Mi Recomendación

**Para ahora (rápido y fácil)**:
- Opción 1 (Online) - Probá Cloudconvert

**Para producción (automatizado)**:
- Opción 2 (ImageMagick) + Script PowerShell
- O Opción 3 (Batch file simple)

---

## ⚙️ Parámetros de Conversión Recomendados

```
Quality: 80-85    (balance entre tamaño y calidad)
Resize: No        (mantener tamaño original)
Compression: 6    (default, generalmente ok)
```

---

## 📊 Tamaño Esperado Después de Convertir

| Asset | SVG | WebP (Q85) | Reducción |
|-------|-----|-----------|-----------|
| icon-stats.svg | 2.1 KB | 0.8 KB | 62% |
| backgrounds/main-bg.svg | 5.3 KB | 1.2 KB | 77% |
| buttons/button-primary.svg | 1.8 KB | 0.6 KB | 67% |
| **Total 63 archivos** | **~400 KB** | **~100-150 KB** | **60-70%** |

---

## ✅ Verificar Conversión

```bash
# Ver tamaño de archivos
ls -lh *.webp

# O en Windows
dir *.webp
```

---

## 🚀 Próximo Paso Después de Convertir

1. Crear carpeta `webp` dentro de cada subcategoría
2. Mover los .webp convertidos ahí
3. O reemplazar los SVG directamente (ambos formatos funcionan)
4. Copiar todo a repositorio CDN (GitHub)
5. Actualizar URLs en `populate_shop.sql`

---

## 💡 Alternativa: Servir Ambos Formatos

Si quieres máxima compatibilidad, usa en HTML:

```html
<picture>
  <source srcset="icon-stats.webp" type="image/webp">
  <img src="icon-stats.svg" alt="Stats">
</picture>
```

Esto automáticamente usa WebP si el navegador lo soporta, sino cae a SVG.

---

*Guía de conversión completada ✨*
