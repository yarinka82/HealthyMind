# Einheitliches Dokument: Regeln und Texte für alle drei Zweige (DE)

> **Hauptdatei für die Website (DE).** Ukrainische Erklärung für das Team: `regeln-drei-zweige-ua.md`.
> **Variante A (MVP).** Grundlage: Trello-Ticket „Аналітик 3 — загальний контент і гілка «Так» - Звернутися до лікаря“, BA-Schema „Як працює платформа (7С)“ (18.12.2026), Logik-PDF „HealthMind – Logik für das Team“, `vorsichtsmodus-regeln.md` (DA3 Halyna).
> Verantwortlich: Anton Kulik (DA2 / Analyst 3). Status: **Entwurf** — zur Abstimmung mit DA1 (Oleksandra), DA3 (Halyna), PM/BA und ärztlicher Prüfung.

---

## 1. Gesamtüberblick: 3 Einstiegszweige und 3 Ergebnisstufen

### 1.1 Einstiegsfrage (für alle Nutzerinnen und Nutzer)
- **Variante 1:** *„Haben Sie diagnostizierte chronische Erkrankungen?“*
- **Variante 2 (zur Auswahl durch PM/BA):** *„Haben Sie eine chronische Erkrankung, wegen derer Sie in Behandlung oder ärztlicher Betreuung sind?“*
- **Antwortoptionen:** `Ja` / `Nein` / `Ich weiß nicht`

| Einstiegszweig | Verlauf | Ergebnis / Zielbildschirm |
|---|---|---|
| **Zweig 1: „Ja“** | Fragebogen wird **nicht** gestartet | Warnhinweis + Empfehlung „an Ärztin/Arzt wenden“ + allgemeine Tipps (`allgemeiner-inhalt-ja-zweig.md`) |
| **Zweig 2: „Ich weiß nicht“** | 3 Klärungsfragen (**U1–U3**) | Mind. 1× „Ja“ / „Ja, manchmal“ bei U2/U3 → Abbruch & allgemeine Tipps. Alle „Nein“ → Fragebogen (Ergebnisstufe **mindestens „Vorsichtsmodus“** laut BA-Schema 7С) |
| **Zweig 3: „Nein“** | Direkt in den Fragebogen | Ergebnis nach Regeln: 1 von 3 Stufen + bis zu 3 Zustände (`Z-01…Z-07`) |

### 1.2 Die 3 Ergebnisstufen nach dem Fragebogen
Die Prüfung erfolgt **streng in dieser Reihenfolge** (höchste Priorität zuerst):

| Priorität | Stufe | Verantwortlich | Kurzbeschreibung |
|---|---|---|---|
| **1 (höchste)** | **Ärztliche Abklärung** | **DA2 (Anton)** | Warnzeichen oder starke/häufige Beschwerden → ärztlichen Rat einholen (dringend oder planmäßig) |
| **2** | **Vorsichtsmodus** | **DA3 (Halyna)** | Beschwerden ohne akute Warnzeichen → Tipps + passende Nährstoffe/Lebensmittel (`vorsichtsmodus-regeln.md`) |
| **3** | **Allgemeine Empfehlungen** | **DA1 (Oleksandra)** | Alles im grünen Bereich → allgemeine präventive Tipps |

---

## 2. Texte und Regeln nach Zweig

### 2.1 Zweig „Ja“ (Abbruch vor dem Fragebogen)
- **Regel:** Hauptfragebogen wird nicht geöffnet.
- **Pflicht-Warnhinweis:** *„Dies ist keine medizinische Beratung und keine Behandlung. Es handelt sich ausschließlich um allgemeine Tipps für einen gesunden Lebensstil.“*
- **Bildschirmtext:** *„Da bei Ihnen eine diagnostizierte chronische Erkrankung vorliegt, kann nur Ihre Ärztin oder Ihr Arzt persönliche Empfehlungen geben. Unsere Plattform führt keine Diagnostik und keine Behandlung durch.“*
- **Inhalt:** Allgemeine Tipps für einen gesunden Lebensstil + Warnzeichen-Block (`112` / `116 117`). Vollständige Texte und Themenliste siehe `allgemeiner-inhalt-ja-zweig.md`.

---

### 2.2 Zweig „Ich weiß nicht“ (3 Klärungsfragen)
**Einleitungstext:** *„Verstanden. Dann stellen wir Ihnen noch ein paar kurze Klärungsfragen.“*

| Frage | Text | Optionen | Regel |
|---|---|---|---|
| **U1** | Hatten Sie in den letzten 1–2 Jahren eine allgemeine ärztliche Untersuchung? | Ja / Nein | Stoppt den Fragebogen **nicht** (Kontextinformation) |
| **U2** | Haben Sie regelmäßig wiederkehrende oder anhaltende Symptome? | Nein / Ja, manchmal / Ja, häufig | `Ja, manchmal` und `Ja, häufig` gelten als **„Ja“** → Abbruch |
| **U3** | Nehmen Sie dauerhaft / regelmäßig Medikamente ein? | Nein / Ja | `Ja` → Abbruch |

- **Wenn U2 oder U3 = „Ja“ (inkl. „Ja, manchmal“):**
  - Fragebogen wird **nicht** gestartet.
  - **Text:** *„Es gibt Faktoren, die ärztliche Aufmerksamkeit erfordern. Wir empfehlen Ihnen, zunächst eine Ärztin oder einen Arzt zu konsultieren.“*
  - Danach: Pflicht-Warnhinweis + allgemeine Tipps (`allgemeiner-inhalt-ja-zweig.md`).
- **Wenn U2 = „Nein“ UND U3 = „Nein“:**
  - Übergang in den Fragebogen.
  - **Sonderregel (BA-Schema 7С):** Nutzerinnen und Nutzer aus dem Zweig „Ich weiß nicht“ erhalten als Ergebnisstufe **niemals niedriger als „Vorsichtsmodus“** (auch wenn im Fragebogen keine Schwellenwerte ausgelöst werden).

---

### 2.3 Zweig „Nein“ (Hauptfragebogen)
- **Übergangstext:** *„Danke! Dann können wir passende allgemeine Hinweise für Sie zusammenstellen.“*
- **Verlauf:** Nutzer beantwortet den Fragebogen → Regelprüfung (Abschnitt 3) → Ergebnisseite mit genau 1 Stufe, bis zu 3 Zuständen (`Z-01…Z-07`), Aktivitätsniveau, Warnzeichen-Block (`112`, `116 117`), ggf. TelefonSeelsorge und Fußzeilen-Disclaimer (`disclaimers.md`).

---

## 3. Schwellenwerte & Regeln der Stufe „Ärztliche Abklärung“ (DA2)

> **Wichtiger Abstimmungshinweis für PM/BA:** Derzeit existieren zwei Fragebogen-Varianten im Projekt:
> - **Modell A-10** (10 Fragen, Werte 1–4): Logik-PDF & `vorsichtsmodus-regeln.md` (Halyna).
> - **Modell A-30** (Etappe 1: 22 Fragen + bedingte Etappe 2: 8 Symptomfragen 23–30): BA-Schema 7С (18.12.2026).
>
> Beide Regelsätze sind unten vollständig beschrieben, damit das Team sie direkt in `rules.json` übernehmen kann, sobald die finale Fragebogen-Version bestätigt ist.

### 3.1 Schwellenwerte für Modell A-10 (synchronisiert mit `vorsichtsmodus-regeln.md`)

| Stufe | Bedingung (Antwortwerte 1–4) |
|---|---|
| **Ärztliche Abklärung** | Frage 5 (Schmerzen/Beschwerden) = **4 („Stark“)** **ODER** Frage 9 (konkrete Symptome) = **4 („Viele oder starke“)** **ODER** mindestens **2 Antworten mit Wert 4** auf den Schlüsselfragen **1, 5, 9, 10** |
| **Vorsichtsmodus** | Keine Bedingung für „Ärztliche Abklärung“ **UND** (**mindestens 3 Antworten mit Wert 2** ODER **mindestens 1 Antwort mit Wert 3 oder 4** ODER Einstieg über Zweig „Ich weiß nicht“) |
| **Allgemeine Empfehlungen** | Alle übrigen Fälle (nur Werte 1–2, höchstens 2× Wert 2, und Einstieg über Zweig „Nein“) |

### 3.2 Schwellenwerte für Modell A-30 (BA-Schema 7С, 18.12.2026)

1. **Etappe 2 (Fragen 23–30) öffnen, wenn mindestens eines zutrifft:**
   - „Häufig“ bei Frage 9 (emotionaler Zustand beeinträchtigt Alltag) **ODER** Frage 19 (körperlicher Zustand schränkt Aktivität ein), **ODER**
   - 2 oder mehr Antworten „Häufig“ innerhalb eines Blocks (Emotional 1–9 oder Körperlich 10–22), **ODER**
   - „Häufig“ bei Frage 22.
   - *Sonst:* Direkt zum Ergebnis ohne Etappe 2.
2. **Stufe 1 — Akute Warnzeichen (DRINGEND):**
   - **„Häufig“ bei Frage 26 (Herzrasen), 27 (Atemnot) oder 28 (Taubheitsgefühl)** → **DRINGEND:** *„Wir empfehlen, so schnell wie möglich ärztliche Hilfe aufzusuchen.“* + **112 / 116 117**.
   - **„Manchmal“ bei Frage 26, 27, 28 ODER „Häufig“ bei Frage 30 (andere Symptome)** → *„Wir empfehlen, eine Ärztin oder einen Arzt aufzusuchen.“* (Stufe „Ärztliche Abklärung“).
3. **Stufe 2 — Ergebnisstufe:**
   - **Ärztliche Abklärung:** Warnzeichen-Trigger oben **ODER** „Häufig“ bei Frage 9 oder 19 **ODER** 3+ „Häufig“ in einem Block.
   - **Vorsichtsmodus:** Keine Bedingung für „Ärztliche Abklärung“, **UND** (mindestens ein Zustand `Z-01…Z-07` aktiv ODER 1–2× „Häufig“ ODER 3+ „Manchmal“ in einem Block ODER Zweig „Ich weiß nicht“).
   - **Allgemeine Empfehlungen:** Alle übrigen Fälle (nur aus Zweig „Nein“).

### 3.3 Pflicht-Ausgaben bei „Ärztliche Abklärung“
- **Aktivitätsniveau heute:** Immer **„Besser ausruhen“** (unabhängig von Frage 1).
- **Texte:** Dringend-Hinweis (bei akuten Warnzeichen) oder Planmäßig-Hinweis aus `disclaimers.md`, Abschnitt 2.4.
- **Keine Facharztnamen:** Immer nur neutral „Ärztin oder Arzt“.
- **Kontakte:** `112` und `116 117` immer sichtbar; bei emotionalem Signal / `Z-03` zusätzlich `TelefonSeelsorge` (`0800 111 0 111` / `0800 111 0 222`).

---

## 4. Verknüpfung der Dateien im Ordner `analytics/`

| Bereich | Datei (DE — Hauptdatei) | Datei (UA — Team) | Verantwortlich |
|---|---|---|---|
| Disclaimer & Hilfekontakte | `disclaimers.md` | `disclaimers-ua.md` | Anton (DA2 / Analyst 3) |
| Zweig „Ja“ & allgemeiner Inhalt | `allgemeiner-inhalt-ja-zweig.md` | `allgemeiner-inhalt-ja-zweig-ua.md` | Anton (DA2 / Analyst 3) |
| Einheitliche 3-Zweig-Regeln & Ärztliche Abklärung | `regeln-drei-zweige.md` | `regeln-drei-zweige-ua.md` | Anton (DA2 / Analyst 3) |
| Stufe „Vorsichtsmodus“ & Zustände `Z-01…Z-07` | `vorsichtsmodus-regeln.md` | `vorsichtsmodus-regeln-ua.md` | Halyna (DA3) |
| Stufe „Allgemeine Empfehlungen“ | *(folgt durch DA1)* | *(folgt durch DA1)* | Oleksandra (DA1) |
| Referenzverzeichnisse | `reference/vitamine-mineralstoffe.md`, `reference/laborwerte-blut.md` | — | Halyna (DA3) |

---

## 5. Entwurf der JSON-Regelstruktur für das Frontend (`rules.json`)

```json
{
  "version": "mvp-draft-1.0",
  "entryQuestion": {
    "options": ["yes", "no", "not_sure"],
    "yesAction": "show_general_content_only",
    "notSureClarifying": {
      "u1_checkup_stops_flow": false,
      "u2_symptoms_stop_values": ["yes_sometimes", "yes_often"],
      "u3_medications_stop_values": ["yes"],
      "minResultLevelIfContinued": "caution"
    }
  },
  "evaluationOrder": ["medical_assessment", "caution", "general"],
  "modelA10": {
    "medical_assessment": {
      "anySingleQuestionEquals4": [5, 9],
      "minCountOf4InKeyQuestions": {
        "questions": [1, 5, 9, 10],
        "minCount": 2
      },
      "forcedActivityLevel": "rest"
    },
    "caution": {
      "minCountOfValue2": 3,
      "minCountOfValue3Or4": 1
    },
    "maxStatesDisplayed": 3,
    "showPsychologicalHelpIf": {
      "question": 6,
      "values": [3, 4]
    }
  },
  "emergencyContactsDE": {
    "emergency": "112",
    "onCallDoctor": "116 117",
    "psychologicalHelp": ["0800 111 0 111", "0800 111 0 222"]
  }
}
```

