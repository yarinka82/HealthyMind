import { Outlet } from "react-router";
import styles from "./Layout.module.css";

function Layout() {
  return (
    <div className={styles.layout}>
      {/* Тут буде хедер / Header goes here */}
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
