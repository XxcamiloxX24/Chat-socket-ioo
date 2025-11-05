# Chat-socket-io

1- Inicializar proyecto y crear dependencias ------ BACKEND
npm init -y
npm install express mongoose cors dotenv bcrypt jsonwebtoken socket.io
npm install nodemon --save-dev


2- Instalación del Frontend (React)

npm install
npm install axios socket.io-client react-router-dom


________Endpoints principales______________
-- Autenticación

Método	Endpoint	Descripción
POST	/api/auth/register	Registrar usuario
POST	/api/auth/login	Iniciar sesión

-- Chats
Método	Endpoint	Descripción
POST	/api/chats	Crear chat (psicólogo–paciente)
GET	/api/chats	Obtener chats del usuario logueado

-- Mensajes
Método	Endpoint	Descripción
GET	/api/messages/:chatId	Obtener mensajes de un chat
POST	/api/messages	Enviar mensaje
