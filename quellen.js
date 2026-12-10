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
    task: 'Beschreibe, was du auf dem Bild siehst!',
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
    task: 'Betrachte das Museumsfoto. Nenne ein Kleidungsstück oder einen Gegenstand, den du erkennst. Beschreibe seine Form oder wo du ihn im Bild siehst.',
    solution: 'Beispiel: Ich sehe ein Fellstück am Körper. Es bedeckt einen großen Teil des Oberkörpers.'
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
    task:'Nenne zwei Pflanzenarten oder Pflanzengruppen, die das Wollhaarmammut in seiner Umgebung als Nahrung finden konnte.',
    solution:'Es fraß unter anderem Gräser und kleine Sträucher. Am Modell kann man das dichte Fell am Rumpf beschreiben.'
  },
  Rentier:{
    type:'Sachquelle · Zooschule des Erlebnis-Zoos Hannover',
    title:'Was dem Rentier im Schnee hilft',
    textUrl:'https://www.zoo-hannover.de/api/media/file/themenheft-tiere-in-der-kaelte-zooschule-2021.pdf#page=30',
    textLabel:'Themenheft zum Rentier und Karibu',
    context:'Karibus sind nordamerikanische Rentiere. Ihre breiten Hufe verteilen das Gewicht auf eine größere Fläche. Im Winter finden die Tiere unter anderem Flechten als Nahrung.',
    task:'Nenne die Nahrung, die Rentiere laut dem Sachtext im Winter finden können.',
    solution:'Im Winter können Flechten wichtige Nahrung sein.'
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
delete quellenDossiers['Das alltägliche Leben'];

const animalReading={
  Wollhaarmammut:{
    size:'Große Männchen wurden etwa 3 bis 3,4 Meter hoch, gemessen an der Schulter.',
    time:'In Mitteleuropa ist das Wollhaarmammut beispielsweise schon vor rund 100.000 Jahren belegt. Kleine Inselgruppen lebten noch bis vor rund 4.000 Jahren.',
    people:'Menschen jagten Mammuts und nutzten ihr Fleisch, aber auch Knochen und Elfenbein. In der Altsteinzeit schnitzten Menschen kleine Kunstwerke aus Mammutelfenbein.',
    explanation:'Unter dem langen Deckhaar lag eine dichte Schicht kürzerer Haare. Die kleinen Ohren gaben weniger Wärme ab als große. Damit war das Mammut gut an kalte offene Landschaften angepasst.',
    imagined:'Stell dir vor, du findest weit vom Lager einen großen Knochen. Nenne eine Frage, die du klären möchtest, bevor du ihn einem Mammut zuordnest.'
  },
  Rentier:{
    size:'Ein erwachsenes Rentier ist an der Schulter ungefähr 1 bis 1,4 Meter hoch. Je nach Unterart sind die Tiere unterschiedlich groß.',
    time:'Rentiere lebten schon während der letzten Eiszeit. Heute leben sie weiterhin in kalten Regionen der Nordhalbkugel.',
    people:'In der Altsteinzeit jagten Menschen Rentiere. Sie nutzten Fleisch als Nahrung, Häute für Kleidung sowie Knochen und Geweih unter anderem für Werkzeuge.',
    explanation:'Die Hufe können das Gewicht auf eine größere Fläche verteilen. So sinkt ein Rentier auf weichem Untergrund weniger tief ein. Es kann mit den Hufen Schnee beiseitescharren, um an Nahrung zu gelangen.',
    imagined:'Stell dir vor, du siehst ein Rentier im Winter mit seinem Huf im Schnee scharren. Beschreibe, was es damit erreichen könnte.'
  },
  Wollnashorn:{
    size:'Das Wollnashorn konnte an der Schulter ungefähr 2 Meter hoch werden.',
    time:'Vor 50.000 Jahren lebte es in weiten Teilen Eurasiens. Die letzten Tiere verschwanden vor etwa 14.500 Jahren.',
    people:'Menschen der Altsteinzeit kannten Wollnashörner. In der französischen Chauvet-Höhle sind Nashörner auf Wandbildern zu erkennen.',
    explanation:'Langes Fell schützte den Körper vor Kälte. Die beiden Hörner saßen auf der Schnauze. Auf den offenen Flächen wuchsen Gräser und Kräuter, die das Wollnashorn fressen konnte.'
  },
  Wisent:{
    size:'Heutige Wisente können rund 2 Meter Schulterhöhe erreichen.',
    time:'Während der letzten Eiszeit lebten der Steppenwisent und frühe Verwandte heutiger Wisente. Der Steppenwisent ist ausgestorben. Den europäischen Wisent gibt es noch.',
    people:'In altsteinzeitlichen Höhlen malten Menschen Bisons. Die Bilder zeigen, dass sie diese Tiere kannten. Welche Bisonart ein einzelnes Bild zeigt, ist nicht immer leicht zu erkennen.',
    explanation:'Der Vorderkörper wirkt durch kräftige Schultern und längeres Fell größer als der Hinterkörper. Die kurzen, gebogenen Hörner sind ein weiteres Merkmal. Im Spiel siehst du ein Modell des europäischen Wisents.'
  },
  Höhlenbär:{
    size:'Große Höhlenbären konnten aufgerichtet fast 3 Meter hoch sein.',
    time:'Höhlenbären und Menschen lebten in Europa seit mindestens rund 320.000 Jahren nebeneinander. Ursus spelaeus starb vor etwa 24.000 Jahren aus.',
    people:'Spuren an Knochen zeigen, dass Menschen manche Bären häuteten. Menschen und Bären nutzten Höhlen als Schutzräume, manchmal auch dieselben Höhlen zu unterschiedlichen Zeiten.',
    explanation:'Der Höhlenbär war groß und kräftig. Trotzdem fraß er vor allem Pflanzen. Vor der Winterruhe musste er genug fressen, um von seinen Reserven leben zu können.',
    imagined:'Stell dir vor, du findest Bärenknochen am Eingang einer Höhle. Notiere zwei mögliche Erklärungen dafür, wie sie dorthin gekommen sein könnten. Kennzeichne sie als Vermutungen.'
  },
  Höhlenlöwe:{
    size:'Große Höhlenlöwen konnten an der Schulter etwa 1,5 Meter hoch sein.',
    time:'Höhlenlöwen sind aus der letzten Eiszeit bekannt. In Eurasien verschwanden sie etwa vor 14.000 bis 14.500 Jahren.',
    people:'Menschen hielten Höhlenlöwen in Zeichnungen und kleinen Figuren fest. Bei Vogelherd in Süddeutschland wurde eine Löwenfigur aus Mammutelfenbein gefunden.',
    explanation:'Der Höhlenlöwe war ein Raubtier, das auch im Freien jagte. Knochen bleiben in Höhlen oft besser erhalten. Der Fundort eines Knochens verrät deshalb nicht automatisch, wo das Tier gewöhnlich jagte.'
  },
  Riesenhirsch:{
    size:'Große Männchen erreichten an der Schulter ungefähr 2 Meter. Ihr Geweih konnte von Spitze zu Spitze mehr als 3 Meter messen.',
    time:'Der Riesenhirsch lebte in der Eiszeit. Einzelne Bestände in Westsibirien überlebten bis vor rund 7.700 Jahren.',
    people:'Menschen der Altsteinzeit jagten auch große Hirsche. Geweihfunde zeigen, wie ausladend der Kopfschmuck war. Ein loses Geweih allein beweist jedoch keine Jagd: Hirsche werfen ihr Geweih auch von selbst ab.',
    explanation:'Ein männlicher Riesenhirsch trug breite, flache Geweihschaufeln. Das unterscheidet dieses Modell vom Rentier, bei dem du ein stärker verzweigtes Geweih siehst.',
    imagined:'Stell dir vor, du findest ein Geweihstück. Beschreibe, welche Hinweise für einen Riesenhirsch sprechen. Erkläre dann, was der Fund über die Menschen in der Gegend offenlässt.'
  }
};

function animalReadingPanel(site){
  const read=animalReading[site.n];
  if(!read)return '';
  return `<section class="study-material">
    <h3>Das Tier im Steckbrief</h3>
    <dl><dt><strong>Größe</strong></dt><dd>${esc(read.size)}</dd>
    <dt><strong>Wann lebte es?</strong></dt><dd>${esc(read.time)}</dd>
    <dt><strong>Was verbindet es mit den Menschen?</strong></dt><dd>${esc(read.people)}</dd></dl>
    <p>${esc(read.explanation)}</p>
  </section>`;
}
quellenDossiers['Circus Maximus']={
  type:'Sachtext nach der Stadt Rom und Digital Augustan Rome',
  title:'Start, Gerade und Kurve',
  textUrl:'https://www.turismoroma.it/de/node/1047',
  textLabel:'Stadt Rom · Circus Maximus',
  context:'Der Circus Maximus lag im Tal zwischen Palatin und Aventin. In der späten Republik ließ Cäsar ihn ausbauen. Startboxen, Zuschauerplätze und die lange Rennbahn hatten jeweils eine eigene Aufgabe. Am Ende der Mittelwand standen Wendemarken.',
  task:'Ordne Startbox, Wendemarke und Zuschauerplatz drei Aufgaben zu.',
  solution:'An den Startboxen begann das Rennen. An den Wendemarken bogen die Wagen ab. Auf den Plätzen verfolgte das Publikum das Rennen.'
};

function quellenAtelier(site) {
  const dossier = quellenDossiers[site.n];
  if (!dossier) return '';
  const image = dossier.image;
  const figure = image ? `<figure>
    <a href="assets/${image.file}" target="_blank" rel="noopener"><img src="assets/${image.file}" alt="${esc(image.alt)}" loading="lazy"></a>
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
    ${dossier.textUrl ? `<details><summary>Quelle zum Weiterlesen</summary><p><a href="${dossier.textUrl}" target="_blank" rel="noopener">${dossier.textLabel || 'Text im Originalkontext öffnen'}</a></p></details>` : ''}
    ${site.kind==='art'?'':`<label for="quellen-antwort"><strong>Quellenauftrag zur Vertiefung</strong><br>${esc(dossier.task)}</label>
    ${dossier.help ? `<p><strong>Worthilfe</strong> ${esc(dossier.help)}</p>` : ''}
    <textarea id="quellen-antwort" maxlength="3000" rows="3" placeholder="Deine Antwort in Stichpunkten oder ganzen Sätzen"></textarea>
    <details><summary>Lösungshinweis aufklappen</summary><p>${esc(dossier.solution)}</p></details>`}
  </section>`;
}

quellenDossiers.Therme={
  type:'Badekultur · Römerthermen Zülpich',
  title:'Eine römische Heizung im Boden',
  textUrl:'https://www.viabelgica.nl/de/plek/romerthermen-zulpich-museum-der-badekultur/',
  textLabel:'Römerthermen Zülpich auf Deutsch',
  context:'In Zülpich sind Teile einer römischen Fußboden- und Wandheizung erhalten.',
  task:'Erkläre die Aufgabe des Hohlraums unter dem Fußboden.',
  solution:'Durch den Hohlraum konnte warme Luft strömen.'
};
quellenDossiers.Kolosseum={
  type:'Amphitheater · Arena und Untergeschoss',
  title:'Ein Blick unter die Arena',
  textUrl:'https://www.il-colosseo.it/de/arena-sotterranei.php?id=19',
  textLabel:'Untergeschoss des Kolosseums auf Deutsch',
  context:'Unter der Oberfläche lagen Gänge und Aufzüge. Die Zuschauer sahen das Geschehen von den Rängen.',
  task:'Erkläre, wozu ein Aufzug unter der Arena diente.',
  solution:'Ein Aufzug konnte Ausrüstung, Kulissen oder Tiere aus dem Untergeschoss in die Arena bringen.'
};
