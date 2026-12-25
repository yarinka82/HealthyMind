import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Layout from "@/components/Layout/Layout";
import Home from "@/pages/Home/Home";

function App() {
  const { pathname } = useLocation();

  // A new page opens at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Layout adds the header and footer. Add the survey outside it: in the design it has neither */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
