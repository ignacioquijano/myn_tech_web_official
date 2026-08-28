# MYN Tecnología — sitio + panel de administración

React (Vite) + Tailwind para el catálogo público, y Firebase (Firestore + Auth, ambos 100% gratis sin tarjeta) para el panel de admin donde se cargan productos/combos y se ven los pedidos.

## Correr en desarrollo

```bash
npm install
npm run dev
```

Sitio público: `http://localhost:5173/`
Panel admin: `http://localhost:5173/admin/login`

Sin configurar Firebase, el sitio funciona igual mostrando los productos de ejemplo de `src/data.js`, pero el panel de admin no deja iniciar sesión (no hay con qué autenticar).

## Configurar Firebase (una sola vez)

1. Andá a [console.firebase.google.com](https://console.firebase.google.com) y creá un proyecto (gratis).
2. Dentro del proyecto, agregá una "Web app" (ícono `</>`) y copiá el objeto `firebaseConfig` que te muestra.
3. Copiá `.env.local.example` a `.env.local` y pegá esos valores:
   ```bash
   cp .env.local.example .env.local
   ```
4. Activá estos dos productos desde el menú del proyecto (ambos gratis, sin pedir tarjeta):
   - **Authentication** → método "Correo electrónico/contraseña" → habilitar. Después, en la pestaña "Users", creá manualmente el usuario admin (tu email + una contraseña) — con eso vas a poder entrar a `/admin`.
   - **Firestore Database** → crear base de datos (modo producción). Luego en la pestaña "Reglas", pegá el contenido de [firestore.rules](firestore.rules).
5. Reiniciá `npm run dev`. Ya podés entrar a `/admin/login` con el usuario que creaste.

No usamos Firebase Storage (subir archivos directo ahí requiere pasar al plan pago Blaze). En cambio, cuando elegís una foto en el botón "Foto" del admin, el propio navegador la achica y comprime (ver [src/utils/image.js](src/utils/image.js)) y la guarda directo adentro del producto en Firestore — sin subirla a ningún servicio externo ni crear ninguna cuenta extra. Alcanza y sobra para fotos de catálogo de una tienda de este tamaño.

## Qué hace el panel de admin

- **Productos**: alta/edición/baja con link de foto, precio, precio anterior y categoría. Se reflejan al instante en el sitio público.
- **Combos**: igual que productos (se muestran con íconos, como en el Instagram de MYN).
- **Pedidos**: cada vez que un cliente toca "Pedir" / "Consultar por WhatsApp", además de abrirse WhatsApp queda un registro acá (productos, total, fecha) con estado Nuevo / Visto / Completado.

## Antes de publicar el sitio

- En [src/config.js](src/config.js) reemplazá `WHATSAPP_NUMBER` por el número real (código país + área + número, sin `+` ni espacios).
- Si lo desplegás en Vercel, el archivo [vercel.json](vercel.json) ya está listo para que `/admin` funcione correctamente.
