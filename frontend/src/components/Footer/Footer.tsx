import { useTranslation } from "react-i18next";
import helplines from "@/data/helplines.json";
import styles from "./Footer.module.css";

function PhoneLink({ number }: { number: string }) {
  return (
    <a className={styles.phone} href={`tel:${number.replaceAll(" ", "")}`}>
      {number}
    </a>
  );
}

function Footer() {
  const { t } = useTranslation("common");

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>{/* Place for the shared logo */}</div>
          <p>{t("footer.slogan")}</p>
        </div>

        {/* No pages yet, so the items are plain text. When a page exists, wrap its item in Link from "react-router":
            <li><Link to="/about">{t("footer.links.about")}</Link></li>
            Paths: /about, /how-it-works, /faq, /lab-values, /nutrients, /impressum, /datenschutz */}
        <ul className={styles.links}>
          <li>{t("footer.links.about")}</li>
          <li>{t("footer.links.howItWorks")}</li>
          <li>{t("footer.links.faq")}</li>
          <li className={styles.laptopOnly}>{t("footer.links.labValues")}</li>
          <li className={styles.laptopOnly}>{t("footer.links.nutrients")}</li>
          <li>{t("footer.links.imprint")}</li>
          <li>{t("footer.links.privacy")}</li>
        </ul>
      </div>

      <section className={styles.info}>
        <h2 className={styles.infoTitle}>{t("footer.info.title")}</h2>
        <p>
          <PhoneLink number={helplines.emergency} /> –{" "}
          {t("footer.info.emergency")}
        </p>
        <p>
          <PhoneLink number={helplines.medicalService} /> –{" "}
          {t("footer.info.medicalService")}
        </p>
        <p>
          {t("footer.info.telefonSeelsorge")}:{" "}
          <PhoneLink number={helplines.telefonSeelsorge1} /> ·{" "}
          <PhoneLink number={helplines.telefonSeelsorge2} /> ·{" "}
          <PhoneLink number={helplines.telefonSeelsorge3} />
        </p>
        <p>
          {t("footer.info.telefonDoweria")}:{" "}
          <PhoneLink number={helplines.telefonDoweria} />
        </p>
      </section>

      <p className={styles.copyright}>{t("footer.copyright")}</p>
    </footer>
  );
}

export default Footer;
