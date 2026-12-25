import { Outlet } from "react-router";
import Footer from "@/components/Footer/Footer";
import styles from "./Layout.module.css";

function Layout() {
  return (
    <div className={styles.layout}>
      {/* Header goes here */}
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
