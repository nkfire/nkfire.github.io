export const projects = [
  {
    slug: "rescue-reports",
    title: "Rescue Reports",
    category: ["TYPO3-Extension", "TYPO3 extension"],
    description: [
      "Einsätze auf der Feuerwehrwebsite veröffentlichen, nach Einsatzart filtern und beteiligte Fahrzeuge anzeigen.",
      "Publish incidents on a fire department website, filter by incident type and see which vehicles responded.",
    ],
    intro: [
      "Ein Einsatzbericht kann an mehreren Stellen der Website erscheinen. Die Einsatzliste zeigt die wichtigsten Daten, die Detailansicht ergänzt den Bericht und die beteiligten Fahrzeuge. Für die Startseite stehen kompakte Karten und ein Seitenleisten-Widget zur Verfügung.",
      "One report can appear in several places. The incident list shows key facts, while the detail page adds the narrative and responding vehicles. Cards and a sidebar widget bring recent calls to the home page.",
    ],
    heading: ["Einrichtung in TYPO3", "Setting up TYPO3"],
    body: [
      "Nach der Installation kannst du unter Wartung → Upgrade Wizards einen Speicherordner, Organisationen und Fahrzeugtypen anlegen lassen. Binde das Site Set rescue_reports/rescue-reports ein und richte das Listen-Plugin mit dem Speicherordner ein. Für Auswertungen und Abonnements gibt es ein Statistik-Plugin und einen RSS-Feed.",
      "After installation, use Maintenance → Upgrade Wizards to create a records folder, organisations and vehicle types. Include the rescue_reports/rescue-reports site set and point the list plugin at the records folder. A statistics plugin and RSS feed provide additional ways to use the reports.",
    ],
    source: "https://github.com/nkfire/rescue_reports",
  },
  {
    slug: "adaptive-heating-control",
    title: "Adaptive Heating Control",
    category: ["Home Assistant", "Home Assistant"],
    description: [
      "Ausprobieren, wie sich Außentemperatur und Raumtemperatur auf Wärmebedarf und Vorlaufsollwert auswirken.",
      "Explore how outdoor and room temperatures affect heat demand and the target flow temperature.",
    ],
    intro: [
      "Im Bad soll es morgens warm sein, im Wohnzimmer erst nach der Arbeit. Die Integration verbindet Raumtemperaturen und Ventilstellungen mit Zeitprofilen. Schichtkalender und Anwesenheit helfen dabei, die nächste Rückkehr einzuplanen.",
      "The bathroom needs to be warm in the morning, the living room after work. This integration combines room temperatures and valve positions with schedules. Shift calendars and presence help anticipate when someone will be home.",
    ],
    heading: ["Vom Raum zur Heizung", "From room to heating system"],
    body: [
      "Jeder Raum hat einen eigenen Sollwert und eine Priorität. Die Raumübersicht zeigt, wo Wärme fehlt und wie weit die Ventile geöffnet sind. Du kannst zunächst mit virtuellen Sollwerten arbeiten. Die Übertragung an Thermostate wird pro Raum separat aktiviert.",
      "Each room has a target temperature and priority. The overview shows which rooms need heat and how far the valves are open. You can start with virtual targets and enable thermostat updates separately for each room.",
    ],
    source: null,
  },
] as const;
