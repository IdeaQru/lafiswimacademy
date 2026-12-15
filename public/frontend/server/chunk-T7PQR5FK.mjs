import './polyfills.server.mjs';
import {
  Router
} from "./chunk-IWOKVQ42.mjs";
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  HttpClient,
  Inject,
  Injectable,
  PLATFORM_ID,
  firstValueFrom,
  isPlatformBrowser,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-SXWFXYSN.mjs";

// src/app/services/auth.service.ts
var AuthService = class _AuthService {
  http;
  router;
  platformId;
  apiUrl = `${environment.apiUrl}/auth`;
  isBrowser;
  // ✅ CONSTANT KEYS
  TOKEN_KEY = "auth_token";
  USER_KEY = "current_user";
  currentUser = signal(null, ...ngDevMode ? [{ debugName: "currentUser" }] : []);
  isAuthenticated = signal(false, ...ngDevMode ? [{ debugName: "isAuthenticated" }] : []);
  token = signal(null, ...ngDevMode ? [{ debugName: "token" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  constructor(http, router, platformId) {
    this.http = http;
    this.router = router;
    this.platformId = platformId;
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkAuth();
    }
  }
  /**
   * ✅ Check auth on service init
   */
  checkAuth() {
    if (!this.isBrowser)
      return;
    try {
      const token = localStorage.getItem(this.TOKEN_KEY);
      const userStr = localStorage.getItem(this.USER_KEY);
      console.log("\u{1F50D} AuthService.checkAuth()");
      console.log("   Token:", token ? "EXISTS" : "NOT FOUND");
      console.log("   User:", userStr ? "EXISTS" : "NOT FOUND");
      if (token && userStr) {
        const user = JSON.parse(userStr);
        this.token.set(token);
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        console.log("   \u2705 Auth restored:", user.username);
      }
    } catch (error) {
      console.error("\u274C checkAuth error:", error);
      this.clearAuth();
    }
  }
  /**
   * ✅ SYNC auth state dari localStorage
   */
  syncAuthState() {
    if (!this.isBrowser)
      return;
    console.log("\u{1F504} AuthService.syncAuthState()");
    try {
      const token = localStorage.getItem(this.TOKEN_KEY);
      const userStr = localStorage.getItem(this.USER_KEY);
      console.log("   Checking localStorage:");
      console.log("   - Token:", token ? "EXISTS" : "NOT FOUND");
      console.log("   - User:", userStr ? "EXISTS" : "NOT FOUND");
      if (token && userStr) {
        const user = JSON.parse(userStr);
        this.token.set(token);
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        console.log("   \u2705 Synced successfully");
      } else {
        console.log("   \u26A0\uFE0F No token/user found");
        this.clearAuth();
      }
    } catch (error) {
      console.error("\u274C syncAuthState error:", error);
      this.clearAuth();
    }
  }
  /**
   * ✅ Login
   */
  async login(username, password) {
    try {
      this.loading.set(true);
      this.error.set(null);
      console.log("\u{1F511} AuthService.login()");
      console.log("   Username:", username);
      const response = await firstValueFrom(this.http.post(`${this.apiUrl}/login`, {
        username,
        password
      }));
      if (response.success && response.data) {
        if (this.isBrowser) {
          localStorage.setItem(this.TOKEN_KEY, response.data.token);
          localStorage.setItem(this.USER_KEY, JSON.stringify(response.data.user));
          console.log("   \u{1F4BE} Saved to localStorage:");
          console.log(`      - ${this.TOKEN_KEY}: ${response.data.token.substring(0, 20)}...`);
          console.log(`      - ${this.USER_KEY}: ${response.data.user.username}`);
        }
        this.token.set(response.data.token);
        this.currentUser.set(response.data.user);
        this.isAuthenticated.set(true);
        console.log("\u2705 Login successful:", response.data.user.username);
      }
      this.loading.set(false);
      return response;
    } catch (error) {
      this.loading.set(false);
      this.error.set(error.error?.message || "Login failed");
      console.error("\u274C Login error:", error);
      throw error;
    }
  }
  /**
   * ✅ Logout
   */
  logout() {
    console.log("\u{1F6AA} AuthService.logout()");
    this.clearAuth();
    this.router.navigate(["/login"]);
  }
  /**
   * ✅ Clear auth
   */
  clearAuth() {
    if (this.isBrowser) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
      console.log("   \u{1F5D1}\uFE0F Cleared localStorage");
    }
    this.token.set(null);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }
  // ==================== GETTERS ====================
  getToken() {
    return this.token();
  }
  getUser() {
    return this.currentUser();
  }
  isLoggedIn() {
    return this.isAuthenticated();
  }
  isBrowserPlatform() {
    return this.isBrowser;
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(Router), \u0275\u0275inject(PLATFORM_ID));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }, { type: Router }, { type: Object, decorators: [{
    type: Inject,
    args: [PLATFORM_ID]
  }] }], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-T7PQR5FK.mjs.map
