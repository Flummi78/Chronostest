'use strict';

const verfassung = 'https://de.wikisource.org/wiki/Weimarer_Verfassung';
const lascauxQuelle = {
  file: 'lascaux.jpg',
  title: 'Tierdarstellungen aus Lascaux',
  alt: 'Höhlenmalerei mit großen Rindern und kleineren Tieren auf hellem Fels',
  credit: 'Prof saxx, 2006',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  url: 'https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg'
};
const geldschein = {
  file: 'note.jpg',
  title: 'Reichsbanknote über eine Milliarde Mark, 5. September 1923',
  alt: 'Scan eines Geldscheins von 1923 mit Wertangabe Eine Milliarde Mark',
  credit: 'Reichsbank, digitalisiert von ThoBel-0043, für das Spiel verkleinert',
  license: 'Gemeinfrei',
  url: 'https://commons.wikimedia.org/wiki/File:Reichsbanknote_Eine_Milliarde_Mark_1923.jpg'
};
const quellenDossiers = {
  Rathaus: {
    type: 'Schriftquelle · Reichsgesetzblatt, 1919',
    title: 'Weimarer Reichsverfassung, Artikel 1',
    quote: 'Das Deutsche Reich ist eine Republik. Die Staatsgewalt geht vom Volke aus.',
    textUrl: verfassung + '#Artikel_1',
    context: 'Der Verfassungstext legt fest, woher die politische Macht kommen soll. Ob demokratische Regeln im Alltag eingehalten wurden, lässt sich an weiteren Quellen untersuchen.',
    task: 'Unterstreiche im Heft den Satz zur Staatsgewalt. Erkläre mit ihm den Unterschied zwischen Kaiserreich und Republik.',
    help: 'Staatsgewalt meint die Befugnis, verbindliche Entscheidungen für den Staat zu treffen.',
    solution: 'Die Verfassung nennt das Volk als Ursprung der Staatsgewalt. Das Amt des Kaisers war erblich.'
  },
  Litfaßsäule: {
    type: 'Schriftquelle · Reichsgesetzblatt, 1919',
    title: 'Weimarer Reichsverfassung, Artikel 22',
    quote: 'Männern und Frauen',
    textUrl: verfassung + '#Artikel_22',
    context: 'Der Satzteil stammt aus der Regelung für die Wahl des Reichstags. Die Verfassung nennt ausdrücklich Männer und Frauen.',
    task: 'Wen nennt die Quelle als Wahlberechtigte? Erkläre, weshalb die Erwähnung der Frauen für die Demokratie wichtig war.',
    solution: 'Die Verfassung schloss Frauen ausdrücklich ein. Damit konnten sie an der Wahl des Reichstags teilnehmen.'
  },
  Zeitungskiosk: {
    type: 'Schriftquelle · Friedensvertrag von Versailles, 28. Juni 1919',
    title: 'Begrenzung des Heeres, Artikel 160',
    quote: 'nicht mehr als einhunderttausend Mann, einschließlich der Offiziere und der Depots',
    textUrl: 'https://www.deutscher-reichsanzeiger.de/friedensvertrag-von-versailles-vom-28-juni-1919/',
    context: 'Der Ausschnitt legt die Höchststärke des deutschen Heeres fest. Die zuerst genannte Frist im Artikel ist der 31. März 1920.',
    task: 'Schreibe die Obergrenze als Zahl. Erkläre, wie diese Vertragsbedingung Deutschlands militärische Möglichkeiten einschränkte.',
    solution: 'Das Heer sollte höchstens 100.000 Mann umfassen. So wurde die Zahl der Soldaten und Offiziere begrenzt.'
  },
  Versammlungshaus: {
    type: 'Schriftquelle · Reichsgesetzblatt, 1919',
    title: 'Notstandsgewalt, Artikel 48',
    quote: 'die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet',
    textUrl: verfassung + '#Artikel_48',
    context: 'In einer schweren Notlage konnte der Reichspräsident besondere Maßnahmen treffen. Er musste den Reichstag informieren. Der Reichstag konnte ihre Aufhebung verlangen.',
    task: 'Markiere die Bedingung für das Eingreifen. Erkläre mit dem Kontext, welche Rolle dem Reichstag zukam.',
    solution: 'Vorausgesetzt wurde eine erhebliche Störung oder Gefährdung der öffentlichen Sicherheit und Ordnung. Der Reichstag konnte verlangen, dass die Maßnahmen aufgehoben wurden.'
  },
  Bäckerei: {
    type: 'Bildquelle · Historisches Zahlungsmittel',
    title: 'Eine Milliarde Mark auf einem Geldschein',
    image: geldschein,
    context: 'Der aufgedruckte Wert zeigt, welche hohen Nennbeträge die Reichsbank 1923 ausgab. Für Aussagen über Kaufkraft braucht man zusätzlich Preise und Löhne.',
    task: 'Lies Datum und Nennwert vom Geldschein ab. Welche weitere Quelle würdest du brauchen, um herauszufinden, wie viel Brot man dafür kaufen konnte?',
    solution: 'Der Schein ist auf den 5. September 1923 datiert und lautet auf eine Milliarde Mark. Ein Preiszettel oder eine Rechnung vom selben Ort und Zeitraum könnte den Brotpreis zeigen.'
  },
  'Forum Romanum': {
    type: 'Archäologischer Befund · Heutiges Foto',
    title: 'Was vom Forum Romanum erhalten ist',
    image: {
      file: 'forum.jpg',
      title: 'Blick vom Kapitol auf das Forum Romanum, 2013',
      alt: 'Panorama des Forum Romanum mit freistehenden Säulen, Mauern und Ruinen',
      credit: 'Cassius Ahenobarbus, für das Spiel verkleinert',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      url: 'https://commons.wikimedia.org/wiki/File:Forum-romanum-panorama.jpg'
    },
    context: 'Das Foto zeigt erhaltene und freigelegte Reste. Für eine Rekonstruktion des Platzes in der Kaiserzeit sind weitere Befunde und Schriftquellen nötig.',
    task: 'Beschreibe zwei erhaltene Bauteile. Nenne eine Frage zum römischen Alltag, die du mit diesem Foto allein nicht beantworten kannst.',
    solution: 'Sichtbar sind zum Beispiel Säulen und Mauerreste. Das Foto zeigt nicht, welche Waren an einem bestimmten Tag verkauft wurden.'
  },
  Palatin: {
    type: 'Schriftquelle · Titus Livius, Ab urbe condita, Buch 1, Abschnitt 7',
    title: 'Livius erzählt die Gründungssage',
    quote: '[Remus sei] über die neuen Mauern gesprungen.',
    textLabel: 'Lateinischer Originaltext zum Nachweis',
    textUrl: 'https://www.thelatinlibrary.com/livy/liv.1.shtml',
    context: 'Der Ausschnitt ist hier auf Deutsch wiedergegeben. Livius gibt eine Erzählung wieder, die lange vor seiner Lebenszeit spielt.',
    task: 'Gib die Handlung in einem Satz wieder. Welche Art von Befund könnte frühe Besiedlung des Palatins belegen?',
    solution: 'Remus soll über die neuen Mauern gesprungen sein. Datierbare Hüttenreste, Pfostenlöcher oder Keramik können frühe Besiedlung belegen.'
  },
  'Das alltägliche Leben': {
    type: 'Bildquelle · Höhlenkunst, fotografisch dokumentiert',
    title: 'Höhlenmalerei untersuchen',
    image: lascauxQuelle,
    textUrl: 'https://archeologie.culture.gouv.fr/lascaux/de/der-aufbau-der-panneaus',
    textLabel: 'Fachkommentar des französischen Kulturministeriums',
    context: 'An einigen Stellen überdecken Figuren andere Figuren. Solche Überlagerungen helfen, die Reihenfolge der Malereien zu untersuchen.',
    task: 'Beschreibe zwei sichtbare Merkmale der Malerei. Formuliere eine Frage nach ihrer Bedeutung, die das Bild offenlässt.',
    solution: 'Beobachtbar sind zum Beispiel unterschiedliche Tiergrößen, Umrisse und Farben. Welche Bedeutung die Tiere für die Menschen hatten, bleibt offen.'
  },
  'Ötzi – der Mann aus dem Eis': {
    type: 'Heutiges Foto · Museumsrekonstruktion',
    title: 'Ötzis Ausrüstung erschließen',
    image: {
      file: 'oetzi.jpg',
      title: 'Museumsrekonstruktion von Ötzis Aussehen und Ausrüstung',
      alt: 'Rekonstruierte Kleidung und Ausrüstung eines Menschen der Kupferzeit',
      credit: 'Melotzi5713, 2022',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      url: 'https://commons.wikimedia.org/wiki/File:Otzi_museo.jpg'
    },
    textUrl: 'https://www.iceman.it/de/ausruestung/',
    textLabel: 'Fundinformationen des Südtiroler Archäologiemuseums',
    context: 'Das Museum unterscheidet erhaltene Fundstücke und die aus ihnen abgeleitete Rekonstruktion. Werkzeuge und Materialreste helfen, technische Fähigkeiten zu erschließen.',
    task: 'Wähle ein Ausrüstungsstück. Erkläre, was ein erhaltener Originalfund über die Herstellung verraten kann und warum das Foto allein dafür nicht ausreicht.',
    solution: 'Am Original können Fachleute Material, Herstellungs- und Gebrauchsspuren untersuchen. Die Rekonstruktion zeigt eine Deutung dieser Befunde.'
  }
};

quellenDossiers.Bahnhof = {
  type: 'Schriftquelle · Waffenstillstandsabkommen, 11. November 1918',
  title: 'Wann sollten die Kämpfe enden?',
  quote: 'Die Feindseligkeiten zu Land und in der Luft enden sechs Stunden nach der Unterzeichnung des Waffenstillstands.',
  textUrl: 'https://archiv.diplo.de/arc-de/das-politische-archiv/das-besondere-dokument/2148332-2148332',
  textLabel: 'Politisches Archiv des Auswärtigen Amts zum Waffenstillstand',
  context: 'Der Ausschnitt ist hier in eigener deutscher Übersetzung wiedergegeben. Der Friedensvertrag folgte 1919.',
  task: 'Gib wieder, wann und wo die Kämpfe laut Quelle enden sollten. Erkläre den Unterschied zum Friedensvertrag.',
  solution: 'Die Kampfhandlungen zu Land und in der Luft sollten sechs Stunden nach der Unterzeichnung aufhören. Der Versailler Vertrag regelte später die Friedensbedingungen.'
};
quellenDossiers['Die Jagd'] = {
  type: 'Archäologische Funde · Dokumentation mit zeichnerischen Ergänzungen',
  title: 'Holzwaffen aus Schöningen in Niedersachsen',
  image: {
    file: 'schoeningen.jpg',
    title: 'Speere und Doppelspitzen aus dem Fundplatz Schöningen',
    alt: 'Übersicht länglicher Funde mit erkennbaren Spitzen, Bruchstellen und Ergänzungen',
    credit: 'Matthias Vogel, aus Leder u. a., PNAS 121, 2024, Abb. 1, für das Spiel verkleinert',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Sch%C3%B6ningen_wooden_artifacts_Lower_Palaeolithic.jpg'
  },
  textUrl: 'https://fmw.iza.uni-goettingen.de/de/631309.html',
  textLabel: 'Universität Göttingen zu den Schöninger Speeren',
  context: 'Einige Holzstücke sind nur in Teilen erhalten. Die Forschenden haben fehlende Spitzen und Längen in der Abbildung zeichnerisch ergänzt.',
  task: 'Beschreibe die Form eines Speers. Erkläre, weshalb ein eingezeichnetes Ende eine andere Aussagekraft hat als ein erhaltenes Holzstück.',
  solution: 'Ein Speer ist lang und läuft spitz zu. Das Holzstück ist ein Originalfund. Die eingezeichnete Spitze zeigt, wie ein fehlender Teil ausgesehen haben könnte.'
};

Object.assign(quellenDossiers,{
  Wollhaarmammut:{
    type:'Sachquelle · Museum für Naturkunde Chemnitz',
    title:'Ein Pflanzenfresser der offenen Steppe',
    textUrl:'https://museum.naturkundemuseum-chemnitz.de/de/Mammut.html',
    textLabel:'Wollhaarmammut beim Museum für Naturkunde Chemnitz',
    context:'Wollhaarmammuts lebten vor allem in offenen Landschaften. Dort fanden sie Gräser und niedrige Sträucher als Nahrung. Das dichte Fell half gegen die Kälte.',
    task:'Nenne zwei Dinge, die das Wollhaarmammut in seiner Umgebung finden konnte. Suche am Modell ein Merkmal, das es vor Kälte schützte.',
    solution:'Es fraß unter anderem Gräser und kleine Sträucher. Am Modell kann man das dichte Fell am Rumpf beschreiben.'
  },
  Rentier:{
    type:'Sachquelle · Zooschule des Erlebnis-Zoos Hannover',
    title:'Was dem Rentier im Schnee hilft',
    textUrl:'https://www.zoo-hannover.de/api/media/file/themenheft-tiere-in-der-kaelte-zooschule-2021.pdf#page=30',
    textLabel:'Themenheft zum Rentier und Karibu',
    context:'Karibus sind nordamerikanische Rentiere. Ihre breiten Hufe verteilen das Gewicht auf eine größere Fläche. Im Winter finden die Tiere unter anderem Flechten als Nahrung.',
    task:'Erkläre die Wirkung breiter Hufe. Was passiert, wenn dasselbe Gewicht auf einer kleineren Fläche lastet?',
    solution:'Breite Hufe verteilen das Gewicht. Auf einer kleineren Fläche drückt es stärker, weshalb die Hufe tiefer in lockeren Schnee einsinken können.'
  },
  Wollnashorn:{
    type:'Sachquelle · Naturhistorisches Museum Mainz',
    title:'Das Wollnashorn in der Kaltzeit',
    textUrl:'https://www.mainz.de/microsite/naturhistorisches-museum/entdecken/ausstellung/pleistozaen',
    textLabel:'Wollnashorn in der Eiszeitausstellung in Mainz',
    context:'Auch in den kalten Phasen der Eiszeit gab es auf offenen Flächen genug Pflanzen für große Pflanzenfresser. Zu diesen Tieren gehörte das Wollnashorn. Sein dichtes Fell schützte es vor Kälte.',
    task:'Erkläre, wovon das Wollnashorn lebte. Vergleiche seine Körperform mit der des Wollhaarmammuts im Spiel.',
    solution:'Das Wollnashorn fraß Pflanzen. Beide Tiere hatten dichtes Fell. Das Nashorn hatte Hörner an der Schnauze, das Mammut einen Rüssel und Stoßzähne.'
  }
});

Object.assign(quellenDossiers,{
  Wisent:{
    type:'Sachtext nach dem WWF-Artenlexikon',
    title:'Ein Bison, den es heute noch gibt',
    textUrl:'https://www.wwf.de/themen-projekte/artenlexikon/wisent-europaeisches-bison',
    textLabel:'Wisent im WWF-Artenlexikon',
    context:'Die vordere Körperhälfte wirkt durch die kräftigen Schultern und das lange Fell besonders mächtig. Arten derselben Tiergruppe können sich ähneln. Der europäische Wisent und der ausgestorbene Steppenwisent sind unterschiedliche Arten.',
    task:'Nenne ein sichtbares Merkmal. Warum reicht ein einzelnes Merkmal oft nicht aus, um ein Tier sicher zu bestimmen?',
    solution:'Das lange Fell am Vorderkörper ist sichtbar. Ähnliche Arten können dasselbe Merkmal haben. Darum vergleichen Fachleute mehrere Merkmale.'
  },
  Höhlenbär:{
    type:'Sachtext nach dem Schleswig-Holsteinischen Eiszeitmuseum',
    title:'Ein großer Bär, der vor allem Pflanzen fraß',
    textUrl:'https://eiszeitmuseum.de/aktuelles/2021/ein-hoehlenbaer-ist-im-museum-eingezogen/',
    textLabel:'Höhlenbär im Eiszeitmuseum Lütjenburg',
    context:'Höhlenbären fraßen vor allem Pflanzen, darunter Gräser und Beeren. Sie zogen sich während der kalten Jahreszeit zur Winterruhe in Höhlen zurück.',
    task:'Erkläre, weshalb ein Bär vor der Winterruhe genug fressen muss.',
    solution:'Während der Winterruhe frisst der Bär kaum oder gar nicht. Zuvor baut er Reserven auf, von denen er im Winter zehren kann.'
  },
  Höhlenlöwe:{
    type:'Sachtext nach dem Landesamt für Denkmalpflege und Archäologie Sachsen-Anhalt',
    title:'Löwen ohne auffällige Mähne',
    textUrl:'https://www.lda-lsa.de/archaeologie/fund-des-monats/2010/maerz-2010',
    textLabel:'Höhlenlöwen aus Neumark-Nord',
    context:'Altsteinzeitliche Bildwerke zeigen Höhlenlöwen ohne ausgeprägte Mähne. In Höhlen können Knochen besser erhalten bleiben als im Freien.',
    task:'Nenne zwei verschiedene Arten von Funden, die uns etwas über den Höhlenlöwen verraten.',
    solution:'Knochen und Zähne geben Hinweise auf Körperbau und Gebiss. Alte Tierbilder zeigen, welche Merkmale Menschen damals darstellten.'
  },
  Riesenhirsch:{
    type:'Sachtext nach dem Museum für Naturkunde Magdeburg',
    title:'Ein Geweihfund aus dem Boden',
    textUrl:'https://www.naturkundemuseum-magdeburg.de/dauerausstellung/riesenhirsch/',
    textLabel:'Riesenhirsch im Museum für Naturkunde Magdeburg',
    context:'In Magdeburg wurden Bruchstücke von Riesenhirschgeweihen gefunden. Das Museum zeigt auch das Skelett eines Männchens. Es stammt aus einem Moor in Irland.',
    task:'Erkläre, welche Fragen du mit einem vollständigen Skelett besser beantworten kannst als mit einem einzelnen Geweihstück.',
    solution:'Das vollständige Skelett zeigt unter anderem die Körpergröße und die Länge der Beine. Ein einzelnes Geweihstück zeigt nur einen Teil des Tieres.'
  }
});

quellenDossiers.Geldkiste = quellenDossiers.Bäckerei;
quellenDossiers['Tierbilder an der Felswand'] = quellenDossiers['Das alltägliche Leben'];

function quellenAtelier(site) {
  const dossier = quellenDossiers[site.n];
  if (!dossier) return '';
  const image = dossier.image;
  const figure = image ? `<figure>
    <a href="./${image.file}" target="_blank" rel="noopener"><img src="./${image.file}" alt="${esc(image.alt)}" loading="lazy"></a>
    <figcaption>${esc(image.title)}. ${esc(image.credit)}.
    <a href="${image.url}?uselang=de" target="_blank" rel="noopener">Dateinachweis</a>
    · ${image.licenseUrl ? `<a href="${image.licenseUrl}deed.de" target="_blank" rel="noopener">${image.license}</a>` : image.license}</figcaption>
  </figure>` : '';
  return `<section class="workshop quellen">
    <p class="workshop-label">${esc(dossier.type)}</p>
    <h3>${esc(dossier.title)}</h3>
    ${figure}
    ${dossier.quote ? `<blockquote>${esc(dossier.quote)}</blockquote>` : ''}
    <p>${esc(dossier.context)}</p>
    ${dossier.textUrl ? `<p><a href="${dossier.textUrl}" target="_blank" rel="noopener">${dossier.textLabel || 'Text im Originalkontext öffnen'}</a></p>` : ''}
    <label for="quellen-antwort"><strong>Quellenauftrag zur Vertiefung</strong><br>${esc(dossier.task)}</label>
    ${dossier.help ? `<p><strong>Worthilfe</strong> ${esc(dossier.help)}</p>` : ''}
    <textarea id="quellen-antwort" maxlength="3000" rows="3" placeholder="Deine Antwort in Stichpunkten oder ganzen Sätzen"></textarea>
    <details><summary>Lösungshinweis aufklappen</summary><p>${esc(dossier.solution)}</p></details>
  </section>`;
}
