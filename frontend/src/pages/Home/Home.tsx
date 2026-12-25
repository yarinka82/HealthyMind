import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation("home");

  return (
    <>
      <h1>HealthMind</h1>
      <button type="button">{t("startAssessment")}</button>
    </>
  );
}

export default Home;
