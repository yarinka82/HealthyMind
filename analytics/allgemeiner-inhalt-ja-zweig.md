# Bildschirm „Ich werde bereits ärztlich begleitet“ & allgemeiner Inhalt (DE)

> **Hauptdatei für die Website (DE).** Ukrainische Version: `allgemeiner-inhalt-ja-zweig-ua.md`.
> **Variante A (MVP, 7С).** Synchronisiert mit: `BA-04`, `09 Тексти платформи (7С)`, `Q-26`, `Q-27`, `Q-31`.
> Verantwortlich: Anton Kulik (Analyst 3). Status: **Aktualisiert auf Stand 27.12.2026**.

---

## 1. Wann dieser Bildschirm angezeigt wird (`T-06`, `T-09`)
- Einstiegsfrage (`T-06`): *„Was passt gerade besser zu Ihnen?“*
- Antwort 3 (`T-09`): **„Ich werde bereits ärztlich begleitet“**
- **Verhalten:** Der Fragebogen wird **nicht** gestartet. Kein Ergebnislevel und keine Zustände. Am unteren Ende des Bildschirms wird der **allgemeine Warnzeichen-Block (`RF-1…RF-9`)** mit der Hinweiszeile **`Hilfetelefone: Bereich „Info“`** angezeigt (ohne direkte Telefonnummern).

---

## 2. Bildschirm-Texte (`T-12`, `T-48`, `T-18`)

- **Haupttext (`T-12`):**
  > Schön, dass Sie ärztlich begleitet werden. Dann besprechen Sie Ihre Fragen am besten mit Ihrer Ärztin oder Ihrem Arzt. Allgemeine Tipps zu Schlaf, Ernährung und Bewegung finden Sie hier.
- **Kurz-Warnhinweis (Ticket „Аналітик 3“):**
  > Dies ist keine medizinische Beratung und keine Behandlung. Es handelt sich ausschließlich um allgemeine Tipps für einen gesunden Lebensstil.
- **Warnzeichen-Block am unteren Ende:** Liste `RF-1…RF-9` aus [disclaimers.md](disclaimers.md), direkt darunter: `Hilfetelefone: Bereich „Info“`.
- **Pflicht-Disclaimer am unteren Rand (`T-48`):**
  > Diese Tipps sind allgemeiner Natur und sollen ein gesundes Gleichgewicht unterstützen. Sie sind keine medizinische Empfehlung. Wenn Sie Vitamine oder Nahrungsergänzungsmittel einnehmen möchten, sprechen Sie mit Ihrer Ärztin oder Ihrem Arzt: Auch ein Zuviel kann schaden.
- **Button (`T-18`):** `Zur Startseite`

---

## 3. Karte 0 (Figma `01c`): Allgemeine Tipps (vor den 5 Checklisten)

> Entspricht der ersten Karte **„Allgemeine Tipps“** auf Bildschirm `01c` im Figma-Design (direkt oberhalb von `CL-01…CL-05`).

- **Regelmäßiger Rhythmus:** Versuchen Sie, Schlaf, Mahlzeiten und kurze Erholungspausen möglichst gleichmäßig über den Tag zu verteilen (Irish LA et al., *Sleep Med Rev* 2015, [PMID 25316558](https://pubmed.ncbi.nlm.nih.gov/25316558/)).
- **Ausgewogene Ernährung & Wasser:** Kombinieren Sie Gemüse, Obst und Vollkorn mit ausreichend Wasser oder ungesüßtem Tee — im Rahmen eventueller ärztlicher Vorgaben ([DGE](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/) · Popkin BM et al., *Nutr Rev* 2010, [PMID 20646222](https://pubmed.ncbi.nlm.nih.gov/20646222/)).
- **Sanfte Bewegung & ärztliche Rücksprache:** Bleiben Sie im eigenen Tempo moderat aktiv und besprechen Sie neue Beschwerden oder größere Änderungen im Alltag mit Ihrer Ärztin oder Ihrem Arzt (Bull FC et al., *BJSM* 2020, [PMID 33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/)).

---

## 4. Die 5 MVP-Checklisten (einzige maßgebliche Version in `content/checklists/`)

> Um Duplikate zu vermeiden, liegen die verbindlichen Checklisten-Texte und Quellen pro Punkt ausschließlich in `analytics/content/checklists/`:

| ID | Thema (`09 Тексти`) | Maßgebliche Datei (DE) |
|---|---|---|
| **CL-01** | Gesunder Schlaf (`T-13`) | [content/checklists/cl-01-gesunder-schlaf.md](content/checklists/cl-01-gesunder-schlaf.md) |
| **CL-02** | Ein Teller für den Tag (`T-14`) | [content/checklists/cl-02-ein-teller-fuer-den-tag.md](content/checklists/cl-02-ein-teller-fuer-den-tag.md) |
| **CL-03** | Bewegung im Alltag (`T-15`) | [content/checklists/cl-03-bewegung-im-alltag.md](content/checklists/cl-03-bewegung-im-alltag.md) |
| **CL-04** | Wasser und Pausen (`T-16`) | [content/checklists/cl-04-wasser-und-pausen.md](content/checklists/cl-04-wasser-und-pausen.md) |
| **CL-05** | Wann zur Ärztin oder zum Arzt? (`T-17`) | [content/checklists/cl-05-wann-zum-arzt.md](content/checklists/cl-05-wann-zum-arzt.md) |

*(Ukrainische Übersicht aller Checklisten: [content/checklists/checklists-ua.md](content/checklists/checklists-ua.md). Die Checkliste „Vorbereitung auf den Arztbesuch“ ist nicht Teil des MVP, `Q-31`.)*
