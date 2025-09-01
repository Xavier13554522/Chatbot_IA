# Chatbot IA

Un proyecto de chatbot conversacional hecho con React, TailwindCSS y Vite, que consume una API de lenguaje natural (por ejemplo, OpenAI o similar). Permite enviar mensajes, recibir respuestas automáticas y alternar entre temas claro/oscuro.

## Características

- Interfaz moderna y responsiva con TailwindCSS
- Envío y recepción de mensajes en tiempo real
- Historial de conversación con scroll automático
- Diferenciación visual entre mensajes de usuario y bot
- Cambio de tema (claro/oscuro)
- Manejo de estados de carga y error

## Estructura del proyecto

- `src/components/chat/` — Componentes principales del chat (Chat, Chatbox, MessageBox, InputMessage, etc.)
- `src/components/API/fetch.jsx` — Lógica para llamadas a la API
- `src/components/UI/` — Componentes de UI como el botón de tema, loading y error
- `src/components/about/` — Información sobre el proyecto

## Instalación

1. Clona el repositorio:
	```bash
	git clone <url-del-repo>
	cd Chatbot_IA
	```
2. Instala las dependencias:
	```bash
	npm install
	```
3. Crea un archivo `.env.local` en la raíz con tus variables:
	```env
	VITE_API_KEY=tu_api_key
	VITE_API_URL=https://tu-endpoint.com/api
	```
4. Inicia el proyecto:
	```bash
	npm run dev
	```

## Uso

1. Escribe un mensaje en el área de texto y presiona el botón de enviar.
2. El bot responderá automáticamente usando la API configurada.
3. Cambia el tema con el botón de la luna/sol.

## Tecnologías utilizadas

- React
- Vite
- TailwindCSS
- Material UI (para loading)

## Personalización

- Puedes cambiar el modelo de lenguaje o el endpoint en `src/components/API/fetch.jsx` y en el archivo `.env.local`.
- Los estilos pueden modificarse en los componentes o en `tailwind.config.js`.

## Autor

Desarrollado por Xavier Gomez.

---
¡Sugerencias y mejoras son bienvenidas!



