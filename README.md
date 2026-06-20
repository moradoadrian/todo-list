# ToDo App (Lista de Tareas)

¡Bienvenido! Este es un proyecto de una aplicación de Lista de Tareas (ToDo App) creada con Angular.
Esta guía te explicará paso a paso cómo descargar el proyecto, instalarlo y ejecutarlo en tu computadora, incluso si apenas estás empezando.

## 🛠️ Requisitos Previos

Antes de descargar el proyecto, asegúrate de tener instalados estos dos programas en tu computadora:

1. **Node.js**: Es necesario para poder instalar las dependencias y ejecutar el proyecto.
   - Puedes descargarlo gratis desde su [página oficial](https://nodejs.org/). (Te recomendamos descargar la versión que dice "LTS").
   - Al instalarlo, puedes dejar las opciones por defecto y darle "Siguiente" hasta finalizar.
2. **Git** (Opcional, pero recomendado): Sirve para clonar (descargar) el repositorio fácilmente desde la consola.
   - Descárgalo desde su [página oficial](https://git-scm.com/downloads).

---

## 📥 Cómo descargar el proyecto

Tienes dos formas muy sencillas de descargar este proyecto:

### Opción 1: Usando Git (Recomendada)
1. Abre tu terminal (Símbolo del sistema o PowerShell en Windows, o Terminal en Mac).
2. Escribe el siguiente comando y presiona *Enter*:
   ```bash
   git clone https://github.com/moradoadrian/todo-list.git
   ```
3. Esto creará una carpeta con el proyecto en tu computadora.

### Opción 2: Descargando el archivo ZIP
1. Ve a la parte superior de esta página en GitHub.
2. Haz clic en el botón verde que dice **"<> Code"**.
3. Selecciona la opción **"Download ZIP"**.
4. Una vez descargado, haz clic derecho sobre el archivo `.zip` y selecciona "Extraer aquí" o "Extraer todo" para descomprimirlo en una carpeta.

---

## ⚙️ Cómo instalar el proyecto

Una vez que tengas la carpeta del proyecto en tu computadora, necesitamos instalar las "piezas" o librerías que lo hacen funcionar. 

1. Abre tu terminal.
2. Entra a la carpeta del proyecto usando la terminal. 
   - *Tip:* En Windows, la forma más fácil es abrir la carpeta donde están los archivos del proyecto, hacer clic en la barra de direcciones de arriba (donde dice la ruta de la carpeta), escribir `cmd` y presionar Enter. Eso abrirá la terminal directamente en el lugar correcto.
   - Asegúrate de que en esa carpeta exista un archivo llamado `package.json`.
3. Escribe el siguiente comando y presiona *Enter*:
   ```bash
   npm install
   ```
4. Espera a que termine. Esto descargará todo lo necesario y creará una carpeta llamada `node_modules`. (Puede tardar un par de minutos).

---

## ▶️ Cómo ejecutar la aplicación

¡Ya casi terminamos! Ahora solo falta encender la aplicación.

1. En esa misma terminal (dentro de la carpeta del proyecto), escribe el siguiente comando:
   ```bash
   npm start
   ```
   *(Nota: si por alguna razón el comando anterior marca un error, puedes intentar escribir: `npx ng serve`)*
2. Espera unos segundos a que la terminal te indique que el proceso terminó de compilar (usualmente verás un texto verde diciendo "Compiled successfully").
3. Abre tu navegador de internet favorito (como Google Chrome, Firefox, Edge, etc.).
4. En la barra de direcciones de arriba, escribe lo siguiente y presiona Enter:
   ```text
   http://localhost:4200/
   ```

¡Listo! Ya deberías poder ver y utilizar la aplicación de Lista de Tareas en tu pantalla. 🎉
