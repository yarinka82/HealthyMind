import { useTranslation } from "react-i18next";

function App() {
  const { t } = useTranslation("home");

  return (
    <>
      <h1>HealthMind</h1>
      <button type="button">{t("startAssessment")}</button>
    </>
  );
}

export default App;
