# Einheitliches Dokument: Regeln, 3 Ergebnis-Zweige (je 7 Zustände) & `rules.json` (DE)

> **Hauptdatei (DE, Arbeitsübersetzung laut `09 Тексти платформи`).** Ukrainische Version: `regeln-drei-zweige-ua.md`.
> **Variante A (MVP, 7С).** Synchronisiert mit: `BA-02` (20.12.2026), `BA-03` (20.12.2026), `BA-04` (20.12.2026), `BA-questions` (`Q-01…Q-37`), `09 Тексти платформи (7С)`.
> Verantwortlich: Anton Kulik (Analyst 3). Status: **Aktualisiert auf Stand 23.12.2026 — inkl. 7 Zustände pro Zweig und Quellen aus medizinischen Fachzeitschriften**.

---

## 1. Einstiegsfrage & Nutzerweg (`BA-04` Abschn. 3–4, `Q-26`, `Q-30`)

- **Hinweis über der Frage (`T-05`):** *„HealthMind stellt keine Diagnosen. Hier finden Sie Tipps für einen gesunden Lebensstil.“*
- **Einstiegsfrage (`T-06`):** *„Was passt gerade besser zu Ihnen?“*
- **Wichtig (`Q-30`):** Der frühere Zweig „Ich weiß nicht“ mit 3 Klärungsfragen wurde **gestrichen**. Es gibt 3 Antworten und 2 Wege:

| Antwort | Text (`09 Тексти`) | Weg |
|---|---|---|
| **1 (`T-07`)** | Ich möchte mehr über einen gesunden Lebensstil erfahren | Übergang (`T-11`): *„Danke! Dann können wir passende Tipps zu Schlaf, Ernährung, Bewegung und Energie für Sie zusammenstellen.“* → Fragebogen (30 Fragen, 2 Etappen) |
| **2 (`T-08`)** | Ich möchte herausfinden, was ich an meinen Gewohnheiten ändern kann | Übergang (`T-11`): *„Danke! Dann können wir passende Tipps zu Schlaf, Ernährung, Bewegung und Energie für Sie zusammenstellen.“* → Fragebogen (30 Fragen, 2 Etappen) |
| **3 (`T-09`)** | Ich werde bereits ärztlich begleitet | **Kein Fragebogen** → Bildschirm `T-12` + 5 MVP-Checklisten (`allgemeiner-inhalt-ja-zweig.md`) |

---

## 2. Fragebogen & Schwellenwerte (`BA-04` Abschn. 5–9, `Q-34`, `Q-35`)

- **Zeitraum (`T-19`):** *„In den letzten 2 Wochen …“*
- **Antwortskala (3 Antworten, keine Punkte):**
  - `Oft` (`often`, `T-24/25`): *mehrmals pro Woche* → zählt als Signal.
  - `Selten` (`rarely`, `T-26/27`): *ab und zu, 1–3 Mal in 2 Wochen*.
  - `Nie` (`never`, `T-28/29`): *kein Mal*.
- **Etappe 1 (immer, 22 Fragen):** Block `Emotionaler Zustand` (1–9, Schlüsselfrage **9**) + Block `Körperliches Wohlbefinden` (10–22, Schlüsselfrage **19**).
- **Etappe 2 (`Symptome`, Fragen 23–30):** öffnet sich **nur in der Mittelzone** — wenn in einem Block 1–2× `Oft` vorliegt und noch **kein** Level „ärztlicher Rat“ erreicht ist (`openStage2If`).
- **Zustände (`Z-01…Z-07`):** Ein Zustand wird aktiviert ab **1× `Oft`** auf einer seiner Fragen. Angezeigt werden bis zu **3 Zustände** mit der höchsten Anzahl `Oft` (bei Gleichstand nach Zustandsnummer).

### Die 3 Ergebnis-Zweige (Stufen)

| Arbeitsname | Bildschirm-Titel DE (`Q-35`) | Farbe | Bedingung (je Block geprüft, höchstes Level gewinnt) |
|---|---|---|---|
| **Allgemeine Empfehlungen** (`general`) | **Sie sind auf einem guten Weg** (`T-32`) | Grün | 0× `Oft` in allen Blöcken |
| **Achtsamer Modus** (`caution`) | **Zeit, etwas mehr auf sich zu achten** (`T-34`) | Gelb / Orange | 1–2× `Oft` in einem Block (und keine Bedingung für `doctor`) |
| **Ärztlicher Rat** (`doctor`) | **Wir empfehlen, ärztlichen Rat einzuholen** (`T-35`) | Rot | `Oft` auf **9, 19 oder 30**, **ODER** `Selten`/`Oft` auf **26, 27 oder 28**, **ODER** **3+ `Oft`** in einem Block |

> **Verbindliche Display-Regeln (`BA-03` Abschn. 3–4, `Q-10`, `Q-34`):**
> - Ruhiger Ton, **keine** separate Notfall-Maske, **keine** Wörter wie „sofort“ / „dringend“.
> - **Keine Telefonnummern** auf der Ergebnisseite (nur im Footer „Info“, siehe `disclaimers.md`).
> - Bei `doctor`: Block `B-07` steht **als Erster**; Blöcke `B-05` und `B-06` werden auf je **1 Punkt** gekürzt.

---

## 3. Alle 7 Zustände für Zweig 1: „Allgemeine Empfehlungen“ (`general` — `T-32`)

> **Verantwortung: Oleksandra (Analystin 1).** Laut `BA-02` & `BA-04` (Abschn. 7, `Q-32`): Auf diesem Bildschirm sieht die Person zuerst **je 1 kurzen Tipp** aus allen 7 Zuständen (`Z-01…Z-07`). Darunter folgt `B-13` (*„Möchten Sie ausführlichere Tipps zu 1–2 Themen? Wählen Sie die Themen aus.“*) mit den 7 Themennamen; bei Auswahl erscheinen die erweiterten Lebensstil-Tipps.

| ID | Themenname (`B-13`) | Kurzer Tipp (immer sichtbar, `05`) | 3 ausführliche Lebensstil-Tipps (bei Auswahl in `B-13`, Figma `05b`) | Quelle (Fachzeitschrift / Leitlinie) |
|---|---|---|---|---|
| **Z-01** | Energie & Alltag | Gehen Sie täglich mindestens 15 Minuten bei Tageslicht nach draußen. | 1) Starten Sie den Tag mit Tageslicht und einem Glas Wasser. 2) Essen Sie regelmäßig mit Vollkorn, Gemüse und Eiweißquellen. 3) Planen Sie alle 90 Minuten eine kurze 5-Minuten-Pause ein. | Bull FC et al., *BJSM* 2020 ([PMID 33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/)) · [DGE](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/) |
| **Z-02** | Schlaf & Stress | Halten Sie möglichst gleichbleibende Schlafens- und Aufstehzeiten ein. | 1) Verzichten Sie ab dem Nachmittag auf Kaffee und starken Tee. 2) Legen Sie Smartphone und Laptop 1 Stunde vor dem Schlafen weg. 3) Lüften Sie das Schlafzimmer kurz vor dem Zubettgehen. | Irish LA et al., *Sleep Med Rev* 2015 ([PMID 25316558](https://pubmed.ncbi.nlm.nih.gov/25316558/)) · Gardiner C et al., *Sleep Med Rev* 2023 ([PMID 36870101](https://pubmed.ncbi.nlm.nih.gov/36870101/)) |
| **Z-03** | Stimmung & Balance | Planen Sie jeden Tag eine kleine Aktivität ein, die Ihnen Freude macht. | 1) Nutzen Sie regelmäßige moderate Bewegung (z. B. zügiges Gehen an der frischen Luft). 2) Nehmen Sie sich 5–10 Minuten für ruhige Atem- oder Achtsamkeitsübungen. 3) Pflegen Sie regelmäßigen Austausch mit vertrauten Menschen. | Singh B et al., *BJSM* 2023 ([PMID 36796860](https://pubmed.ncbi.nlm.nih.gov/36796860/)) · Goyal M et al., *JAMA Intern Med* 2014 ([PMID 24395196](https://pubmed.ncbi.nlm.nih.gov/24395196/)) |
| **Z-04** | Bewegung im Alltag | Stehen Sie bei längerem Sitzen einmal pro Stunde auf und bewegen Sie sich kurz. | 1) Legen Sie kurze Alltagswege zu Fuß oder mit dem Fahrrad zurück. 2) Wählen Sie im Alltag häufiger die Treppe statt des Aufzugs. 3) Bauen Sie 2–3 Mal pro Woche leichte Kräftigungs- oder Dehnübungen ein. | Ekelund U et al., *BMJ* 2019 ([PMID 31434697](https://pubmed.ncbi.nlm.nih.gov/31434697/)) · Bull FC et al., *BJSM* 2020 ([PMID 33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/)) |
| **Z-05** | Kopf & Entspannung | Trinken Sie regelmäßig Wasser und machen Sie bei Bildschirmarbeit kurze Augenpausen. | 1) Halten Sie tagsüber eine Wasserflasche in Sichtweite (Orientierung ~1,5 L/Tag). 2) Lüften Sie Arbeitsräume regelmäßig und lockern Sie Nacken und Schultern. 3) Achten Sie auf regelmäßige Mahlzeiten und gleichmäßige Schlafzeiten. | Popkin BM et al., *Nutr Rev* 2010 ([PMID 20646222](https://pubmed.ncbi.nlm.nih.gov/20646222/)) · [gesund.bund.de](https://gesund.bund.de/) |
| **Z-06** | Ernährung & Appetit | Kombinieren Sie zu jeder Hauptmahlzeit Gemüse oder Obst mit Vollkorn. | 1) Nehmen Sie mehrmals pro Woche Hülsenfrüchte, Nüsse oder Fisch in Ihren Speiseplan auf. 2) Wählen Sie Wasser oder ungesüßten Tee statt gezuckerter Getränke. 3) Essen Sie möglichst in Ruhe und ohne Bildschirm. | Aune D et al., *Int J Epidemiol* 2017 ([PMID 28338764](https://pubmed.ncbi.nlm.nih.gov/28338764/)) · Aune D et al., *BMJ* 2016 ([PMID 27301975](https://pubmed.ncbi.nlm.nih.gov/27301975/)) |
| **Z-07** | Erholung & Rhythmus | Planen Sie bewusst kurze Erholungspausen zwischen intensiven Aufgaben ein. | 1) Wechseln Sie konzentrierte Arbeitsphasen mit kurzen Bewegungspausen ab. 2) Achten Sie auf ein ausgewogenes Verhältnis von Belastung, Schlaf und Trinken. 3) Beenden Sie den Arbeitstag mit einem klaren Übergang in die Freizeit. | Bull FC et al., *BJSM* 2020 ([PMID 33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/)) · [gesundheitsinformation.de](https://www.gesundheitsinformation.de/) |

---

## 4. Alle 7 Zustände für Zweig 2: „Achtsamer Modus“ (`caution` — `T-34`)

> Detailtexte, Regeln und EU-Nährstofftabellen (`VO (EU) 432/2012`) pflegt Halyna (Analystin 2) in [achtsamer-modus-regeln.md](achtsamer-modus-regeln.md), [states/gut-zu-wissen-achtsamer-modus.md](states/gut-zu-wissen-achtsamer-modus.md), [reference/vitamine-mineralstoffe.md](reference/vitamine-mineralstoffe.md), [reference/laborwerte-blut.md](reference/laborwerte-blut.md) und [reference/laborwerte-urin.md](reference/laborwerte-urin.md). Unten die synchronisierte Übersicht mit den neuen `BA-04`-Triggerfragen und direkter Verlinkung zu jeder Zustandsdatei.

| ID | Zustand (`09 Тексти`) & Datei | Auslösende Fragen (`Oft`) | Kern-Empfehlung (`B-05` / `B-06` über Lebensmittel) | Quelle (Fachzeitschrift / EU-Register) |
|---|---|---|---|---|
| **Z-01** | [Müdigkeit, Schwäche, wenig Energie](states/zustand-01-muedigkeit.md) | 10, 11, 13, 14 | 15 Min. Tageslicht-Spaziergang, Wasser + ausgewogene Mahlzeit; eisen- & magnesiumreiche Lebensmittel (Kürbiskerne, Haferflocken, Linsen). | [VO (EU) 432/2012](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0432) · [AWMF/DEGAM 053-002](https://register.awmf.org/de/leitlinien/detail/053-002) |
| **Z-02** | [Schlechter Schlaf, Stress, Anspannung](states/zustand-02-schlaf-stress.md) | 3, 4, 5, 6, 8, 12, 16; Etappe 2: 29 | Feste Schlafenszeit, kein Koffein ab Nachmittag, 1 Std. vor dem Schlafen bildschirmfrei; magnesium- & B-vitaminreiche Lebensmittel (Nüsse, Vollkorn). | Irish LA et al., *Sleep Med Rev* 2015 ([PMID 25316558](https://pubmed.ncbi.nlm.nih.gov/25316558/)) · Gardiner C et al., *Sleep Med Rev* 2023 ([PMID 36870101](https://pubmed.ncbi.nlm.nih.gov/36870101/)) |
| **Z-03** | [Gedrückte Stimmung, Ängstlichkeit](states/zustand-03-stimmung.md) | 1, 2, 7, 9 | Tageslicht, sanfte Bewegung (Spaziergang), ruhige Atemübungen und Austausch mit vertrauten Menschen; fettreicher Fisch, Nüsse, Vollkorn. | Singh B et al., *BJSM* 2023 ([PMID 36796860](https://pubmed.ncbi.nlm.nih.gov/36796860/)) · Goyal M et al., *JAMA Intern Med* 2014 ([PMID 24395196](https://pubmed.ncbi.nlm.nih.gov/24395196/)) |
| **Z-04** | [Wenig Bewegung und Müdigkeit](states/zustand-04-bewegung-muedigkeit.md) | 15, 18, 21 | Stündlich kurz aufstehen, kleine Alltagswege zu Fuß, sanfter Einstieg ohne Überforderung; Vollkorn, Hülsenfrüchte, ausreichend Wasser. | Bull FC et al., *BJSM* 2020 ([PMID 33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/)) · Ekelund U et al., *BMJ* 2019 ([PMID 31434697](https://pubmed.ncbi.nlm.nih.gov/31434697/)) |
| **Z-05** | [Kopfschmerzen, Schwindel, ungewohnte Körperempfindungen](states/zustand-05-kopf-schwindel.md) | 22; Etappe 2: 25, 30 | Wasser trinken, Raum lüften, Bildschirm-Pause, Nacken lockern; regelmäßige Mahlzeiten mit Vollkorn, Nüssen und Gemüse. | Popkin BM et al., *Nutr Rev* 2010 ([PMID 20646222](https://pubmed.ncbi.nlm.nih.gov/20646222/)) · Do TP et al., *Neurology* 2019 ([PMID 30587518](https://pubmed.ncbi.nlm.nih.gov/30587518/)) |
| **Z-06** | [Appetit und Ernährung](states/zustand-06-appetit.md) | 20; Etappe 2: 23, 24 | Kleinere, regelmäßige, leicht verdauliche Mahlzeiten; Gemüse, Hafer, Hülsenfrüchte, ausreichend Wasser/ungesüßter Tee. | [DGE](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/) · Aune D et al., *Int J Epidemiol* 2017 ([PMID 28338764](https://pubmed.ncbi.nlm.nih.gov/28338764/)) |
| **Z-07** | [Allgemeines Unwohlsein](states/zustand-07-befinden.md) | 17, 19 | Tempo drosseln, bewusste Ruhepause einplanen, ausreichend trinken und leicht essen; Beschwerden einige Tage beobachten. | [gesund.bund.de](https://gesund.bund.de/) · [gesundheitsinformation.de](https://www.gesundheitsinformation.de/) |

---

## 5. Alle 7 Zustände für Zweig 3: „Wir empfehlen, ärztlichen Rat einzuholen“ (`doctor` — `T-35`)

> **Verantwortung Analyst 3.** Laut `BA-03` (Abschn. 3): Block `B-07` („Wann Sie ärztlichen Rat einholen sollten“) steht **an erster Stelle** mit ruhigem Ton (`T-42`); `B-05` und `B-06` werden auf **je 1 kurzen Punkt** reduziert, damit die Hauptempfehlung nicht untergeht. Keine Facharztnamen, keine Telefonnummern auf der Ergebnisseite.

| ID | Zustand | Wann `doctor` ausgelöst wird | Hauptempfehlung `B-07` + 1 ruhiger Schritt (`B-05`) | Was man ärztlich besprechen kann (`B-08`) | Quelle (Fachzeitschrift / Leitlinie) |
|---|---|---|---|---|---|
| **Z-01** | Müdigkeit, Schwäche, wenig Energie | 3+ `Oft` im physischen Block oder `Oft` auf Q19 | Bitte lassen Sie anhaltende oder starke Müdigkeit ärztlich abklären. *1 Schritt:* Gönnen Sie sich heute Ruhe und trinken Sie ausreichend Wasser. | Kleines Blutbild, Ferritin, Vitamin B12, Folsäure, 25-OH-Vitamin D, TSH | [AWMF/DEGAM S3-Leitlinie Müdigkeit 053-002](https://register.awmf.org/de/leitlinien/detail/053-002) |
| **Z-02** | Schlechter Schlaf, Stress, Anspannung | 3+ `Oft` im emotionalen/physischen Block oder `Oft` auf Q9/Q19 | Wenn Schlafprobleme oder starke Anspannung häufig auftreten, sprechen Sie bitte mit einer Ärztin oder einem Arzt. *1 Schritt:* Reduzieren Sie heute Reize und gönnen Sie sich eine ruhige Pause. | 25-OH-Vitamin D, TSH, ggf. Blutbild (nach ärztlicher Einschätzung) | Irish LA et al., *Sleep Med Rev* 2015 ([PMID 25316558](https://pubmed.ncbi.nlm.nih.gov/25316558/)) · [gesund.bund.de](https://gesund.bund.de/) |
| **Z-03** | Gedrückte Stimmung, Ängstlichkeit | `Oft` auf **Q9** oder 3+ `Oft` im emotionalen Block | Wenn Ihr emotionaler Zustand Ihren Alltag spürbar beeinträchtigt, empfehlen wir ein Gespräch mit einer Ärztin oder einem Arzt. *1 Schritt:* Nehmen Sie Druck aus dem Tag und sprechen Sie mit einer vertrauten Person. | 25-OH-Vitamin D, Vitamin B12, Ferritin, TSH (zur Abklärung körperlicher Begleitfaktoren) | Singh B et al., *BJSM* 2023 ([PMID 36796860](https://pubmed.ncbi.nlm.nih.gov/36796860/)) · [gesund.bund.de](https://gesund.bund.de/) |
| **Z-04** | Wenig Bewegung und Müdigkeit | 3+ `Oft` im physischen Block oder `Oft` auf Q19 | Wenn Ihnen häufig die Kraft für alltägliche Aktivitäten fehlt, lassen Sie dies bitte ärztlich abklären. *1 Schritt:* Vermeiden Sie Überanstrengung und ruhen Sie sich aus. | Kleines Blutbild, Ferritin, 25-OH-Vitamin D | Bull FC et al., *BJSM* 2020 ([PMID 33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/)) · [AWMF/DEGAM 053-002](https://register.awmf.org/de/leitlinien/detail/053-002) |
| **Z-05** | Kopfschmerzen, Schwindel, ungewohnte Körperempfindungen | `Oft` auf **Q30**, oder `Selten`/`Oft` auf **Q26–28**, oder 3+ `Oft` im Block | Bei wiederkehrenden Kopfschmerzen, Schwindel oder ungewohnten Körperempfindungen (insbesondere Herzrasen, Atemnot oder Taubheitsgefühl) empfehlen wir eine ärztliche Abklärung. *1 Schritt:* Beenden Sie anstrengende Tätigkeiten und ruhen Sie sich aus. | Blutbild, Ferritin, Vitamin B12, Elektrolyte (nach ärztlicher Entscheidung) | Do TP et al., *Neurology* 2019 (SNNOOP10): [PMID 30587518](https://pubmed.ncbi.nlm.nih.gov/30587518/) |
| **Z-06** | Appetit und Ernährung | 3+ `Oft` im physischen oder Symptom-Block | Bei häufigen Bauchbeschwerden, Übelkeit oder anhaltenden Appetitveränderungen wenden Sie sich bitte an eine Ärztin oder einen Arzt. *1 Schritt:* Trinken Sie schluckweise Wasser oder milden ungesüßten Tee. | Blutbild, Ferritin, Vitamin B12, ggf. weitere Werte nach ärztlicher Einschätzung | [gesund.bund.de](https://gesund.bund.de/) · [gesundheitsinformation.de](https://www.gesundheitsinformation.de/) |
| **Z-07** | Allgemeines Unwohlsein | `Oft` auf **Q19** oder 3+ `Oft` im physischen Block | Wenn Ihr körperlicher Zustand Ihre gewohnte Aktivität einschränkt, lassen Sie Ihre Beschwerden bitte ärztlich abklären. *1 Schritt:* Planen Sie heute Erholung ein und notieren Sie Ihre wichtigsten Beobachtungen für das Arztgespräch. | Kleines Blutbild, Ferritin, 25-OH-Vitamin D, TSH | [AWMF/DEGAM 053-002](https://register.awmf.org/de/leitlinien/detail/053-002) · [gesundheitsinformation.de](https://www.gesundheitsinformation.de/) |

> **Hinweis zu Q26, Q27, Q28 (`BA-04` Abschn. 9):** Antworten `Selten` oder `Oft` auf Q26 (Herzrasen), Q27 (Atemnot) oder Q28 (Taubheitsgefühl) schalten **keinen** Zustand frei, sondern setzen das Level direkt auf `doctor` („Wir empfehlen, ärztlichen Rat einzuholen“).

---

## 6. Block „Gut zu wissen“ (`B-14`, für Stufe `doctor`, `BA-03` Abschn. 3)
1. **Regelmäßige kurze Notizen helfen im Arztgespräch:** Wer vor einem Termin 3–5 Tage lang kurz notiert, wann Müdigkeit oder Beschwerden auftreten, erleichtert der Ärztin oder dem Arzt die Einordnung ([AWMF/DEGAM S3-Leitlinie Müdigkeit](https://register.awmf.org/de/leitlinien/detail/053-002)).
2. **Schon leichte Bewegung im Alltag zählt:** Bereits regelmäßiges Gehen und das Unterbrechen langer Sitzphasen stehen in großen Studien in positivem Zusammenhang mit Wohlbefinden und Energie (Ekelund U et al., *BMJ* 2019, [PMID 31434697](https://pubmed.ncbi.nlm.nih.gov/31434697/)).

---

## 7. Offizielle Struktur `rules.json` (synchronisiert mit `BA-04` Abschn. 12)

```json
{
  "entry": {
    "question": "closer_now",
    "onAnswer": {
      "learn_lifestyle": "questionnaire",
      "change_habits": "questionnaire",
      "doctor_care": "screen_doctor_care_general"
    }
  },
  "answers": ["often", "rarely", "never"],
  "blocks": [
    { "id": "emotional", "stage": 1, "questions": [1, 2, 3, 4, 5, 6, 7, 8, 9], "keyQuestions": [9] },
    { "id": "physical", "stage": 1, "questions": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22], "keyQuestions": [19] },
    { "id": "symptoms", "stage": 2, "questions": [23, 24, 25, 26, 27, 28, 29, 30] }
  ],
  "openStage2If": { "minOftenInBlock": 1, "skipIfLevel": "doctor" },
  "levels": {
    "general": {
      "default": true,
      "interestTopics": { "maxPick": 2, "source": "healthyLifestyle", "firstShow": "oneTipPerState" }
    },
    "caution": { "anyState": true, "minOftenInBlock": 1 },
    "doctor": { "oftenOn": [9, 19, 30], "rarelyOrOftenOn": [26, 27, 28], "minOftenInBlock": 3 }
  },
  "levelOrder": ["general", "caution", "doctor"],
  "states": [
    { "id": "Z-01", "questions": [10, 11, 13, 14], "trigger": { "often": 1 } },
    { "id": "Z-02", "questions": [3, 4, 5, 6, 8, 12, 16, 29], "trigger": { "often": 1 } },
    { "id": "Z-03", "questions": [1, 2, 7, 9], "trigger": { "often": 1 } },
    { "id": "Z-04", "questions": [15, 18, 21], "trigger": { "often": 1 } },
    { "id": "Z-05", "questions": [22, 25, 30], "trigger": { "often": 1 } },
    { "id": "Z-06", "questions": [20, 23, 24], "trigger": { "often": 1 } },
    { "id": "Z-07", "questions": [17, 19], "trigger": { "often": 1 } }
  ],
  "maxStatesOnScreen": 3,
  "statesOrder": "mostOften",
  "interestingFacts": "perLevel"
}
```
