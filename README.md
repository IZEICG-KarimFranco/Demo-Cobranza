<div style="display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 1rem;">
<a  href="https://www.izeicg.com">
<img  src="https://www.izeicg.com/assets/images/logo.svg"  alt="Twilio"  width="120px"  />
</a>
<a  href="https://www.twilio.com">
<img  src="https://www.izeicg.com/assets/images/logo_twilio.svg"  alt="Twilio"  width="120px" />
</a>
</div>

---

# Twilio Interaction Typing

## Indice
1. [Uso](#usage)
2. [Requerimientos](#requirements)
3. [Configuración](#configuration)
4. [Desarrollo](#development)
5. [Despliegue y lanzamiento](#deployment)
6. [Aviso Legal](#legal)
7. [Licencia](#license)

Este plugin para Twilio Flex permite clasificar las conversaciones y llamadas según una clasificación proporcionada por el cliente, facilitando la organización y análisis de las interacciones en tiempo real.

## Uso<a name="usage"></a>

Para utilizar este plugin en Twilio Flex, sigue estos pasos:

1. Cuando estés en la interfaz de Twilio Flex, busca la pestaña o sección correspondiente a la clasificación de conversaciones o llamadas.
2. En esta sección, encontrarás opciones para seleccionar el tipo de interacción (saliente o entrante) utilizando checkboxes.
3. Además, verás dos combobox para seleccionar las opciones tp2 y tp3, con filtros dinámicos para su llenado.
4. También encontrarás un área de texto donde puedes agregar notas o comentarios adicionales relacionados con la interacción.
5. Finalmente, haz clic en el botón correspondiente para activar la tipificación y aplicar los cambios.

### Diseño

El plugin agrega una pestaña al recuadro de la tarea, que incluye:

- Dos checkboxes para seleccionar el tipo de interacción (salida o entrante).
- Dos combobox para tp2 y tp3, con filtro dinámico para su llenado.
- Un área de texto para agregar notas o comentarios.
- Un botón para activar la tipificación.

Si la tipificación es exitosa, se mostrará una notificación de éxito.


## Requerimientos<a name="requirements"></a>

### Requisitos

- Node.js >= 10.12
- npm
- Twilio CLI
- Flex Plugin extension

### Dependencias

- @twilio-paste/icons: ^9.4.3
- @twilio-paste/core: ^17.7.0
- @twilio/flex-plugin-scripts: 6.2.3
- prop-types: ^15.7.2
- react: 17.0.2
- react-dom: 17.0.2

## Configuración<a name="configuration"></a>

En el archivo .env, asegúrate de configurar la variable FLEX_APP_SERVELESS_TIPIFICACIONES con el enlace donde se alojará el JSON con el formato de tipificaciones.

### Integración de Tipificación

La tipificación funciona colocando las selecciones en los atributos de la tarea:

- conversation_attribute_1: tp1
- conversation_attribute_2: tp2
- conversation_attribute_3: tp3
- conversation_attribute_4: descripción o notas

### Ejemplo de Formato JSON para Tipificaciones

En la carpeta public, encontrarás un archivo de ejemplo con el formato JSON requerido para las tipificaciones.

## Desarrollo<a name="development"></a>

Ejecuta twilio flex:plugins --help para ver todos los comandos que actualmente soportamos. Para más detalles sobre los Plugins Flex, consulta nuestra documentación en la página de Twilio Docs.

## Despliegue y lanzamiento<a name="deployment"></a>
Para probar el plugin localmente en tu entorno de desarrollo, sigue estos pasos:

1. Asegúrate de tener Node.js y npm instalados en tu sistema.
2. Clona este repositorio en tu máquina local utilizando Git:
3. Navega al directorio del proyecto:

   `cd twilio-interaction-typing`

4. Instala las dependencias del proyecto ejecutando el siguiente comando:

   `npm install`

5. Asegúrate de tener la Twilio CLI instalada y configurada en tu máquina.

6. Ejecuta el plugin localmente en tu instancia de Twilio Flex:

   `twilio flex:plugins:start`

7. Abre tu navegador web y ve a la URL de tu instancia de Twilio Flex para probar el plugin en acción.

Para desplegar el plugin en tu entorno de producción, sigue estos pasos:

1. Asegúrate de tener la Twilio CLI instalada y configurada en tu máquina.

2. Despliega el plugin utilizando el siguiente comando, reemplazando x.x.x con la versión que deseas desplegar y proporcionando una descripción y notas de cambio adecuadas:

  ` twilio flex:plugins:deploy --version x.x.x --changelog "Descripción de los cambios" --description "Descripción del plugin"`

3. Lanza el plugin en tu entorno de Twilio Flex con el siguiente comando:

   `twilio flex:plugins:release --plugin plugin-interaction-typing@x.x.x --name "Nombre del Plugin" --description "Descripción del plugin"`

Asegúrate de haber configurado correctamente las variables de entorno y los parámetros necesarios antes de desplegar el plugin en producción. Si encuentras algún problema durante el proceso de despliegue o lanzamiento, consulta la documentación de Twilio CLI o ponte en contacto con el soporte técnico de Twilio para obtener ayuda adicional.

### Instalación

Asegúrate de tener Node.js instalado, así como npm. Recomendamos Node >= 10.12 (y recomendamos las versiones pares de Node). Luego, instala las dependencias ejecutando:

cd tu_proyecto

#### Si usas npm
npm install

A continuación, instala la CLI de Twilio ejecutando:

brew tap twilio/brew && brew install twilio

Finalmente, instala la extensión Flex Plugin para la CLI de Twilio:

twilio plugins:install @twilio-labs/plugin-flex

## Aviso Legal<a name="legal"></a>

No se ofrece garantía expresa o implícita. El software es tal cual. **Asegurate de configurar y probar adecuadamente antes de desplegar en un entorno de producción.**

## Licencia<a name="license"></a>

Este plugin es licenciado bajo la [MIT](http://www.opensource.org/licenses/mit-license.html) License. Consulta el archivo LICENSE para más detalles.

Copyright © 2024 IZEI Consulting Group.