let auth0Client = null;
let currentUser = null;

async function initAuth() {
  auth0Client = await auth0.createAuth0Client({
    domain: "dev-j6vpxm2n007tima2.us.auth0.com",
    clientId: "C8FXoGmUrmLGlLQ4ws2hEwHSRkUmO2fX",
    redirect_uri: "http:127.0.0.1:5500/",
    cacheLocation: "memory",
    useRefreshTokens: false,
    authorizationParams: {
      redirect_uri: window.location.origin + window.location.pathname
    }
  });

  if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
    await auth0Client.handleRedirectCallback();
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const isAuthenticated = await auth0Client.isAuthenticated();

  if (isAuthenticated) {
    currentUser = await auth0Client.getUser();
    updateAuthUI(true, currentUser);
  } else {
    updateAuthUI(false, null);
  }
}

async function login() {
  await auth0Client.loginWithRedirect();
}

async function logout() {
  try {
    // 1. Limpiar el carrito del sessionStorage
    sessionStorage.removeItem("cart");
    
    // 2. Actualizar la interfaz del carrito (si la función existe)
    if (typeof updateCartUI === 'function') {
      updateCartUI();
    }
    
    // 3. Limpiar cualquier dato del usuario en sessionStorage/localStorage
    sessionStorage.removeItem("user_preferences"); // Si tienes otros datos
    localStorage.removeItem("auth_reminder");      // Si usas localStorage
    
    // 4. IMPORTANTE: Limpiar la variable global del usuario
    currentUser = null;
    
    // 5. Actualizar la UI de autenticación inmediatamente (antes del logout de Auth0)
    updateAuthUI(false, null);
    
    // 6. Finalmente, cerrar sesión en Auth0
    await auth0Client.logout({
      logoutParams: {
        returnTo: window.location.origin + window.location.pathname
      }
    });
  } catch (error) {
    console.error("Error durante el logout:", error);
    alert("Hubo un problema al cerrar sesión. Por favor, intenta de nuevo.");
  }
}


function updateAuthUI(isAuthenticated, user) {
  const greeting = document.getElementById("user-greeting");
  const loginBtn = document.getElementById("login-btn");
  const logoutBtn = document.getElementById("logout-btn");

  if (isAuthenticated && user) {
    greeting.textContent = `Bienvenido, ${user.name || user.nickname || "Usuario"}`;
    loginBtn.classList.add("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    greeting.textContent = "No has iniciado sesión";
    loginBtn.classList.remove("hidden");
    logoutBtn.classList.add("hidden");
  }
}