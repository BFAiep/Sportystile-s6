# 🏋️‍♂️ SportyStyle - Tienda Virtual de Ropa Deportiva

> **SportyStyle** es una mini aplicación web que simula el proceso de compra de una tienda virtual especializada en ropa deportiva y accesorios. Permite visualizar productos, gestionar un carrito de compras, autenticar usuarios mediante Auth0 y completar un formulario de pago y despacho.

---

## 📋 Tabla de Contenidos
- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Objetivo](#-objetivo)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Flujo de Autenticación con Auth0](#-flujo-de-autenticación-con-auth0)
- [Proceso de Selección de Productos](#-proceso-de-selección-de-productos)
- [Protección de la Sesión con Session Storage](#-protección-de-la-sesión-con-session-storage)
- [Validaciones Aplicadas](#-validaciones-aplicadas)
- [Buenas Prácticas de Seguridad](#-buenas-prácticas-de-seguridad)
- [Cómo Ejecutar el Proyecto](#-cómo-ejecutar-el-proyecto)
- [Evidencias Sugeridas](#-evidencias-sugeridas)
- [Conclusión](#-conclusión)

---

## 📖 Descripción del Proyecto

**SportyStyle** es una aplicación web front-end que simula una tienda virtual de ropa y accesorios deportivos. Los usuarios pueden:

- ✅ Visualizar un catálogo de productos con imágenes, descripciones y precios.
- ✅ Agregar productos al carrito de compras.
- ✅ Autenticarse de forma segura mediante **Auth0**.
- ✅ Mantener el carrito activo durante la navegación usando **Session Storage**.
- ✅ Completar un formulario de pago y despacho con validaciones en tiempo real.
- ✅ Recibir una confirmación detallada de la compra realizada.

---

## 🎯 Objetivo

Desarrollar una mini aplicación web que simule el proceso de selección de productos, autenticación de usuarios con **Auth0** y uso de **Session Storage** para mantener la sesión activa durante la navegación, demostrando competencias en:

- Integración de servicios de autenticación externos.
- Persistencia de datos en el navegador.
- Validación de formularios.
- Buenas prácticas de seguridad en aplicaciones web.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|------------|
| **HTML5** | - | Estructura semántica de la aplicación |
| **CSS3** | - | Estilos visuales y diseño responsivo |
| **JavaScript** | ES6+ | Lógica de negocio y manipulación del DOM |
| **Auth0** | SDK 2.1 | Autenticación y gestión de usuarios |
| **Session Storage** | Web API | Persistencia temporal del carrito de compras |

---

## 📁 Estructura del Proyecto
sportystyle/
│
├── 📄 index.html # Página principal de la tienda
├── 📁 css/
│ └── 🎨 styles.css # Estilos y diseño visual
├── 📁 js/
│ ├── 🛒 app.js # Lógica del carrito, validaciones y confirmación
│ ├── 🔐 auth.js # Configuración y manejo de Auth0
│ └── 📦 products.js # Catálogo de productos
├── 📁 img/
│ ├── 👕 camiseta.jpg # Imagen de camiseta deportiva
│ ├── 👖 pantalon.jpg # Imagen de pantalón deportivo
│ └── 🍼 accesorio.jpg # Imagen de accesorio deportivo
└── 📄 README.md # Documentación del proyecto

Características implementadas:

✅ Delegación completa del manejo de autenticación al SDK cliente de Auth0.
✅ Sin manejo manual de tokens JWT, cumpliendo con las buenas prácticas.
✅ Redirección automática después de la autenticación.
✅ Mensaje de bienvenida con el nombre del usuario autenticado.
✅ Soporte para múltiples proveedores (Google, GitHub, etc.)


🛒 Proceso de Selección de Productos
La tienda presenta un catálogo con 3 productos distribuidos en 3 categorías:

Categoría	                   Producto	                Precio
👕 Camisetas  deportivas	   Camiseta DryFit Pro	    $14.990
👖 Pantalones deportivos	   Pantalón Runner Flex	    $19.990
🍼 Accesorios de deporte	   Botella Sport 1L	        $9.990

Funcionalidades del carrito:

✅ Agregar productos con un solo clic.
✅ Incremento automático de cantidad si el producto ya existe.
✅ Persistencia mediante Session Storage.
✅ Visualización en tiempo real de:

* Nombre del producto
* Precio unitario
* Cantidad seleccionada
* Subtotal por producto
* Total general de la compra

💾 Protección de la Sesión con Session Storage
Session Storage se utiliza para almacenar temporalmente los productos del carrito mientras la sesión del navegador permanece activa.

Ventajas implementadas:

✅ Persistencia durante la navegación: El usuario no pierde su selección al recargar la página.
✅ Aislamiento por pestaña: Cada pestaña del navegador tiene su propio carrito.
✅ Limpieza automática en dos escenarios:

// 1. Cuando el usuario cierra sesión
sessionStorage.removeItem("cart");

// 2. Cuando finaliza la compra exitosamente
sessionStorage.removeItem("cart");


Características de las validaciones:

✅ Feedback inmediato con mensajes de error visibles.
✅ Prevención de envío hasta que todos los campos sean válidos.
✅ Limpieza automática de errores al corregir los campos.
✅ Experiencia de usuario mejorada con validación en tiempo real.


🔒 Buenas Prácticas de Seguridad Aplicadas

Práctica	                Implementación
Autenticación segura	    Uso de Auth0 como proveedor de identidad
Manejo delegado de sesión	SDK de Auth0 gestiona tokens y sesiones
Validación de entradas	    Sanitización y validación en el formulario
Almacenamiento limitado	    Session Storage solo para datos temporales
Limpieza de datos	        Eliminación al cerrar sesión o completar compra
HTTPS recomendado	        Configuración para entorno de producción


🚀 Cómo Ejecutar el Proyecto

Requisitos previos

* Navegador web moderno (Chrome, Firefox, Safari, Edge)
* Cuenta en Auth0 (plan gratuito)
* Visual Studio Code (recomendado) o cualquier editor de código

🎓 Conclusión

La aplicación SportyStyle cumple satisfactoriamente con todos los requisitos planteados para el caso de estudio:

Logros alcanzados:

✅ Integración exitosa de autenticación con Auth0, delegando la gestión de sesiones al SDK.
✅ Implementación completa de selección de productos con persistencia temporal.
✅ Persistencia robusta mediante Session Storage, con limpieza automática al cerrar sesión o finalizar compra.
✅ Validaciones avanzadas en el formulario de pago, mejorando la experiencia del usuario.
✅ Aplicación de buenas prácticas de programación segura.


Valor agregado:

🎨 Diseño responsivo y atractivo.
⚡ Rendimiento optimizado con manipulación eficiente del DOM.
📱 Experiencia de usuario fluida con feedback visual inmediato.

SportyStyle demuestra competencias en desarrollo front-end moderno, integración de servicios de autenticación, manejo de almacenamiento web y aplicación de principios de seguridad, entregando una solución funcional, clara y alineada con los contenidos de la unidad.

📝 Licencia

Este proyecto fue desarrollado con fines académicos como parte del Taller de Plataformas Web.

👨‍💻 Autor

Desarrollado como actividad práctica sumativa - Semana 6