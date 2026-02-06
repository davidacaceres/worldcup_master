
# Recursos Estáticos (Assets) - Modo Offline

Esta carpeta contiene los recursos necesarios para que la aplicación funcione sin internet.

## /fonts
Debes descargar la familia de fuentes **Outfit** (desde Google Fonts u otra fuente) en formato **.woff2** y renombrarlos exactamente así para que coincidan con `styles.css`:

1. `Outfit-Light.woff2` (Peso 300)
2. `Outfit-Regular.woff2` (Peso 400)
3. `Outfit-SemiBold.woff2` (Peso 600)
4. `Outfit-Bold.woff2` (Peso 700)
5. `Outfit-ExtraBold.woff2` (Peso 800)

Coloca estos 5 archivos dentro de la carpeta `public/assets/fonts/`.

## /images
Coloca aquí las imágenes generales.
- `logo.png`: El logotipo de la aplicación.

## /icons
- `favicon.ico`: Icono de la pestaña.

## /css
- `styles.css`: Contiene la definición `@font-face` apuntando a la carpeta local `../fonts/`.
