# Einheitliches Dokument: Regeln und Texte für alle drei Zweige (DE)

> **Hauptdatei für die Website (DE).** Ukrainische Erklärung für das Team: `regeln-drei-zweige-ua.md`.
> **Variante A (MVP, Paket 7С).** Grundlage: Trello-Ticket „Аналітик 3 — загальний контент і гілка «Так» - Звернутися до лікаря“, `BA-03-result-screen.md`, `BA-04-questionnaire-rules.md`, `BA-platform-texts-UA-DE.md` (Stand 21.12.2026), `states/zustand-01…07` (DA3 Halyna).
> Verantwortlich: Anton Kulik (DA2 / Analyst 3). Status: **Entwurf (aktualisiert auf 7С)** — zur Abstimmung mit DA1 (Oleksandra), DA3 (Halyna), PM/BA und ärztlicher Prüfung.

---

## 1. Gesamtüberblick: Einstiegsfrage (3 Optionen → 2 Wege) & 3 Ergebnisstufen

### 1.1 Einstiegsfrage (für alle Nutzerinnen und Nutzer)
- **Kurztext über der Frage (`T-05`):** *„HealthMind stellt keine Diagnosen. Hier finden Sie Tipps für einen gesunden Lebensstil.“*
- **Einstiegsfrage (`T-06`):** *„Was passt gerade besser zu Ihnen?“*
- **Einzelauswahl (3 Optionen):**

| Option | Text (`T-07`–`T-09`) | Verlauf | Zielbildschirm |
|---|---|---|---|
| **1 (`T-07`)** | *„Ich möchte mehr über einen gesunden Lebensstil erfahren“* | Startet Fragebogen (Etappe 1) | Ergebnis: 1 von 3 Stufen |
| **2 (`T-08`)** | *„Ich möchte herausfinden, was ich an meinen Gewohnheiten ändern kann“* *(offene Frage `Q-37`)* | Startet Fragebogen (Etappe 1) | Ergebnis: 1 von 3 Stufen |
| **3 (`T-09`)** | *„Ich werde bereits ärztlich begleitet“* *(offene Frage `Q-37`, früher Zweig „Ja“)* | Fragebogen wird **nicht** gestartet | Ruhiger Hinweis + allgemeine Tipps + 5 Checklisten (`allgemeiner-inhalt-ja-zweig.md`) |

### 1.2 Die 3 Ergebnisstufen nach dem Fragebogen
Die Prüfung erfolgt **streng in dieser Reihenfolge** (höchste Priorität zuerst):

| Priorität | Stufe (`T-31`–`T-35`) | Verantwortlich | Kurzbeschreibung |
|---|---|---|---|
| **1 (höchste)** | **Wir empfehlen, ärztlichen Rat einzuholen** (`T-35`) | **DA2 (Anton)** | Schlüsselfragen, rote Flaggen (Q26–28) oder 3+ „Oft“ in einem Block → ruhige Empfehlung für Arztgespräch |
| **2** | **Achtsamer Modus** (`T-33`, weicher: *„Zeit, etwas mehr auf sich zu achten“*, `T-34`) | **DA3 (Halyna)** | 1–2× „Oft“ in einem Block ohne Arzt-Trigger → bis zu 3 Zustände (`Z-01…Z-07`) + Lebensmittel (`states/zustand-*.md`) |
| **3** | **Allgemeine Empfehlungen** (`T-31`, weicher: *„Sie sind auf einem guten Weg“*, `T-32`) | **DA1 (Oleksandra)** | 0× „Oft“ in allen Blöcken und keine roten Flaggen → 1 Kurztipp je Zustand + 5 Checklisten + Themenauswahl |

---

## 2. Texte und Regeln nach Einstiegsoption

### 2.1 Option 3: „Ich werde bereits ärztlich begleitet“ (`T-09`)
- **Regel:** Hauptfragebogen wird **nicht** geöffnet.
- **Bildschirmtext (`T-12`):** *„Schön, dass Sie ärztlich begleitet werden. Dann besprechen Sie Ihre Fragen am besten mit Ihrer Ärztin oder Ihrem Arzt. Allgemeine Tipps zu Schlaf, Ernährung und Bewegung finden Sie hier.“*
- **Kurz-Warnhinweis (Trello-Ticket):** *„Dies ist keine medizinische Beratung und keine Behandlung. Es handelt sich ausschließlich um allgemeine Tipps für einen gesunden Lebensstil.“*
- **Inhalt:** Die 5 Checklisten (`CL-01`–`CL-05`) + kompakte Alltagstipps + Fußzeilen-Disclaimer (`T-48`). **Keine Telefonnummern auf diesem Bildschirm.** Vollständige Texte siehe `allgemeiner-inhalt-ja-zweig.md`.

### 2.2 Optionen 1 & 2: Start des Fragebogens (`T-07`, `T-08`)
- **Übergangstext (`T-11`):** *„Danke! Dann können wir passende Empfehlungen zu Schlaf, Ernährung, Aktivität und Energie für Sie zusammenstellen.“*
- **Antwortskala für alle 30 Fragen (`T-24`–`T-29`):**
  - `Oft` (*mehrmals pro Woche*)
  - `Selten` (*ab und zu, 1–3 Mal in 2 Wochen*)
  - `Nie` (*kein Mal*)
- **Kopfzeile über jedem Block (`T-19`):** *„In den letzten 2 Wochen …“*

---

## 3. Fragebogen-Aufbau & Schwellenwerte (Paket 7С, `BA-04`)

### 3.1 Etappe 1 (für alle: 22 Fragen)
- **Block 1 — Emotionaler Zustand (`T-20`, Fragen 1–9):** `Q-09` ist Schlüsselfrage (*emotionaler Zustand beeinträchtigt Alltag*).
- **Block 2 — Körperliches Wohlbefinden (`T-21`, Fragen 10–22):** `Q-19` ist Schlüsselfrage (*körperlicher Zustand schränkt Aktivität ein*).

### 3.2 Bedingte Etappe 2 — „Symptome“ (`T-22`, Fragen 23–30)
- **Einleitungstext (`T-30`):** *„Noch ein paar kurze Fragen, damit die Tipps besser zu Ihnen passen.“*
- **Wann Etappe 2 geöffnet wird (`BA-04`):** Nur wenn nach Etappe 1 in mindestens einem Block **1–2× „Oft“** (mittlere Zone) vorliegt **UND** die Stufe nicht bereits „Wir empfehlen, ärztlichen Rat einzuholen“ ist.
  - Liegt in einem Block bereits **3+× „Oft“** vor oder `Q-09`/`Q-19` = „Oft“ → direkt Stufe 3 ohne Etappe 2.
  - Liegt in beiden Blöcken **0× „Oft“** vor → direkt Stufe 1 („Allgemeine Empfehlungen“) ohne Etappe 2.
- **Besondere Fragen in Etappe 2:**
  - `Q-26`: Herzrasen oder Herzstolpern
  - `Q-27`: Atemnot bei gewöhnlichen Alltagsaktivitäten
  - `Q-28`: Taubheitsgefühle oder Kribbeln in Armen oder Beinen
  - `Q-30`: andere ungewohnte körperliche Beschwerden, die beunruhigen

### 3.3 Schwellenwerte für die 3 Ergebnisstufen (pro Block, strengster Wert zählt)

| Stufe | Bedingung (Paket 7С) |
|---|---|
| **1. Wir empfehlen, ärztlichen Rat einzuholen** (`T-35`, DA2) | **„Oft“** bei Schlüsselfrage **`Q-09`**, **`Q-19`** oder **`Q-30`** **ODER** **„Selten“ oder „Oft“** bei **`Q-26`**, **`Q-27`** oder **`Q-28`** **ODER** **3 oder mehr „Oft“** in einem Block |
| **2. Achtsamer Modus** (`T-33`, DA3) | Keine Bedingung für Stufe 1 **UND** **1–2× „Oft“** in mindestens einem Block |
| **3. Allgemeine Empfehlungen** (`T-31`, DA1) | **0× „Oft“** in allen Blöcken **UND** keine roten Flaggen |

### 3.4 Pflicht-Aufbau bei „Wir empfehlen, ärztlichen Rat einzuholen“ (`BA-03`)
- **Ruhiger Ton (keine Panikwörter):** Kein separates „DRINGEND“/„sofort“, keine Telefonnummern auf der Ergebnisseite.
- **Block `B-07` an erster Stelle** direkt nach der Überschrift `B-01`:
  - Überschrift (`T-41`): *„Wann Sie ärztlichen Rat einholen sollten“*
  - Text (`T-42`): *„Bitte wenden Sie sich an eine Ärztin oder einen Arzt, wenn Sie etwas beunruhigt.“*
- **Gekürzte Blöcke:** „Was Sie jetzt tun können“ (`B-05`) und „Was Sie unterstützen kann“ (`B-06`) jeweils auf **1 Punkt** verkürzt.
- **Warnzeichen-Block (`T-47`, `RF-1`–`RF-9`):** Auf jeder Ergebnisseite sichtbar.
- **Einheitlicher Disclaimer (`T-48`):** Am Ende der Ergebnisseite sichtbar.
- **Keine Facharztnamen:** Immer neutral „Ärztin oder Arzt“.
- **Telefonnummern (`112`, `116 117`, `TelefonSeelsorge`, `Telefon Doweria`):** Ausschließlich im Bereich **„Info“ im Footer** (`disclaimers.md`, Abschnitt 4).

---

## 4. Verknüpfung der Dateien im Ordner `analytics/`

| Bereich | Datei (DE — Hauptdatei) | Datei (UA — Team) | Verantwortlich |
|---|---|---|---|
| Disclaimer & Hilfekontakte | `disclaimers.md` | `disclaimers-ua.md` | Anton (DA2 / Analyst 3) |
| Zweig „Ärztlich begleitet“ & allgemeiner Inhalt | `allgemeiner-inhalt-ja-zweig.md` | `allgemeiner-inhalt-ja-zweig-ua.md` | Anton (DA2 / Analyst 3) |
| Einheitliche 3-Zweig-Regeln & Arzt-Empfehlung | `regeln-drei-zweige.md` | `regeln-drei-zweige-ua.md` | Anton (DA2 / Analyst 3) |
| Checklisten MVP (`CL-01`–`CL-05`) | `content/checklists/cl-01…05-*.md` | *(zweisprachig DE/UA)* | Anton (DA2 / Analyst 3) |
| Stufe „Achtsamer Modus“ & Zustände `Z-01…Z-07` | `vorsichtsmodus-regeln.md` (`analytics/halyna`) | `vorsichtsmodus-regeln-ua.md` | Halyna (DA3) |
| Stufe „Allgemeine Empfehlungen“ | *(folgt durch DA1)* | *(folgt durch DA1)* | Oleksandra (DA1) |

---

## 5. Entwurf der JSON-Regelstruktur für das Frontend (`rules.json`, Paket 7С)

```json
{
  "version": "mvp-7c-1.0",
  "entryQuestion": {
    "id": "T-06",
    "options": [
      { "id": "T-07", "value": "learn_more", "action": "start_questionnaire" },
      { "id": "T-08", "value": "change_habits", "action": "start_questionnaire" },
      { "id": "T-09", "value": "doctor_care", "action": "show_general_content_only" }
    ]
  },
  "questionnaire": {
    "scale": ["often", "rarely", "never"],
    "stage1": {
      "emotionalBlock": { "questions": [1, 2, 3, 4, 5, 6, 7, 8, 9], "keyQuestion": 9 },
      "physicalBlock": { "questions": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22], "keyQuestion": 19 }
    },
    "stage2": {
      "questions": [23, 24, 25, 26, 27, 28, 29, 30],
      "openIfAnyBlockOftenCountIn": [1, 2],
      "skipIfDoctorLevelAlreadyTriggered": true
    }
  },
  "evaluationOrder": ["doctor_advice", "caution", "general"],
  "levels": {
    "doctor_advice": {
      "keyQuestionsOften": [9, 19, 30],
      "redFlagQuestionsRarelyOrOften": [26, 27, 28],
      "minOftenInAnyBlock": 3,
      "showDoctorBlockFirst": true,
      "limitActionItemsTo": 1,
      "limitProductItemsTo": 1
    },
    "caution": {
      "oftenCountInAnyBlock": [1, 2],
      "maxStatesDisplayed": 3
    },
    "general": {
      "maxOftenCountAcrossAllBlocks": 0
    }
  },
  "showPhoneNumbersOnResultScreens": false,
  "footerInfoContactsDE": {
    "emergency": "112",
    "onCallDoctor": "116 117",
    "telefonSeelsorge": ["0800 111 0 111", "0800 111 0 222", "116 123"],
    "telefonDoweria": "+49 30 44 03 08 454"
  }
}
```
