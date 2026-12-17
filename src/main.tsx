import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { Provider } from "react-redux";
import store from "./store/store.ts";
import { login, logout } from "./store/authSlice.ts";
import { localFetch } from "./db/localApi.ts";

async function start() {
  const root = createRoot(document.getElementById("root")!);
  // Old backend sessions cannot identify an account in the new local database.
  if (localStorage.getItem("ezpos-local-session") !== "1") {
    store.dispatch(logout());
  } else if (localStorage.getItem("account")) {
    const result = await localFetch("auth/session");
    if (result.status === 401) {
      store.dispatch(logout());
    } else if (!result.ok) {
      const error = await result.json();
      root.render(<p>Unable to open local database: {error.message}</p>);
      return;
    } else {
      store.dispatch(login(await result.json()));
    }
  }
  root.render(
    <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </StrictMode>
  );
}

void start();
