const weimarClassMode=new URLSearchParams(window.location?.search).get('welt')==='weimar';
let classroomStartPending=weimarClassMode;

function portalIsOpen(site){
  return site.n==='Weimarer Republik'||(!weimarClassMode&&
    ['Altes Ägypten','Römisches Reich','Die Steinzeit','Mittelalter'].includes(site.n));
}

const C=document.querySelector('#c'),g=C.getContext('2d'),O=document.querySelector('#overlay');let P=document.querySelector('#panel');let playerName="",quality=storedGraphicsQuality(),gait=0;let jx=0,jy=0,jid=null,heading=0;let W,H,F,px=0,pz=0,yaw=0,walk=0,keys={},faces=[],markers=[],done=new Set(),last=0;let sites=weimarSites;
const romanSites=[{"n": "Palatin", "x": -45, "z": 42, "year": "753 v. Chr. – Überlieferung", "color": "#c4a47b", "text": "Die Sage erzählt, dass Romulus und Remus von einer Wölfin gesäugt wurden. Romulus soll Rom 753 v. Chr. gegründet haben. Archäologen fanden auf dem Palatin Spuren früher Hütten und Siedlungen aus der frühen Eisenzeit. Diese belegen menschliche Besiedlung, nicht die Geschichte der Zwillinge. Rom entstand wahrscheinlich allmählich aus mehreren Siedlungen.", "material": "Sage: Wölfin und Zwillinge. Sachquelle: Pfostenlöcher und Keramik.", "q": "Was belegen Hüttenreste?", "a": ["Die Existenz früher Siedlungen", "Die Wölfin", "Das genaue Gründungsdatum"], "correct": 0, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Gib die Sage in eigenen Worten wieder.", "Erkläre den Unterschied zwischen Sage und archäologischem Befund.", "Beurteile, warum eine Gründungssage für die Römer wichtig sein konnte."]], "icon": "🐺"}, {"n": "Forum Romanum", "x": -14, "z": 15, "year": "509 v. Chr. – 117 n. Chr.", "color": "#d9c6a1", "text": "Rom war zunächst eine Stadt in Italien. In der Republik eroberte es große Teile Italiens und nach den Punischen Kriegen Gebiete rund um das Mittelmeer. Augustus begründete 27 v. Chr. die Kaiserzeit. Unter Trajan erreichte das Reich 117 n. Chr. seine größte Ausdehnung. Es umfasste Gebiete in Europa, Nordafrika und Westasien.", "material": "Zeitleiste: 509 v. Chr. traditioneller Beginn der Republik; 146 v. Chr. Zerstörung Karthagos; 27 v. Chr. Augustus; 117 n. Chr. größte Ausdehnung.", "q": "Unter welchem Kaiser erreichte das Reich seine größte Ausdehnung?", "a": ["Augustus", "Trajan", "Romulus"], "correct": 1, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Ordne die vier Daten zeitlich.", "Beschreibe die Ausdehnung des Reiches in drei Phasen.", "Erkläre, warum Straßen und Schiffe für ein großes Reich wichtig waren."]], "icon": "🗺️"}, {"n": "Legionslager", "x": 48, "z": 42, "year": "Kaiserzeit", "color": "#b9a17c", "text": "Eine Legion umfasste in der frühen Kaiserzeit ungefähr 5.000 Soldaten, wobei die tatsächliche Stärke schwankte. Legionen bestanden aus kleineren Einheiten, darunter Kohorten und Zenturien. Hilfstruppen ergänzten die Legionen, etwa durch Reiterei. Soldaten bauten auch Straßen, Lager und Befestigungen.", "material": "Organisation: Legion → Kohorten → Zenturien. Zenturionen führten Zenturien.", "q": "Welche Aufgabe hatten Soldaten außer dem Kämpfen?", "a": ["Straßen bauen", "Kaiser wählen", "Nur Handel treiben"], "correct": 0, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Beschreibe die Organisation einer Legion.", "Nenne drei Aufgaben der Armee.", "Erkläre, warum Organisation für das Reich wichtig war."]], "icon": "🏕️"}, {"n": "Übungsplatz", "x": 52, "z": 12, "year": "Frühe Kaiserzeit", "color": "#b98d65", "text": "Legionäre trainierten regelmäßig, marschierten und hielten ihre Ausrüstung instand. Typische Ausrüstung waren Helm, Schild, Schwert und Wurfspeer. Rüstungen unterschieden sich nach Zeit und Einheit: Kettenpanzer und Schienenpanzer waren verbreitet. Der Dienst dauerte in der Kaiserzeit häufig rund 25 Jahre.", "material": "Ausrüstung: Helm – Schutz des Kopfes; Schild – Schutz des Körpers; Sandalen – Marschieren.", "q": "Welche Aussage stimmt?", "a": ["Alle trugen immer dieselbe Rüstung", "Ausrüstung änderte sich mit der Zeit", "Soldaten trainierten nie"], "correct": 1, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Beschreibe drei Ausrüstungsstücke und ihre Funktion.", "Erkläre, warum regelmäßiges Training wichtig war.", "Vergleiche den Alltag eines Legionärs mit deinem Alltag."]], "icon": "🛡️"}, {"n": "Stadtviertel", "x": -48, "z": -8, "year": "Römische Kaiserzeit", "color": "#d2ad85", "text": "Viele Menschen wohnten in mehrstöckigen Mietshäusern (insulae). Wohlhabende Familien konnten ein Stadthaus (domus) besitzen. Thermen waren Badeanlagen und Treffpunkte. Auf Märkten wurden Lebensmittel und Waren verkauft. Versklavte Menschen mussten in vielen Bereichen arbeiten und hatten keine persönliche Freiheit.", "material": "Vergleich: insula – Mietshaus; domus – Stadthaus; thermae – öffentliche Badeanlage.", "q": "Was war eine insula?", "a": ["Ein Mietshaus", "Ein Legionslager", "Ein Bauernhof"], "correct": 0, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Vergleiche insula und domus.", "Erkläre die Bedeutung der Thermen.", "Beschreibe Unterschiede zwischen freien und versklavten Menschen."]], "icon": "🏛️"}, {"n": "Villa rustica", "x": -40, "z": -42, "year": "Römische Kaiserzeit", "color": "#c5a06f", "text": "Auf dem Land erzeugten Bauern Getreide, Gemüse, Wein und andere Lebensmittel. Eine villa rustica war ein landwirtschaftlicher Gutshof mit Wohn- und Wirtschaftsgebäuden. Je nach Region arbeiteten dort freie Pächter, Lohnarbeiter und versklavte Menschen. Überschüsse konnten in Städten verkauft werden.", "material": "Wirtschaftskette: Feld → Ernte → Lager → Markt.", "q": "Wozu diente eine villa rustica?", "a": ["Als Gutshof", "Als Theater", "Als Stadtmauer"], "correct": 0, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Beschreibe den Weg des Getreides zum Markt.", "Vergleiche Stadt- und Landleben.", "Erkläre, warum Städte vom Land abhängig waren."]], "icon": "🌾"}, {"n": "Limes", "x": 48, "z": -35, "year": "1.–3. Jahrhundert n. Chr.", "color": "#a58b68", "text": "Der obergermanisch-raetische Limes bestand aus Wachtürmen, Kastellen und je nach Abschnitt Palisaden, Gräben oder Mauern. Er kontrollierte die Grenze und den Verkehr. Römer und verschiedene germanische Gruppen handelten miteinander, dienten in römischen Truppen oder gerieten in Konflikte. 9 n. Chr. wurden drei römische Legionen unter Varus besiegt; Kalkriese gilt als wichtiger Fundort im Zusammenhang mit der Schlacht.", "material": "Grenze: Kontrolle, Handel, Begegnung und Konflikt. Germanen waren keine einheitliche Nation.", "q": "Welche Aussage ist richtig?", "a": ["Es gab nur Krieg", "Es gab auch Handel und Austausch", "Alle Germanen gehörten einem Staat an"], "correct": 1, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Nenne zwei Aufgaben des Limes.", "Erkläre, warum die Grenze nicht nur eine Trennlinie war.", "Beschreibe, was archäologische Funde in Kalkriese zur Forschung beitragen können."]], "icon": "🗼"}, {"n": "Gallisches Dorf", "x": 12, "z": -48, "year": "50 v. Chr. – Comicwelt", "color": "#bba16c", "text": "Asterix und Obelix sind erfundene Comicfiguren von René Goscinny und Albert Uderzo. Julius Caesar und die Eroberung Galliens 58–50 v. Chr. sind historisch belegt. Gallische Siedlungen, Druiden und römische Lager gab es tatsächlich. Zaubertrank, übermenschliche Kräfte und das unbesiegbare Dorf sind Erfindungen. Die Comics spielen mit modernen Klischees.", "material": "Historisch: Caesar, Gallien, römische Lager. Erfunden: Zaubertrank und die Hauptfiguren.", "q": "Was ist historisch belegt?", "a": ["Zaubertrank", "Obelix", "Caesars Gallischer Krieg"], "correct": 2, "task": "Formuliere einen Merksatz zum Lernort.", "extra": ["Unterscheide historische Erkenntnisse von der vereinfachten Darstellung in dieser Spielwelt.", "", ["Erstelle eine Tabelle: historisch belegt / erfunden.", "Erkläre, warum ein Comic keine zuverlässige historische Quelle für die Antike ist.", "Beurteile, ob man trotzdem mit Comics Geschichte lernen kann."]], "icon": "📜"}] .concat([
  {n:'Circus Maximus',x:29,z:-9.1,height:2.55,year:'Römische Republik und Kaiserzeit',color:'#cfb48a',
   text:'Im Circus Maximus fanden Roms große Wagenrennen statt. Auf beiden Seiten der langgestreckten Bahn saßen Zuschauer. Die Gespanne fuhren um die Spina, eine Trennmauer in der Mitte. An ihren Enden mussten die Fahrer eng wenden. Vom Geländer aus kannst du zwei Gespanne verfolgen.',
   q:'Warum hatte der Circus eine lange Mauer in der Mitte?',a:['Damit die Gespanne außen herumfuhren','Damit die Zuschauer darin wohnten','Damit sie den Zielbereich verdeckte'],correct:0,
   extra:['Viele Zuschauer verfolgten die Rennen und jubelten den Teams zu. In einem Circus fuhren die Gespanne um eine lange Mauer in der Mitte. Enge Kurven verlangten Geschick.',
   '<p><b>Wortwissen:</b> Ein Gespann besteht aus dem Wagen und den Pferden, die ihn ziehen.</p>',
   ['Erkläre, wozu die Mittelmauer und die Wendemarken beim Rennen dienten.','Stell dir vor, du sitzt beim Rennen im Circus Maximus. Beschreibe in drei Sätzen, was du siehst und hörst. Nutze zwei Hinweise aus dem Text oder der Vorführung.']]},
  {n:'Gaius Julius Cäsar',x:-21,z:15,height:2.75,kind:'person',year:'100–44 v. Chr. · späte Republik',
   text:'Ich heiße Gaius Julius Cäsar. Als Feldherr eroberte ich Gallien für Rom. Später kämpfte ich im Bürgerkrieg gegen politische Gegner. Im Jahr 44 v. Chr. trug ich den Titel Diktator auf Lebenszeit.',
   material:'Das Gespräch ist für das Spiel geschrieben. Die Bauwerke und Figuren dieser Spielwelt stammen aus verschiedenen Zeiten. Cäsar ließ den Circus in der späten Republik ausbauen.',
   task:'Stell dir vor, du lebst in Rom. Welche Frage würdest du Cäsar zu seiner Macht stellen? Begründe, warum sie dir wichtig ist.'}
]); let roman=false;const romanDone=new Set(),romanVisited=new Set();let weimarDone;let hall=true;const portals=[['Altes Ägypten',-7,17,'#e8b64e'],['Römisches Reich',7,17,'#e45d4e'],['Mittelalter',17,7,'#a78be9'],['Industrialisierung',17,-7,'#e58b43'],['Erster Weltkrieg',7,-17,'#8eae65'],['Weimarer Republik',-7,-17,'#52d7ce'],['Nationalsozialismus',-17,-7,'#a5a9c5'],['Geteiltes Deutschland',-17,7,'#649fe9']].map(([n,x,z,color])=>({n,x,z,color}));sites=portals;
const discoveries=[
  {n:'Gustav Stresemann',kind:'person',year:'Herbst 1923',
    text:'Ich heiße Gustav Stresemann. 1923 war ich für einige Monate Reichskanzler, also Regierungschef. Im Ruhrgebiet legten viele Menschen aus Protest gegen die Besetzung die Arbeit nieder. Der Staat zahlte ihnen Unterstützung. Das kostete viel Geld. Im September beendete meine Regierung diesen Protest. Die Figur spricht einen für das Spiel geschriebenen Text.',
    task:'Erkläre mit dem Text, warum der Staat weniger Geld ausgeben musste, nachdem der Protest beendet war.',
    sample:['Der Staat musste die Menschen, die wegen des Protests die Arbeit niedergelegt hatten, nicht mehr dafür bezahlen.']},
  {n:'Litfaßsäule',height:4.25,kind:'poster',year:'1919',
    text:'An Litfaßsäulen wurden Plakate aufgehängt. Wahlplakate sollten Menschen dazu bewegen, ihre Stimme abzugeben. Bei der Wahl zur Nationalversammlung im Januar 1919 konnten in Deutschland erstmals auch Frauen reichsweit wählen und gewählt werden.',
    task:'Schreibe einen kurzen Wahlaufruf aus dem Jahr 1919. Sprich darin auch Frauen als neue Wählerinnen an.',
    sample:['Zum Beispiel: „Frauen und Männer, nutzt eure Stimme! Geht am 19. Januar zur Wahl.“']},
  {n:'Geldkiste',kind:'crate',year:'1923',
    text:'Während der Inflation stiegen die Preise schneller, als Menschen neues Geld bekamen. Die Zahl auf dem Schein sagt, wie viele Mark darauf stehen. Was man damit kaufen konnte, hing vom Preis ab.',
    task:'Erkläre in einem Satz, warum eine Kiste voller Geldscheine während der Inflation kein Zeichen für Reichtum sein musste.',
    sample:['Wenn die Preise sehr hoch sind, kann man selbst mit vielen Scheinen nur wenig kaufen.']},
  {n:'Reisekoffer',kind:'case',year:'1918',
    text:'Viele Soldaten kamen nach dem Krieg mit wenigen Sachen zurück. Manche waren verletzt. Einige mussten eine Wohnung oder Arbeit suchen. Der Koffer im Spiel ist eine Nachbildung.',
    task:'Stell dir vor, du begleitest einen Heimkehrer vom Bahnhof nach Hause. Schreibe zwei Sätze darüber, welche Hilfe er brauchen könnte.',
    sample:['Wenn er verletzt ist, braucht er ärztliche Hilfe. Vielleicht braucht er auch jemanden, der ihm bei der Arbeitssuche hilft.']},
  {n:'Zeitungsständer',height:4.25,kind:'poster',year:'1922',
    text:'Rechtsextreme ermordeten Außenminister Walther Rathenau im Juni 1922. Solche Gewalt konnte Menschen einschüchtern. Wer Drohungen fürchten muss, traut sich vielleicht seltener, öffentlich seine Meinung zu sagen oder ein politisches Amt zu übernehmen.',
    task:'Wähle ein Beispiel aus dem Text und erkläre, wie Einschüchterung die politische Beteiligung erschweren kann.',
    sample:['Wer Drohungen fürchtet, traut sich womöglich nicht mehr, sich als Kandidat oder Kandidatin aufstellen zu lassen.']}
];
weimarSites.push(...discoveries); const coords=[[-24,20],[-56,49.2],[20,20],[56,34],[56,-43],[42,36],[-16,22],[53,-30],[-43,43],[45,48]]; weimarSites.forEach((v,i)=>{[v.x,v.z]=coords[i]}); weimarSites.push(...additions); let visited=new Set();const weimarVisited=visited;weimarDone=done;const explored=new Set();
function prop(s){if(additions.includes(s))return;let x=s.x,z=s.z;if(s.kind==='person'){citizen(x,z,'#444950');}else if(s.kind==='poster'){box(x,0,z,1.1,.2,1.1,'#615c51');box(x,.2,z,.85,2.5,.85,'#b8a78a');box(x,.75,z+.45,.76,1.45,.04,'#e8d6ac');box(x,1.75,z+.48,.65,.25,.04,'#8e3f36');box(x,2.7,z,1.1,.15,1.1,'#635b4b');}else{box(x,0,z,1.1,.65,.65,'#795638');box(x,.15,z+.34,.95,.08,.04,'#c5a36d');box(x,.55,z,.15,.2,.3,'#493a2e');}}

const stoneSites=[{"n": "Die ersten Menschen", "x": -25, "z": 18, "year": "Altsteinzeit", "color": "#8c7961", "text": "Menschen entwickelten sich über Millionen Jahre in Afrika. Unsere Art Homo sapiens entstand vor ungefähr 300.000 Jahren. Menschen gingen aufrecht und lebten in Gruppen. In einer Gruppe konnten Menschen gesammelte Nahrung teilen, auf Kinder aufpassen und einander vor Gefahren warnen.", "material": "Lies den Abschnitt über das Zusammenleben. Markiere gedanklich die Beispiele für Hilfe in der Gruppe.", "q": "Warum war die Gruppe hilfreich?", "a": ["Gemeinsam Schutz und Nahrung finden", "Weil es schon Städte gab", "Weil alle allein lebten"], "correct": 0, "task": "Nenne zwei Vorteile des Zusammenlebens. Nutze dafür Beispiele aus dem Sachtext.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Nenne zwei Vorteile des Zusammenlebens. Nutze dafür Beispiele aus dem Sachtext."]], "icon": "🪨"}, {"n": "Die ersten Werkzeuge", "x": -40, "z": 35, "year": "Altsteinzeit", "color": "#8c7961", "text": "Frühe Menschen schlugen Steine so, dass scharfe Kanten entstanden. Damit konnten sie schneiden und Holz bearbeiten. Auch Holz und Knochen wurden genutzt.", "material": "Vergleiche in der Zeichnung die breite Fläche des Faustkeils und die dünne Schneide des Abschlags.", "q": "Wozu diente eine scharfe Steinkante?", "a": ["Zum Schreiben am Computer", "Zum Schneiden", "Zum Pflügen mit Traktoren"], "correct": 1, "task": "Nenne ein Werkzeug aus der Zeichnung. Beschreibe, wie seine Kante aussieht und wozu sie dienen konnte.", "extra": ["Beim Bearbeiten eines Steinkerns lösen sich flache Stücke. Man nennt sie Abschläge. Bearbeitungsspuren sind in der Zeichnung als einzelne Flächen am Stein sichtbar.", "", ["Nenne ein Werkzeug aus der Zeichnung. Beschreibe, wie seine Kante aussieht und wozu sie dienen konnte."]], "icon": "🪨"}, {"n": "Nomadentum", "x": 20, "z": 35, "year": "Altsteinzeit", "color": "#8c7961", "text": "Viele Gruppen der Altsteinzeit wechselten ihren Lagerplatz, wenn Nahrung knapp wurde oder Tiere weiterzogen. Sie nutzten Zelte, Hütten und geschützte Felsplätze. Ein leichtes Zelt konnte man abbauen und tragen. Taschen fassten Werkzeuge und Vorräte. Trockene Zweige für ein Feuer konnte die Gruppe an einem neuen Lagerplatz sammeln.", "material": "Suche am Modell das Zelt, das Gepäck und die Feuerstelle. Überlege, welche Dinge man tragen konnte.", "q": "Warum wechselten Gruppen ihren Lagerplatz?", "a": ["Wegen der Schulferien", "Wegen der Eisenbahn", "Um Nahrung zu finden"], "correct": 2, "task": "Nenne zwei Gründe, warum eine Gruppe ihren Lagerplatz wechselte.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Nenne zwei Gründe, warum eine Gruppe ihren Lagerplatz wechselte.", "Stell dir vor, du ziehst mit deiner Gruppe weiter. Du kannst nur wenige Dinge tragen. Wähle zwei Gegenstände aus dem Modell und erkläre, warum du sie mitnimmst."]], "icon": "🪨"}, {"n": "Tiere der Steinzeit", "x": 43, "z": 42, "year": "Altsteinzeit", "color": "#8c7961", "text": "In kalten Phasen lebten in Europa Mammuts, Rentiere und Wollnashörner. In wärmeren Phasen gab es andere Tiergemeinschaften. Entdecke auf deinen Wegen auch Wisent, Höhlenbär, Höhlenlöwe und Riesenhirsch. Die Spielwelt stellt Tiere aus verschiedenen Zeiten und Lebensräumen nebeneinander.", "material": "Betrachte das Mammutmodell oben. Achte auf Ohren, Fell, Rüssel und Stoßzähne.", "q": "Welches Tier war an Kälte angepasst?", "a": ["Mammut", "Krokodil", "Papagei"], "correct": 0, "task": "Beschreibe zwei Merkmale des Mammuts. Erkläre an Fell oder Ohren, wie das Tier Wärme halten konnte.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Beschreibe zwei Merkmale des Mammuts. Erkläre an Fell oder Ohren, wie das Tier Wärme halten konnte."]], "icon": "🪨"}, {"n": "Die Jagd", "x": 45, "z": -20, "year": "Altsteinzeit", "color": "#8c7961", "text": "Jagd erforderte Wissen über Tiere, Spuren und Landschaft. Menschen nutzten je nach Zeit Holzspeere und später weitere Jagdgeräte. Jagd war gefährlich und gelang nicht immer. Bei einer gemeinsamen Jagd konnte eine Person Spuren suchen, eine andere die Tiere aus der Ferne beobachten. Frische Abdrücke konnten Hinweise auf die Richtung geben, in die die Tiere gegangen waren.", "material": "Lies das Beispiel zur gemeinsamen Jagd. Achte darauf, welche Aufgaben verschiedene Personen übernehmen.", "q": "Was half bei der Jagd?", "a": ["Spuren lesen", "Straßenlaternen", "Autos"], "correct": 0, "task": "Nenne zwei Aufgaben, die Menschen bei der gemeinsamen Jagd übernehmen konnten.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Nenne zwei Aufgaben, die Menschen bei der gemeinsamen Jagd übernehmen konnten.", "Stell dir vor, du findest im weichen Boden frische Tierspuren. Erkläre, was du der Gruppe zeigen würdest und warum."]], "icon": "🪨"}, {"n": "Jäger und Sammler", "x": 12, "z": -35, "year": "Altsteinzeit", "color": "#8c7961", "text": "Menschen sammelten je nach Jahreszeit Beeren, Nüsse, Wurzeln und andere essbare Pflanzen. Fischfang und Jagd ergänzten die Nahrung. Im Herbst konnten Gruppen zum Beispiel Nüsse sammeln. In der kalten Jahreszeit fanden sie vielerorts weniger frische Pflanzen als im Sommer.", "material": "Lies zur Nahrung im Jahreslauf. Suche nach pflanzlichen und tierischen Beispielen.", "q": "Was sammelten Menschen?", "a": ["Plastikflaschen", "Nüsse", "Konservendosen"], "correct": 1, "task": "Nenne drei Dinge, die Menschen sammeln konnten. Nenne außerdem eine andere Möglichkeit, Nahrung zu beschaffen.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Nenne drei Dinge, die Menschen sammeln konnten. Nenne außerdem eine andere Möglichkeit, Nahrung zu beschaffen."]], "icon": "🪨"}, {"n": "Neandertaler", "x": -42, "z": -28, "year": "Altsteinzeit", "color": "#8c7961", "text": "Neandertaler lebten in Europa und Westasien. Sie nutzten Feuer und Werkzeuge und versorgten auch verletzte Gruppenmitglieder. Vor rund 40.000 Jahren verschwanden sie als eigenständige Population. Einige ihrer Gene leben in heutigen Menschen weiter. Wer verletzt war, konnte im Lager am Feuer bleiben. Andere konnten Nahrung teilen und beim Gehen helfen.", "material": "Lies über Feuer, Werkzeuge und Hilfe für Verletzte. Suche im Felsunterstand nach der Feuerstelle und den Steinabschlägen.", "q": "Welche Aussage stimmt?", "a": ["Sie kannten keine Werkzeuge", "Sie waren Dinosaurier", "Sie nutzten Feuer"], "correct": 2, "task": "Nenne zwei Gemeinsamkeiten von Neandertalern und Homo sapiens.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Nenne zwei Gemeinsamkeiten von Neandertalern und Homo sapiens.", "Stell dir vor, jemand aus deiner Gruppe hat sich am Bein verletzt. Beschreibe zwei Möglichkeiten, wie die Gruppe helfen könnte."]], "icon": "🪨"}, {"n": "Das alltägliche Leben", "x": -12, "z": -48, "year": "Altsteinzeit", "color": "#8c7961", "text": "Feuer spendete Wärme und Licht. Menschen fertigten Kleidung aus Tierhäuten und erzählten vermutlich Geschichten. Höhlenbilder zeigen unter anderem Tiere; ihre genaue Bedeutung ist oft unbekannt.", "material": "Beobachte die didaktische Nachbildung in der Spielwelt.", "q": "Was wissen wir über Höhlenbilder?", "a": ["Ihre Bedeutung ist immer sicher", "Viele zeigen Tiere", "Sie wurden mit Kameras gemacht"], "correct": 1, "task": "Betritt die Höhle, beschreibe die Malerei und zeichne ein eigenes Tierbild im Heft.", "extra": ["Die Spielwelt verbindet Beispiele aus verschiedenen Zeiten der Altsteinzeit; sie ist keine Rekonstruktion eines einzigen Ortes.", "", ["Betritt die Höhle, beschreibe die Malerei und zeichne ein eigenes Tierbild im Heft."]], "icon": "🪨"}, {"n": "Ötzi – der Mann aus dem Eis", "x": 48, "z": -48, "year": "Kupferzeit · um 3300 v. Chr.", "color": "#aab9bd", "text": "Ötzi lebte vor rund 5300 Jahren. 1991 wurde seine Mumie in den Alpen entdeckt. Er trug Kleidung aus Fell und Leder und hatte ein Kupferbeil, einen Bogen und Pfeile bei sich. Der Beilkopf bestand aus Kupfer. Der Stiel war aus Holz. Im Köcher konnten Pfeile getragen werden.", "material": "Zoome bei Bedarf in die Zeichnung. Suche Beil, Bogen und Köcher. Lies die Beschriftung am Beilkopf.", "q": "Was zeigt Ötzis Kupferbeil?", "a": ["Menschen kannten bereits Metall", "Ötzi lebte mit Mammuts", "Es gab schon Autos"], "correct": 0, "task": "Nenne drei Ausrüstungsstücke aus der großen Abbildung.", "extra": ["Ötzi lebte viel später als die Menschen der Altsteinzeit. In seiner Zeit gab es bereits Ackerbau und Viehzucht.", "", ["Nenne drei Ausrüstungsstücke aus der großen Abbildung.", "Beschreibe, aus welchen Materialien das Beil bestand. Nutze die Beschriftung in der Zeichnung."]], "icon": "🪓"}]; const iceMan=stoneSites.pop();
Object.assign(iceMan,{x:112,z:-66,height:2.9,context:'Ötzi lebte um 3300 v. Chr. in den Alpen. Dort nennt man diese Zeit Kupferzeit. In unserem Zeitweg gehört sie zur späten Jungsteinzeit. Bis zur Bronzezeit um 2200 v. Chr. vergingen noch rund 1100 Jahre. Das Eis am Fundort ist kein Beweis für eine Eiszeit.'});
stoneSites.push(...fieldLessons.slice(0,4),iceMan,...fieldLessons.slice(4));
for(const [i,q,...a] of [
[0,'Wie half die Gruppe bei der Versorgung?','Arbeiten aufteilen und Nahrung teilen','Mehr Nahrung durch längere Wege verbrauchen','Vorräte nach Fundorten trennen'],
[1,'Welche Arbeit passt zu einer scharfen Steinkante?','Körner zu Mehl zerreiben','Fell in Streifen schneiden','Eine Tierhaut durch Klopfen glätten'],
[2,'Warum folgten Gruppen den Herden?','Um dauerhafte Ställe anzulegen','Um Weiden für eigene Herden einzuzäunen','Um auch nach dem Ortswechsel Nahrung zu finden'],
[3,'Welches Merkmal half dem Mammut, seine Körperwärme zu halten?','Ein dichtes Fell','Die gebogenen Stoßzähne','Ein beweglicher Rüssel'],
[4,'Was half dabei, die Richtung einer vorbeigezogenen Herde zu erkennen?','Die Abfolge ihrer Fußspuren','Die Größe ihrer Knochen','Die Farbe ihrer Haare'],
[5,'Was konnten Menschen ohne eigenen Acker direkt sammeln?','Getreide aus der eigenen Aussaat','Nüsse von wild wachsenden Sträuchern','Milch von gehaltenen Ziegen'],
[6,'Welche Fähigkeit hatten Neandertaler und Homo sapiens gemeinsam?','Sie hielten Rinder in Ställen.','Sie bauten Getreide auf Feldern an.','Sie nutzten Feuer an ihren Lagerplätzen.'],
[7,'Welche Spur passt besonders gut zur Herstellung von Kleidung?','Kohle an der Höhlendecke','Eine Nadel und bearbeitete Fellreste','Knochenreste an einer Feuerstelle'],
[12,'Was zeigt Ötzis Kupferbeil?','Menschen nutzten bereits Metall.','Kupfer hatte Stein als Werkstoff verdrängt.','Bronze war der übliche Werkstoff seiner Gruppe.'],
[16,'Was verbindet Hallstatt und Mitterberg?','In beiden wurde Kupfererz abgebaut.','In beiden arbeiteten Menschen unter Tage.','In beiden wurde Salz gewonnen.']
])Object.assign(stoneSites[i],{q,a});
const stoneDone=new Set(),stoneVisited=new Set(); let stone=false; portals.unshift({n:"Die Steinzeit",x:0,z:17,color:"#d6a65c"}); function count(){return sites.filter(s=>!s.kind).length} let cave=false; function switchWorld(toHall,toRome=false,toStone=false,toMedieval=false,toEgypt=false){if(!toHall&&weimarClassMode&&(toRome||toStone||toMedieval||toEgypt))return;clearRift();resetCamera();discoveryInside=false;colosseumInside=false;selectedMarker=null;menuOrbit=false;egypt=!toHall&&toEgypt;medieval=!toHall&&toMedieval;castleInside=false;examMode=false;document.querySelector("#exam").hidden=toHall;hall=toHall;if(hall)loan550='';document.querySelector('#outfit547').hidden=!hall;document.querySelector('#riftAudio').hidden=!hall;stone=!hall&&toStone;if(!stone)campGear.boots=campGear.cloak=false;roman=!hall&&toRome;sites=hall?portals:egypt?egyptSites:medieval?medievalSites:stone?stoneSites:roman?romanSites:weimarSites;done=egypt?egyptDone:medieval?medievalDone:stone?stoneDone:roman?romanDone:weimarDone;visited=egypt?egyptVisited:medieval?medievalVisited:stone?stoneVisited:roman?romanVisited:weimarVisited;cave=false;px=yaw=heading=0;pz=hall?-7:medieval?-11:0;if(egypt){px=15;pz=-146;}document.querySelector('#hud b').textContent=hall?'CHRONOS · Halle der Zeit · 5.5.0':egypt?'CHRONOS · ALTES ÄGYPTEN · 5.5.0':medieval?'CHRONOS · MITTELALTER · 5.5.0':(stone?'CHRONOS · STEINZEIT · 5.5.0':roman?'CHRONOS · IMPERIUM ROMANUM · 5.5.0':'CHRONOS · 1918–1923 · 5.5.0');document.querySelector('#progress').textContent=hall?(weimarClassMode?'Unterrichtszugang · nur Weimar':'5 Zeitportale geöffnet'):(visited.size===count()?'🏆 Zeitforscher · ':'')+'Gelöst: '+done.size+' / '+count();document.querySelector('#returnHall').hidden=hall;closePanel(false);}
function portal(s){let x=s.x,z=s.z,c=s.color,side=Math.abs(x)>Math.abs(z),nx=side?-Math.sign(x):0,nz=s.kind==='world-return'?-1:(side?0:-Math.sign(z)),ux=nz,uz=-nx;
const base=s.kind==='world-return'?terrain(x,z):0;
function P(u,y,v){return [x+ux*u+nx*v,base+y,z+uz*u+nz*v]}
function B(u,y,v,w,h,d,col){let p=P(u,y,v);box(p[0],p[1],p[2],side?d:w,h,side?w:d,col)}
B(0,0,0,5.8,.22,2.4,'#615a50'); B(0,.22,0,5.3,.16,2,'#b3a38b');
for(let k of [-1,1]){B(k*2.35,.38,0,1.05,4.6,1.05,'#b7aa94');for(let y of [.4,.7,4.5,4.8])B(k*2.35,y,0,1.3,.16,1.3,'#d1bd91');for(let j=0;j<3;j++)B(k*2.35+(j-1)*.23,.9,.55,.055,3.5,.07,'#807664')}
for(let i=0;i<12;i++){let a=i*Math.PI/12,b=(i+1)*Math.PI/12;for(let v of [-.5,.5])poly([P(2.65*Math.cos(a),4.4+2.65*Math.sin(a),v),P(2.65*Math.cos(b),4.4+2.65*Math.sin(b),v),P(1.65*Math.cos(b),4.4+1.65*Math.sin(b),v),P(1.65*Math.cos(a),4.4+1.65*Math.sin(a),v)],shade('#c5b394',.78+i%3*.1))}
portalMist(s,P);
B(0,6.70,.47,.68,.44,.28,'#af936b');
B(0,6.80,.65,.25,.23,.09,shade(c,.82));
for(const k of [-1,1]){
  B(k*2.35,1.30,.61,.66,.095,.13,'#c7a46d');
  B(k*2.35,3.55,.61,.66,.095,.13,'#c7a46d');
}
if(s.kind==='world-return')return;
let u=4.1;B(u,0,0,1.65,.65,1.65,'#827664');B(u,.65,0,1.8,.12,1.8,'#c7b28b');let i=portals.indexOf(s);
if(i===0){for(let j=0;j<8;j++)B(u,.77+j*.18,0,1.5-j*.17,.18,1.5-j*.17,'#d5b16b')}
if(i===1){B(u,.77,0,.8,.2,.8,'#e1d7c1');B(u,.97,0,.55,1.45,.55,'#ded4bf');B(u,2.42,0,.85,.25,.85,'#e1d7c1')}
if(i===2){B(u,.77,0,1.2,1.4,.85,'#938b7c');for(let k of [-1,0,1])B(u+k*.4,2.37,0,.25,.35,.85,'#b5a995')}
if(i===3){B(u,.77,0,1.3,.8,.8,'#775644');B(u+.4,1.57,0,.35,1.4,.35,'#9b6348');B(u-.35,1.57,0,.5,.5,.5,'#4e4b46')}
if(i===4){for(let j=0;j<3;j++)B(u,.77+j*.23,0,1.35-j*.15,.22,.75,'#9b8b68');B(u,1.46,0,.65,.3,.6,'#626b54')}
if(i===5){B(u,.77,0,1.05,1.65,.65,'#b7a17d');B(u,1.1,.35,.8,.95,.04,'#e9d8b5');for(let j=0;j<4;j++)B(u,1.25+j*.16,.38,.65,.045,.03,'#544b40')}
if(i===6){B(u,.77,0,1.35,1.25,.25,'#4c4d50');B(u,1.05,.15,1.05,.8,.04,'#e4d9c2');for(let j=0;j<4;j++)B(u,1.18+j*.15,.18,.8,.045,.03,'#68605a')}
if(i===7){B(u,.77,0,1.45,1.65,.35,'#aaa9a1');for(let j=0;j<3;j++)B(u-.4+j*.4,1.1+j*.25,.2,.32,.25,.04,['#537e9b','#b86a59','#c5a65d'][j])}}
const graphicsProfiles = {
  1: {tier:0, pixels:1100000, detail:.55},
  2: {tier:1, pixels:2800000, detail:1},
  3: {tier:2, pixels:5200000, detail:1}
};

function normalizeGraphicsQuality(value) {
  return Number(value)===4?3:[1,2,3].includes(value) ? value : 1;
}

function storedGraphicsQuality() {
  try {
    return normalizeGraphicsQuality(Number(localStorage.getItem('chronos-graphics-quality')));
  } catch {
    return 1;
  }
}

function setGraphicsQuality(value) {
  quality=normalizeGraphicsQuality(value);
  document.querySelector('#graphicsChoice').value=String(quality);
  try { localStorage.setItem('chronos-graphics-quality',String(quality)); } catch {}
  resize();
}

function resize() {
  W=Math.max(1,C.clientWidth);
  H=Math.max(1,C.clientHeight);
  const graphics=graphicsProfiles[quality];
  const d=Math.min(devicePixelRatio,quality,Math.sqrt(graphics.pixels/(W*H)));
  C.width=Math.max(1,Math.floor(W*d));
  C.height=Math.max(1,Math.floor(H*d));
  g.setTransform(C.width/W,0,0,C.height/H,0,0);
  F=Math.min(W,H)*.95;
}
onresize=resize;
resize();


const gpuCanvas = document.createElement('canvas');
const gl = gpuCanvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false});
let gpu=null, surfaceMaterial=0;
// Reuse the two buffers across frames, including after a graphics context restore.
function vertexBatch(){
  return {data:new Float32Array(65536),length:0};
}
const mesh=vertexBatch(),translucent=vertexBatch();
const palette = new Map(), vertexStride = 11;

function initGraphics() {
  if (!gl) return;
  const program = gl.createProgram();
  const shaders = [];
  try {
    for (const [type,source] of [[gl.VERTEX_SHADER,chronosVertexSource],[gl.FRAGMENT_SHADER,chronosFragmentSource]]) {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    const attributes = [['pos',3,0],['col',4,3],['normal',3,7],['material',1,10]]
      .map(([name,size,offset])=>({location:gl.getAttribLocation(program,name),size,offset:offset*4}));
    const uniforms = Object.fromEntries(['camera','viewAngle','scale','fog','farPlane','caveLight','detail','hallClock','hallLight','hallQuality','hallEye','worldLook','portalPosition[0]','portalColor[0]','sunTint','wildMist','worldClock']
      .map(name=>[name,gl.getUniformLocation(program,name)]));
    gpu = {program,buffer:gl.createBuffer(),attributes,uniforms};
  } catch (error) {
    gl.deleteProgram(program);
    console.warn('CHRONOS nutzt Canvas 2D als Grafikreserve.',error);
  } finally {
    shaders.forEach(shader=>gl.deleteShader(shader));
  }
}
gpuCanvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  gpu=null;
});
gpuCanvas.addEventListener('webglcontextrestored',initGraphics);
initGraphics();

function rgba(color) {
  if (!palette.has(color)) {
    const channels = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(color)
      ? [1,3,5,7].map(index=>index>=color.length?1:parseInt(color.slice(index,index+2),16)/255)
      : [.5,.5,.5,1];
    if (palette.size>=4096) palette.clear();
    palette.set(color,channels);
  }
  return palette.get(color);
}
function gpuPoly(vertices,color) {
  const channels = rgba(color);
  const target = channels[3]<.99 ? translucent : mesh;
  const required=target.length+(vertices.length-2)*3*vertexStride;
  if(required>target.data.length){
    const larger=new Float32Array(Math.max(required,target.data.length*2));
    larger.set(target.data);
    target.data=larger;
  }
  const [a,b,c] = vertices;
  const ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2];
  const vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2];
  const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
  const length=Math.hypot(nx,ny,nz)||1;
  for(let i=1;i<vertices.length-1;i++) {
    for(const pos of [a,vertices[i],vertices[i+1]]) {
      const data=target.data,offset=target.length;
      data[offset]=pos[0];data[offset+1]=pos[1];data[offset+2]=pos[2];
      data[offset+3]=channels[0];data[offset+4]=channels[1];
      data[offset+5]=channels[2];data[offset+6]=channels[3];
      data[offset+7]=nx/length;data[offset+8]=ny/length;data[offset+9]=nz/length;
      data[offset+10]=surfaceMaterial;
      target.length+=vertexStride;
    }
  }
}
function renderGPU() {
  if (!gpu) return false;
  try {
    if (gl.isContextLost()) { gpu=null; return false; }
    if(gpuCanvas.width!==C.width || gpuCanvas.height!==C.height) {
      gpuCanvas.width=C.width;
      gpuCanvas.height=C.height;
    }
    const scene=sceneGraphics(), {program,buffer,attributes,uniforms}=gpu;
    gl.viewport(0,0,gpuCanvas.width,gpuCanvas.height);
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(program);
    gl.uniform4f(uniforms.camera,px,pz,Math.cos(yaw),Math.sin(yaw));
    gl.uniform4f(uniforms.viewAngle,projectedCamera.d,projectedCamera.y,projectedCamera.c,projectedCamera.s);
    gl.uniform2f(uniforms.scale,2*F/W,2*F/H);
    gl.uniform3f(uniforms.fog,...scene.fog);
    gl.uniform1f(uniforms.farPlane,scene.far);
    gl.uniform1f(uniforms.caveLight,cave ? .89+.06*Math.sin(sceneTime*7)+.035*Math.sin(sceneTime*11) : 0);
    gl.uniform1f(uniforms.detail,graphicsProfiles[quality].detail);
    gl.uniform1f(uniforms.hallClock,hall||worldFinale?hallTime():0);
    gl.uniform1f(uniforms.hallLight,hall?1:0);
    gl.uniform1f(uniforms.hallQuality,graphicsProfiles[quality].tier);
    const {d,y,sy,cy}=projectedCamera;
    gl.uniform3f(uniforms.hallEye,px-sy*d,y,pz-cy*d);
    gl.uniform1f(uniforms.worldLook,stone?1:roman?2:medieval?3:4);
    if(hall && quality>1){
      const positions=new Float32Array(8);
      const colors=new Float32Array(12);
      portals.filter(portalIsOpen).slice(0,4).forEach((portal,index)=>{
        positions.set([portal.x,portal.z],index*2);
        colors.set(rgba(portal.color).slice(0,3),index*3);
      });
      gl.uniform2fv(uniforms['portalPosition[0]'],positions);
      gl.uniform3fv(uniforms['portalColor[0]'],colors);
    }
    gl.uniform3f(uniforms.sunTint,...scene.sun);
    gl.uniform1f(uniforms.wildMist,iceWeather()*(hallMotionReduced?.12:.07+.59*Math.max(0,Math.sin(sceneTime*.089+.24))));
    gl.uniform1f(uniforms.worldClock,hallMotionReduced?0:sceneTime%3600);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    for(const {location,size,offset} of attributes){
      if(location<0) continue;
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,size,gl.FLOAT,false,vertexStride*4,offset);
    }
    const batch = vertices => {
      if(!vertices.length) return;
      gl.bufferData(gl.ARRAY_BUFFER,vertices.data.subarray(0,vertices.length),gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES,0,vertices.length/vertexStride);
    };
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    batch(mesh);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    batch(translucent);
    gl.depthMask(true);
    g.drawImage(gpuCanvas,0,0,W,H);
    return true;
  } catch (error) {
    gpu=null;
    return false;
  }
}
function jewel(x,y,z,rx,ry,rz,c,turn=0){let rings=[[-.95,.25],[-.48,.88],[.25,1],[.78,.65],[1,0]],n=7;function v(r,i){let a=i*2*Math.PI/n+turn;return [x+Math.cos(a)*rx*r[1],y+r[0]*ry,z+Math.sin(a)*rz*r[1]]}for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++)poly([v(rings[j],i),v(rings[j],i+1),v(rings[j+1],i+1),v(rings[j+1],i)],shade(c,.77+.25*(.5+.5*Math.cos(i*2*Math.PI/n-1))+.12*j/4))}

let cameraPitch=.349, cameraDistance=9, projectedCamera;
function cameraPose(){if(instituteTime())return {d:0,p:cameraPitch,y:instituteEye};
  let distance=cameraDistance;
  if(kOutside()&&Math.abs(pz+66)<distance+4){
   for(let d=.55;d<distance;d+=.22){
    const x=px-d*Math.sin(yaw),z=pz-d*Math.cos(yaw);
    if(kWallBlocked(x,z)||(Math.abs(z+66.3)<.66&&Math.abs(x-48)<3.5&&1.42+d*Math.tan(cameraPitch)>2.7)){
     distance=Math.max(.55,d-.38);break
    }
   }
  }
  if(examMode&&!worldFinale){const d=Math.min(5.95,distance);return {d,p:.14,y:1.38+d*Math.tan(.14)}}
  const target=(worldFinale?.entering?1.13+.29*travelEase((worldFinale.clock-2.27)/1.44):worldFinale?1.13:1.42)+terrain(px,pz);
  if(discoveryInside||castleInside||cave||hall||colosseumInside){
    const limit=colosseumInside?{x:18.7,zMin:-15.55,zMax:15.55}:discoveryInside?{x:discoveryBounds.x-.45,zMin:discoveryBounds.minZ+.45,zMax:discoveryBounds.maxZ-.45}:castleInside?{x:castleBounds.x-.48,zMin:castleBounds.z0+.45,zMax:castleBounds.z1-.45}:cave?{x:caveBounds.x-.60,zMin:caveBounds.minZ+.52,zMax:caveBounds.maxZ-.52}:{x:22.45,zMin:-22.45,zMax:22.45};
    const backX=-Math.sin(yaw),backZ=-Math.cos(yaw);
    if(colosseumInside){
      const a=(backX/19.4)**2+(backZ/15.64)**2,b=px*backX/19.4**2+pz*backZ/15.64**2,c=(px/19.4)**2+(pz/15.64)**2-1;
      distance=Math.min(distance,(Math.sqrt(Math.max(0,b*b-a*c))-b)/a);
    }
    if(Math.abs(backX)>.001) distance=Math.min(distance,((backX>0?limit.x:-limit.x)-px)/backX);
    if(Math.abs(backZ)>.001) distance=Math.min(distance,((backZ>0?limit.zMax:limit.zMin)-pz)/backZ);
    if(cave||castleInside||discoveryInside||hall) distance=Math.min(distance,((hall?hallCeilingHeight:discoveryInside?discoveryBounds.ceiling:castleInside?castleBounds.ceiling:caveBounds.ceiling)-.62-target)/Math.tan(cameraPitch));
    if(stone&&(cave||discoveryInside))distance=Math.min(distance,((cave?caveBounds:discoveryBounds).ceiling-1.72-target)/Math.tan(cameraPitch));
    distance=Math.max(.55,distance-.12);
  }
  if(hall&&!introActive&&!menuOrbit){
    // Stop in front of the portal curtain when walking away from the arch.
    for(const gate of portals){
      const side=Math.abs(gate.x)>Math.abs(gate.z),sign=Math.sign(side?gate.x:gate.z);
      const toward=-sign*(side?Math.sin(yaw):Math.cos(yaw));
      if(toward<=.01)continue;
      const cut=(17-sign*(side?px:pz)-.68)/toward;
      const lateral=side?pz-gate.z-cut*Math.cos(yaw):px-gate.x-cut*Math.sin(yaw);
      if(cut>.3&&cut<distance&&Math.abs(lateral)<3.15)distance=cut;
    }
  }
  if(egypt&&!examMode&&!discoveryInside&&!introActive&&!worldFinale)distance=nileCamera(distance);if(inWeimar()&&!introActive&&!worldFinale&&distance<20)distance=streetCamera(distance);
  if(stone&&!cave&&!discoveryInside&&!examMode) distance=px>68&&!introActive&&!worldFinale?farmCamera(distance,target,cameraPitch):outdoorCameraDistance(distance,target,cameraPitch);
  return {d:distance,p:cameraPitch,y:target+distance*Math.tan(cameraPitch)};
}
function project(x,y,z){
  const {d,y:eye,c,s,cy,sy}=projectedCamera;
  const dx=x-px,dz=z-pz,xx=dx*cy-dz*sy;
  const zz=dx*sy+dz*cy+d, yy=y-eye;
  const depth=zz*c-yy*s,v=yy*c+zz*s;
  return [W/2+F*xx/depth,H*.49-F*v/depth,depth];
}
const colorCache549=new Map();
function canvasTone549(c){
  if(surfaceMaterial<0||c.length!==7||c[0]!=='#')return c;
  const cached=colorCache549.get(c);
  if(cached)return cached;
  const rgb=parseInt(c.slice(1),16),r=rgb>>16,g=(rgb>>8)&255,b=rgb&255;
  const l=.213*r+.715*g+.072*b;
  const a=4*(l/255)*(1-l/255),warm=travelEase((l-38)/174);
  const channel=(v,lo,hi)=>Math.max(0,Math.min(255,Math.round(l+1.1*(v-l)+a*(lo+(hi-lo)*warm))));
  const out='#'+((channel(r,-5,9)<<16)|(channel(g,0,2)<<8)|channel(b,10,-5)).toString(16).padStart(6,'0');
  if(colorCache549.size>=4096)colorCache549.clear();
  colorCache549.set(c,out);return out;
}
let previewFaces=null;
function poly(vertices,color,layer,sortDepth) {
  if(riftClip){vertices=clipVisitor(vertices);if(vertices.length<3)return}
  if(previewFaces){previewFaces.push({vertices,color});return;}
  if(romanRelief)vertices=vertices.map(p=>{const h=hillY(p[0],p[2]);return h?[p[0],p[1]+h,p[2]]:p});
  if(gpu){gpuPoly(vertices,color);return;}
  const near=.30;
  const projected=vertices.map(vertex=>project(...vertex));
  const points=[];
  for(let i=0;i<vertices.length;i++){
    const j=(i+vertices.length-1)%vertices.length;
    const a=projected[j][2], b=projected[i][2];
    if((a<near)!==(b<near)){
      const t=(near-a)/(b-a);
      points.push(project(...vertices[j].map((value,k)=>value+(vertices[i][k]-value)*t)));
    }
    if(b>=near) points.push(projected[i]);
  }
  if(points.length<3||points.every(p=>p[0]<0)||points.every(p=>p[0]>W)||
      points.every(p=>p[1]<0)||points.every(p=>p[1]>H)) return;
  faces.push({p:points,col:canvasTone549(color),ground:layer??(vertices.every(p=>p[1]===0)?2:vertices.every(p=>p[1]<=.02)?1:0),
    d:sortDepth??points.reduce((sum,p)=>sum+p[2],0)/points.length});
}
function shade(c,k){if(!/^#[0-9a-f]{6}$/i.test(c))return c;return '#'+[1,3,5].map(i=>Math.round(Math.min(255,parseInt(c.slice(i,i+2),16)*k)).toString(16).padStart(2,'0')).join('')}
function box(x,y,z,w,h,d,c){if(!previewFaces&&Math.hypot(x-px,z-pz)>105)return;let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h;poly([[a,y,l],[b,y,l],[b,t,l],[a,t,l]],shade(c,.76));poly([[a,y,r],[b,y,r],[b,t,r],[a,t,r]],c);poly([[a,y,l],[a,y,r],[a,t,r],[a,t,l]],shade(c,.65));poly([[b,y,l],[b,y,r],[b,t,r],[b,t,l]],shade(c,.9));poly([[a,t,l],[b,t,l],[b,t,r],[a,t,r]],shade(c,1.19))}
function house(s){let {x,z,color}=s,w=6,d=5,h=4;
surfaceMaterial=s.n==='Bahnhof'?2:5;box(x,0,z,w,h,d,color);surfaceMaterial=0;let a=x-3,b=x+3,l=z-2.5,r=z+2.5;
box(x,.05,z,6.12,.34,5.12,'#77736a');box(x,3.83,z,6.24,.17,5.24,'#d0bfa1');
for(let side of [-1,1]){let zz=z+side*2.56;
for(let y of [.42,2.35,3.75])box(x,y,zz,6.12,.11,.13,'#d8c6a6');
box(x,.35,zz,1.35,1.85,.13,'#c7b89a');box(x,.36,zz+side*.09,1.08,1.76,.12,'#493a2e');
for(let i of [-.35,.35])box(x+i,.58,zz+side*.17,.06,1.4,.04,'#79614a');
box(x+.37,1.15,zz+side*.18,.1,.08,.08,'#c2a36a');
for(let i of [-2,2])for(let y of [1.05,2.65]){box(x+i,y-.08,zz,1.24,1.08,.12,'#dfcfaf');box(x+i,y,zz+side*.08,.96,.85,.10,'#35484c');box(x+i,y+.39,zz+side*.15,.96,.065,.04,'#c9bca1');box(x+i,y,zz+side*.15,.065,.85,.04,'#c9bca1');box(x+i,y-.12,zz+side*.15,1.3,.12,.27,'#a69b83');}
for(let i of [-2.85,2.85])for(let y=.5;y<3.7;y+=.38)box(x+i,y,zz,.3,.28,.09,'#c9b99c');
let roof='#825144';for(let j=0;j<8;j++){let t=j/8,u=(j+1)/8;let zz1=z+side*2.68*(1-t),zz2=z+side*2.68*(1-u);poly([[a-.18,h+1.7*t,zz1],[b+.18,h+1.7*t,zz1],[b+.18,h+1.7*u,zz2],[a-.18,h+1.7*u,zz2]],shade(roof,side===1?.83+(j%2)*.07:1+(j%2)*.06));}
}
poly([[a,h,l],[a,h,r],[a,h+1.7,z]],color);poly([[b,h,l],[b,h,r],[b,h+1.7,z]],shade(color,.85));
for(let side of [-1,1]){for(let y of [1.1,2.7]){box(x+side*3.04,y,z,.12,.95,1.15,'#d4c3a5');box(x+side*3.12,y+.08,z,.08,.78,.92,'#415358');box(x+side*3.17,y+.42,z,.05,.06,.92,'#b7aa91');}}box(x+1.8,4.7,z+.5,.55,1.5,.65,'#8e6250');box(x+1.8,6.15,z+.5,.72,.15,.82,'#55483e');
if(s.n==='Rathaus'){box(x,4,z,1.5,2.3,1.5,'#c6b294');box(x,6.2,z,1.8,.22,1.8,'#685147');}
if(s.n==='Bäckerei'||s.n==='Zeitungskiosk'){for(let side of [-1,1])for(let i=0;i<12;i++){let xx=x-2.7+i*.45;poly([[xx,2.35,z+side*2.57],[xx+.45,2.35,z+side*2.57],[xx+.45,1.95,z+side*3.35],[xx,1.95,z+side*3.35]],i%2?'#e1d2b0':'#895747')}}
}
function tree(x,z){if(inWeimar()&&!safeTree(x,z))return;if(Math.hypot(x-px,z-pz)>85)return;let k=.85+.25*Math.sin(x*2+z);const base=terrain(x,z);box(x,base,z,.38,2.7*k,.38,'#806044');let c=roman?'#65844b':'#54884b';jewel(x,base+3.15*k,z,1.5*k,1.65*k,1.35*k,c,x);jewel(x-.85*k,base+2.8*k,z+.15,1.05*k,1.05*k,1.05*k,'#68964e',z);jewel(x+.78*k,base+3.05*k,z-.3,1.05*k,1.2*k,1.05*k,'#739b50',x+z)}
function lamp(x,z){box(x,0,z,.32,.25,.32,'#55534a');box(x,.25,z,.1,2.8,.1,'#343c37');box(x,3.02,z,.34,.45,.34,'#e5d6a5');box(x,3.48,z,.48,.12,.48,'#343c37');}
let sceneTime=0,lastDraw=false;
function shadow(x,z,w,d,dx=.7){
  const point=(u,v)=>[u,(romanRelief?terrain(u,v)-hillY(u,v):terrain(u,v))+.025,v];
  poly([point(x-w/2,z-d/2),point(x+w/2,z-d/2),point(x+w/2+dx,z+d/2+.5),point(x-w/2+dx,z+d/2+.5)],'#30291e38',.5);
}
function bench(x,z){shadow(x,z,2,.8);box(x-.7,0,z,.15,.65,.55,'#48433b');box(x+.7,0,z,.15,.65,.55,'#48433b');box(x,.62,z,1.9,.13,.65,'#846344');box(x,1.02,z-.3,1.9,.22,.12,'#846344');}
function barrel(x,z){shadow(x,z,.8,.8);box(x,0,z,.72,.92,.72,'#896443');for(let y of [.12,.72])box(x,y,z,.77,.09,.77,'#49463e');}
function citizen(x,z,cloth,walker){
  if(Math.hypot(x-px,z-pz)>62)return;
  const still=!walker;
  const {fx,fz}=walker?walkingPose(walker):{fx:0,fz:1};
  const frame=localFrame(x,z,fx,fz);
  const phase=walker?walker.walked/1.26:0;
  const stride=walker?Math.min(1,walker.speed/.46):0;
  const bob=.025*stride*(1-Math.cos(phase*4*Math.PI));
  const p=(u,y,v)=>frame(u,y+bob,v);
  const b=(...a)=>localBox(p,...a);
  const skin=still?'#c5a184':'#b68b73';
  shadow(x,z,.65,.5);
  for(const side of [-1,1]){
    const cycle=(phase+(side===1?.5:0))%1;
    const swing=Math.max(0,(cycle-.56)/.44);
    const foot=stride*(cycle<.56?.3528-1.26*cycle:-.3528*Math.cos(Math.PI*swing));
    const lift=.12*stride*Math.sin(Math.PI*swing);
    const knee=.48*foot+.70*lift;
    horseLink(frame,[side*.15,.86+bob,0],[side*.15,.47+lift*.5,knee],.207,'#45413c');
    horseLink(frame,[side*.15,.47+lift*.5,knee],[side*.15,.11+lift,foot],.167,'#45413c');
    localBox(frame,side*.15,.01+lift,foot+.075,.185,.12,.34,'#3f332e');
    horseLink(p,[side*.31,1.42,0],[side*.36,1.15,-foot*.43],.157,cloth);
    horseLink(p,[side*.36,1.15,-foot*.43],[side*.38,.93,.055-foot*.73],.14,cloth);
    b(side*.38,.84,.055-foot*.73,.11,.11,.14,skin);
  }
  horseVolume(p,0,1.12,0,.32,.49,.21,cloth);
  for(const side of [-1,1]){
    poly([p(side*.17,1.52,.17),p(side*.052,1.48,.24),p(side*.054,1.19,.222)],shade(cloth,1.30));
    for(let i=0;i<3;i++)b(side*.04,1.05+i*.13,.204,.023,.024,.024,'#b19b7c');
  }
  b(0,1.31,.203,.096,.20,.045,'#ece0c7');
  b(0,1.22,.229,.043,.25,.027,still?'#793e3f':'#584d4a');
  npcFace(p,1.57,.013,skin,still?'#635d51':'#534336');
  if(!still){
    b(0,1.91,.013,.46,.046,.43,'#5e5346');
    horseVolume(p,0,1.98,-.015,.198,.104,.177,shade(cloth,.83));
  }
}
function life(){for(let x of [-7,7])for(let z of [-20,20])bench(x,z);for(let x of [-15,15])for(let z of [-11,9]){barrel(x,z);box(x+.9,0,z,.8,.55,.7,'#a08358');}for(const walker of weimarWalkers){const {x,z}=walkingPose(walker);citizen(x,z,walker.cloth,walker);}drawWagon();}

function landscape(){weimarGroundPlane();for(let i=0;i<42;i++){let x=-39+Math.sin(i*7.13)*16,z=-22+Math.cos(i*3.77)*18;if(Math.abs(x+48)>4&&Math.abs(z+35)>4&&Math.hypot(x-px,z-pz)<48){shadow(x,z,2,2,2);tree(x,z)}}drawWeimarBanks();for(const z of weimarRoadZs)drawRiverBridge(z);}


function details(){
for(let x of [-10,10])for(let z of [-23,23]){shadow(x,z,2,2,1.5);box(x,0,z,2,.22,2,'#8e8170');box(x,.22,z,1.8,.45,1.8,'#a6987e');box(x,.67,z,1.45,.07,1.45,'#65563c');for(let i=0;i<5;i++){let a=i*2.4;box(x+Math.cos(a)*.5,.7,z+Math.sin(a)*.5,.12,.45,.12,'#587044');box(x+Math.cos(a)*.5,1.1,z+Math.sin(a)*.5,.23,.18,.23,i%2?'#b97555':'#d9b66d')}}
for(let x of [-5.8,5.8])for(let z=-28;z<28;z+=4)box(x,0,z,.28,.13,3.85,'#aaa293');
for(let x of [-25,25])for(let z of [-25,-12,0,25])shadow(x,z,2.4,2.3,2.8);
surfaceMaterial=-1;for(let i=0;i<5;i++){let t=sceneTime*.8+i*1.7,x=3+Math.sin(t)*2,z=8+Math.cos(t*1.3)*2;shadow(x,z,.24,.2,.1);box(x,.03,z,.19,.19,.31,'#777d80');box(x,.19,z+.12,.13,.14,.13,'#626b70');}
surfaceMaterial=0;for(let i=0;i<4;i++){let x=1.8+Math.sin(i*1.4+sceneTime*.1)*.35,z=-14.5+Math.cos(i)*.3,y=6.4+i*.48+(sceneTime*.35% .45);box(x,y,z,.35+i*.15,.22,.35+i*.15,'#a6a39a');}
}
function romanScene(){
  romanGroundOverlook();kBorder();if(pz<-15){kWood();kScenes()}
  romanRelief=true;try{gardenRome();romanNature();
  romanDailyLife();
  romanArchitecture();
  for(const site of romanSites){
    if(Math.hypot(site.x-px,site.z-pz)>105) continue;
    if(site.n!=='Gallisches Dorf' && site.n!=='Circus Maximus' && !site.kind) shadow(site.x,site.z,7,6,2);
    if(site===colosseumLesson||site===thermaeLesson)continue;
    if(site.n==='Limes')continue;
    if(site.n==='Circus Maximus') drawCircus();
    else if(site.kind==='person') drawCaesar(site);
    else romanStation(site);
  }
  romanWalkers();
  marchingLegion();
  tiber();riverQuarter();
  romanExpansion();romanSigns();}finally{romanRelief=false}
}
function nature(){for(let i=0;i<220;i++){let x=Math.sin(i*12.989+2)*61,z=Math.cos(i*7.137+1)*61;if(Math.hypot(x-px,z-pz)>24||Math.abs(x-32)<7||[12,42,-35].some(v=>Math.abs(z-v)<5)||[-48,-14,0,48].some(v=>Math.abs(x-v)<4)||sites.some(s=>Math.hypot(x-s.x,z-s.z)<7))continue;let c=roman?'#788348':'#527344';for(let j=0;j<4;j++){let a=j*1.57+i,h=.22+.14*Math.sin(i+j),u=x+Math.cos(a)*.25,v=z+Math.sin(a)*.25;poly([[u-.08,.025,v],[u+.08,.025,v],[u+Math.cos(a)*.16,h,v+Math.sin(a)*.16]],shade(c,.8+j*.12));}if(i%9===0){shadow(x,z,1.8,1.6,2);if(roman){box(x,0,z,.23,2.3,.23,'#796044');for(let j=0;j<3;j++){let y=1.6+j*1.1,r=.85-j*.18;for(let k=0;k<8;k++){let a=k*Math.PI/4,b=a+Math.PI/4;poly([[x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],[x,y+2,z]],shade('#48613c',.75+k*.065));}}}else tree(x,z);}}}
function aqueductPass(x,z){
  if(Math.abs(x+55.5)>=1.25||z>-31||z<-124)return true;
  return Math.abs(z+123-7*Math.round((z+123)/7))>1.03;
}
function romanArchitecture(){for(let x of [-23,-5,4]){let z=23;box(x,0,z,5,8,5,'#cda77c');for(let y of [2.4,4.7,6.8]){box(x,y,z,5.15,.13,5.15,'#e3c9a0');for(let a of [-1.4,1.4]){box(x+a,y+.25,z+2.55,.8,1.05,.1,'#584838');box(x+a,y+.17,z+2.62,1,.12,.25,'#b89970');}}box(x,8,z,5.5,.4,5.5,'#9b5539');shadow(x,z,5,5,3);}for(let x of [-20,-8])for(let z of [8,11]){box(x,0,z,.9,.3,.9,'#bba98b');box(x,.3,z,.48,3.4,.48,'#e4d6b7');box(x,3.7,z,.85,.25,.85,'#d0bfa1');}}
function draw(){const cam=cameraPose();projectedCamera={...cam,c:Math.cos(cam.p),s:Math.sin(cam.p),cy:Math.cos(yaw),sy:Math.sin(yaw)};paintSky();const accelerated=Boolean(gpu);surfaceMaterial=0;faces=[];markers=[];mesh.length=0;translucent.length=0;if(examMode){examScene()}else if(discoveryInside){discoveryInterior()}else if(hall){drawPortalHall();drawRift()}else if(egypt){nileScene()}else if(medieval){if(castleInside)medievalInterior();else medievalOutside()}else if(stone){if(cave)enlargedCave();else {updateIceAnimals();stoneScene();epochVeil()}}else if(roman){surfaceMaterial=1;if(colosseumInside)drawColosseumInside();else romanScene();surfaceMaterial=0}else{landscape();drawWeimarHorizon();nature();wildDecor();sites.forEach(s=>{shadow(s.x,s.z,s.kind?1:6,s.kind?1:5,2);s.kind?prop(s):s.n==='Rathaus'?weimarTownHall(s):house(s)});surfaceMaterial=-1;life();empireFigure();surfaceMaterial=0;details();drawWeimarRailway();drawBoulevard();if(!goldenReady())epochVeil();weimarBlocks.forEach(weimarBuilding);for(let x of [-25,25])for(let z of [-25,-12,0,25])tree(x,z);for(let x of [-19,19])for(let z of [-17,0,17])tree(x,z);for(let x of [-6,6])for(let z of [-10,0,10])lamp(x,z);}if(!hall&&!examMode){if(!discoveryInside&&!colosseumInside)discoveryExterior();}drawCompletionFlags();drawStageGates();drawFind547();drawWorldMarkers();if(!introActive&&!menuOrbit&&(!worldFinale?.entering||worldFinale.clock>.68)&&(!colosseumInside||cam.d>1.8)){shadow(px,pz,.8,.65,.45);surfaceMaterial=-1;drawTraveler();surfaceMaterial=0;}if(worldFinale)travelMist();if(!renderGPU()){if(accelerated){draw();return;}faces.sort((a,b)=>Number(b.ground)-Number(a.ground)||b.d-a.d);for(let f of faces){g.beginPath();f.p.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=f.col;g.fill();if(f.ground!==2){g.strokeStyle='#302b240d';g.stroke()}}}if(worldFinale)return;if(examMode)trailGlow();if(stone)driftingSnow();if(roman)kWeather();registerWorldMarkers();if(stone||inWeimar()&&!goldenReady())epochCaption();if(egypt&&!examMode&&!discoveryInside&&!introActive)nilLabels();if(hall){let vignette=g.createRadialGradient(W/2,H*.45,Math.min(W,H)*.18,W/2,H*.45,Math.max(W,H)*.72);vignette.addColorStop(0,'#e8bd6810');vignette.addColorStop(1,'#16130f65');g.fillStyle=vignette;g.fillRect(0,0,W,H);}if(hall&&(!instituteTime()||pz>-23))drawPortalPlaques();if(introActive||worldFinale)return;if(hall)drawHallRewardLabels();if(inWeimar())streetOverlay();else if(roman&&!examMode&&!colosseumInside&&!discoveryInside)romanChat();
  kHud();let near=nearest();
  const useButton=document.querySelector('#use');
  const label=near?.ferry?'Fähre nehmen':examMode&&examStep===examList.length?'Prüfung abschließen':near?.kind==='stage'?'Prüfungsportal':near?.kind==='talk'?'Ansprechen':'Untersuchen';
  if(useButton.textContent!==label)useButton.textContent=label;
  if(inWeimar()){
    const district=px>=66;
    const headingText=district?'Goldene Zwanziger · 1924–1929':'CHRONOS · 1918–1923 · 5.5.0';
    const hud=document.querySelector('#hud b');
    if(hud.textContent!==headingText)hud.textContent=headingText;
    const solved=goldenSites.filter(site=>writing['weimar:'+site.n]?.finished).length;
    const progress=(weimarMode==='folge'?'Folge · ':'Frei · ')+'Weimar '+republicRoute.slice(0,5).filter(stationFinished).length+'/5 · 1924–29 '+solved+'/4';
    const display=document.querySelector('#progress');
    if(display.textContent!==progress)display.textContent=progress;
    if(O.hidden)selectMusic('weimar',district?'Boulevard':'');
  }
  if(stone&&!hall&&!examMode){
   const i=ageOfX(px), t=document.querySelector('#hud b'),label=cave?'Altsteinzeit · Höhle':discoveryInside?'Forscherecke':timeChapters[i]+' · '+timeDates[i];
   if(t.textContent!==label)t.textContent=label;
  }
  document.querySelector('#hint').textContent=nilRide?'Überfahrt auf dem Nil':near?.ferry?near.n+' · Fähre nehmen':examMode?(examStep===examList.length?'Gehe durch das letzte Tor und tippe auf „Prüfung abschließen“.':'Gehe zum nächsten Tor und tippe auf „Untersuchen“.'):egypt&&!discoveryInside&&px>0&&pz<-46?(near?riverTitle(near)+' · Untersuchen':'Jahreszeitenweg · Norden ↑ · '+(pz<-119?'Achet':pz<-91?'Peret':pz<-63?'Schemu':'Weiter zum Schaduf')):near?.kind==='stage'?near.n+' · Untersuchen':near?.kind==='talk'?(conversation?.speaker===near&&conversation.until>sceneTime?(near.tips||directions[near.i])[near.tip]:near.n+' · Ansprechen'):routeBlock(near)?'Gesperrt · '+weimarGuide():near?'In Reichweite · Untersuchen':sceneTime<approachHintUntil?'Gehe näher an den markierten Ort und tippe erneut.':(kOutside()&&pz<-65?(inMarsh()?'Moor · Auf dem braunen Weg bist du schneller':px<-24?'Zurück zum Limes · Folge dem Weg nach Osten':pz>-115&&px>42?'Nach Süden zum Marschzug · Norden zurück zum Limes':'Westen · Grabung | Osten · Rückweg'):'')||(kOutside()&&pz<-58&&pz>=-65?(Math.abs(px-48)<3?'Kalkriese · Durch das Holztor nach Süden':px<48?'Kalkriese · Am Wall nach Osten':'Kalkriese · Am Wall nach Westen'):'')||(kOutside()&&pz>51?(pz>96?'Tiberviertel · Brückenbau im Westen, Speicher im Osten':'Zwei Brücken führen ins Tiberviertel'):'')||(inWeimar()&&!discoveryInside?weimarGuide():examHint())||(stone&&!hall&&!discoveryInside&&!cave?(px<66?'Altsteinzeit · Hauptstationen und Prüfungspfad':px<132?'Jungsteinzeit · Hauptstationen und Prüfungspfad':px>198?'Helle Pfeile führen hinaus · Hauptstation im Osten':px>154?'Bergwerk im Osten · Folge dem Weg':'Nach Westen zurück zum Dorf'):'')||(hall?'Gehe zu einem Zeitportal.':'Erkunde Gebäude, Personen und Gegenstände.');drawMinimap();}
function drawMinimap(){
  const size=127*1.2,left=10,top=10,center=size/2;
  if(examMode){g.save();pathMap(left,top,size);g.restore();return}
  const walkingTime=stone&&!hall&&!cave&&!discoveryInside&&!examMode;
  const scale=egypt&&!discoveryInside?.68:walkingTime?(px>198?2:1):inWeimar()?.615:(hall?2:medieval&&!castleInside&&!discoveryInside?.40:.67)*1.3*1.2;
  const kShift=egypt&&!discoveryInside?51:kOutside()?Math.max(-124,Math.min(113,22-pz)):0;const x=value=>left+center+(value-(walkingTime?px>198?224:Math.max(0,Math.min(184,px)):inWeimar()?51:0))*scale, y=value=>top+center-(value+kShift)*scale;
  g.save();
  g.beginPath();g.rect(left,top,size,size);g.clip();
  g.fillStyle='#24342cea';g.fillRect(left,top,size,size);
  if(egypt&&!discoveryInside){nileMap(x,y);g.save();g.fillStyle='#063c49';g.font='bold 17px sans-serif';g.textAlign='center';for(let z of [-23,24]){g.fillRect(x(0)-9,y(z)-7,18,14);g.fillStyle='#ffda89';g.fillText('↔',x(0),y(z)+5);g.fillStyle='#063c49'}g.restore()}if(medieval&&!castleInside){g.fillStyle='#78a6b8';g.fillRect(left,y(28)-2,size,5);}
  
  if(roman&&!colosseumInside&&!examMode&&!discoveryInside){romeMap(x,y);kMap(x,y);riverMap(x,y);}if(inWeimar()){streetMap(x,y);if(!goldenReady())epochMap(x,y)}if(walkingTime){timeMap(x,y);epochMap(x,y)}
  for(const s of (interactiveSites())){
    if(s.kind==='talk'){
      g.fillStyle='#f9eee2';g.beginPath();g.arc(x(s.x),y(s.z),1.7,0,Math.PI*2);g.fill();continue;
    }
    if(s.z===railZ&&s.kind==='world-info')continue;
    const lesson=mappedLesson(s);
    const complete=!hall&&!!writing[era()+':'+lesson.n]?.finished;
    const u=x(s.x),v=y(s.z);
    g.save();g.translate(u,v);
    if(complete){
      g.fillStyle='#39ef93';g.strokeStyle='#082f26';g.lineWidth=1.5;
      g.beginPath();g.arc(0,0,6,0,Math.PI*2);g.fill();g.stroke();
      g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-3,0);g.lineTo(-1,2.4);g.lineTo(3,-2.5);g.stroke();
    }else if(isResearchMarker(s)){
      g.rotate(Math.PI/4);g.fillStyle='#ca91ff';g.fillRect(-4,-4,8,8);
      g.strokeStyle='#f7eaff';g.lineWidth=1.2;g.strokeRect(-4,-4,8,8);
    }else if(!hall&&!lesson.kind){
      g.rotate(Math.PI/4);g.fillStyle='#ffbd36';g.fillRect(-4,-4,8,8);
      g.strokeStyle='#52360c';g.lineWidth=1.3;g.strokeRect(-4,-4,8,8);
    }else{
      g.fillStyle=s.kind==='bonus'?'#ff9bdf':s.kind==='district'?'#78edff':hall?'#e9af42':'#fff5bd';
      const r=s.kind==='animal'?2.2:3.5;g.fillRect(-r,-r,r*2,r*2);
    }
    g.restore();
  }
  if(inWeimar()&&!discoveryInside)for(const s of republicRoute)numberSeal(x(s.x),y(s.z)-(s===townHall&&fixedStationsComplete("weimar")?15:0),routeNumber(s),6.3,stationFinished(s));
  stageSymbols(x,y,left,top,size);
  g.fillStyle='#fff4db';g.font='12px system-ui';g.textAlign='center';g.fillText('N',left+center,top+14);
  const keepInside=(value,start)=>Math.max(start+10,Math.min(start+size-10,value));
  g.translate(keepInside(x(px),left),keepInside(y(pz),top));
  g.rotate(heading);
  g.beginPath();
  g.moveTo(0,-8);g.lineTo(5.5,6);g.lineTo(0,3.8);g.lineTo(-5.5,6);g.closePath();
  g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#24342c';g.stroke();g.fill();
  g.restore();
}
function interactiveSites(){
  const accessible=[...worldInteractiveSites()];const find=activeFind547();if(find)accessible.push(find);if(inWeimar()&&!discoveryInside&&!goldenReady())return accessible.filter(s=>!(s.x>=66));
  return stageOutside()?accessible.filter(s=>s.x<epochLimit()):accessible;
}
function worldInteractiveSites(){if(egypt)return discoveryInteractive([...sites,...nilExtras]);
  if(medieval) return castleInside?[...medievalInteriorSites,...castleFinds]:discoveryInteractive(accessibleMedievalSites);
  if(colosseumInside) return colosseumInteriorSites;
  if(cave) return caveRoom==='shelter'?shelterSites:caveSites;
  if(roman)return discoveryInteractive(sites.filter(site=>site!==colosseumLesson).concat(colosseumDoor,romanFinds,romeSpeakers(),kalkLessons,riverLessons));
  if(!hall&&!stone)return discoveryInteractive([...sites,...weimarTrainSites(),...nearbySpeakers(),empireEcho]);
  return discoveryInteractive(stone&&!hall?[...sites,...iceAnimals,...stoneDiscoveries,...timeExtras,...(awards.stone?[huntingParty]:[])]:sites);
}
function interactDistance(site){if(site.ferry)return 8.6;
  if(site.n==='Ein kleiner Speicher')return 4.2;
  if(site.kalk)return 5.8;if(site.n==='Limes')return 5.3;
  if(site===mineLesson)return 4.25;
  if(site===fieldLessons[0])return 4.6;
  if(site.kind==='talk')return 3.2;
  if(site.kind==='district')return 6.6;
  return site.kind==='discovery-door'?4.5:site.n==='Gallisches Dorf'?3.1:site.kind==='world-info'&&site.z===railZ?8.5:site.kind==='animal'?4:site===caveDailyLife?3.5:site.kind?3:6;
}
function moveTraveler(dx,dz){
  const nx = px+dx, nz = pz+dz;if(egypt&&!discoveryInside&&!examMode){if(nilPass(nx,pz))px=nx;if(nilPass(px,nz))pz=nz;return;}
  if(colosseumInside&&!examMode){if(colosseumInteriorPass(nx,nz)){px=nx;pz=nz;}return;}
  if(examMode){px=Math.max(-2.5,Math.min(2.5,nx));pz=Math.max(0,Math.min(examStep*6+(examStep===examList.length?3.9:4.05),openedGates.has(examStep-1)&&sceneTime-openedGates.get(examStep-1)<.47?Math.max(pz,examStep*6-1.95):Infinity,nz));}else if(discoveryInside){if(discoveryPass(nx,nz)){px=nx;pz=nz;}}else if((Math.abs(nx)<(hall?22:medieval?medievalBoundary:66)||(stone&&!hall&&!cave&&nx>=66&&nx<254)||(inWeimar()&&inExtension(nx,nz)))&&Math.abs(nz)<(hall?22:medieval?medievalBoundary:stone&&nx>=66&&nx<198?74:roman?(nz<0?144:160):66)&&(hall||stone||roman||medieval||Math.abs(nx-32)>3||Math.abs(nz-12)<3||Math.abs(nz-42)<3||Math.abs(nz+35)<3)&&(!hall||hallPass(nx,nz))&&(!stone||stonePass(nx,nz))&&(stone||medieval||!sites.some(s=>s.n!=='Limes'&&s.n!=='Gallisches Dorf'&&s.n!=='Circus Maximus'&&s!==colosseumLesson&&s!==thermaeLesson&&Math.abs(nx-s.x)<(s.kind?.65:3.45)&&Math.abs(nz-s.z)<(s.kind?.65:2.95)))&&(!roman||(riverPass(nx,nz)&&kPass(nx,nz)&&villagePass(nx,nz)&&arenaPass(nx,nz)&&aqueductPass(nx,nz)&&romanExpansionPass(nx,nz)))&&(hall||roman||stone||medieval||weimarPass(nx,nz))&&(!medieval||medievalPass(nx,nz))&&discoveryPass(nx,nz)){px=nx;pz=nz;}
}
function nearest(){if(examMode)return null;const portalHere=stageGates().find(s=>Math.hypot(s.x-px,s.z-pz)<(s===republicGate?2.45:3.8));if(portalHere)return portalHere;return interactiveSites().filter(s=>Math.hypot(s.x-px,s.z-pz)<interactDistance(s)).sort((a,b)=>Math.hypot(a.x-px,a.z-pz)-Math.hypot(b.x-px,b.z-pz))[0]}function loop(t){
  requestAnimationFrame(loop);
  advanceGame(t);
}
function advanceGame(t){kAudio();if(nilRide){const dt=Math.min(.12,Math.max(0,(t-last)/1000))||.016;last=t;sceneTime+=dt;nilStep(dt);draw();return;}if(worldFinale){travelFrame(t);return;}if(introActive){advanceIntro(t);return;}

if(menuOrbit&&!O.hidden){
  if(t-menuLast<32){return;}
  sceneTime+=last?Math.min(.05,(t-last)/1000):0;last=t;
  if(!hallMotionReduced)yaw+=.052*Math.min(.05,Math.max(0,t-menuLast)/1000);
  menuLast=t;draw();return;
}
let dt=Math.min((t-last)/1000,.05)||0;last=t;if(O.hidden){const oldX=px,oldZ=pz;sceneTime+=dt;wildAudio(dt);advanceRift(dt);if(roman&&!colosseumInside&&!examMode&&!discoveryInside)updateRomanPeople(dt);if(stone&&!cave&&!discoveryInside&&!examMode)updateIceAnimals(dt);if(stone&&!hall&&!discoveryInside&&!examMode&&!cave&&px>20&&px<206)herdStep(dt);if(inWeimar()){updateWagon(dt);updateWeimarWalkers(dt);updateWeimarTrain(dt);}yaw+=travelerAxes.lookX*(!!keys.e-!!keys.q)*dt*1.5;let a=travelerAxes.moveX*(jx+!!keys.d-!!keys.a),b=travelerAxes.moveY*(jy+!!keys.w-!!keys.s);let mag=Math.hypot(a,b);if(mag>1){a/=mag;b/=mag}if(mag>.04){let target=yaw+Math.atan2(a,b);let delta=Math.atan2(Math.sin(target-heading),Math.cos(target-heading));heading+=delta*Math.min(1,dt*14)}const pace = runMode ? 1.65 : 1;
const speed = inMarsh()?2.2:5.2*pace;
const dx = (a*Math.cos(yaw)+b*Math.sin(yaw))*dt*speed;
const dz = (-a*Math.sin(yaw)+b*Math.cos(yaw))*dt*speed;
// Keep collision steps at most as long as a full walking frame.
const steps = Math.max(1,Math.ceil(Math.hypot(dx,dz)/.261));
for(let step=0;step<steps;step++) moveTraveler(dx/steps,dz/steps);
const traveled=Math.hypot(px-oldX,pz-oldZ);
 const moving=Math.min(1,traveled/(dt*speed||1));
 const follow=1-Math.exp(-dt*11);
 gait+=(moving-gait)*follow;
 if(moving<.03) restTime+=dt;
 else if(gait>.97) restTime=0;
 runBlend+=((runMode&&!inMarsh()?1:0)-runBlend)*(1-Math.exp(-dt*7));
 const turn=Math.atan2(Math.sin(yaw-heading),Math.cos(yaw-heading));
 neckTurn+=(Math.max(-.48,Math.min(.48,turn))*(moving>.04?.48:1)-neckTurn)*(1-Math.exp(-dt*5));
 if(traveled>0)walk=(walk+dt*movementFor(travelers[travelerId])[4]*(6.65+3.45*runBlend)*Math.sqrt(moving)*(inMarsh()?.79:1))%(2*Math.PI);
 }else gait=0;if(O.hidden||!lastDraw){draw();lastDraw=true}}
function illustration(s){if(roman||stone)return `<div style="background:#e5d0a6;color:#633d2b;padding:20px;text-align:center;border-radius:12px"><div style="font-size:70px;animation:float 3s ease-in-out infinite">${s.icon}</div><b>${s.n}</b><p>Symbolische Illustration</p></div>`;let i=weimarSites.indexOf(s), symbols=['🏛️','🚂','📰','🗳️','🍞'];return `<div style="background:#e2d4b8;color:#40382b;padding:18px;text-align:center;border-radius:10px"><div style="font-size:64px;animation:float 3s ease-in-out infinite">${symbols[i]||'📜'}</div><b>${s.n}</b><div style="font-size:12px">Animierter symbolischer Bildimpuls · keine Originalquelle</div></div>`}function studyIllustration(panel){
 const h=panel.querySelector('h2');if(!h)return;
 const name=h.textContent.trim();
 const parts={
 stein:'M19 87H81V76H68V24Q68 6 50 6Q32 6 32 24V76H19ZM32 76H68M40 30H60M42 42V54M50 42V54M58 42V54',
 hund:'M7 25L21 42L63 41L67 14L78 25L94 31L89 40L77 43L68 62L69 85H60L55 61H32L24 86H15L20 57Z',
 schaf:'M18 60Q2 54 13 40Q8 22 28 24Q39 9 50 24Q64 12 70 29Q89 15 92 44L79 54L69 48L65 67V86H57L53 64Q41 76 32 64L28 86H20ZM69 29L69 48',
 ziege:'M18 48L61 45L70 30Q68 11 56 10Q73 8 79 30L93 39L86 46L86 57L78 47L66 60L64 86H57L54 61H31L24 86H16L21 57L9 35Z',
 schwein:'M16 44Q31 16 70 33L78 20L82 39L95 45V55L78 58L70 80H62L60 66Q45 73 33 67L27 80H20L21 62Q9 59 16 44C0 47 5 26 12 34Q18 40 6 40',
 tor:'M17 86V24H36V42H64V24H83V86H60V65Q50 45 40 65V86Z M14 24L26 6L39 24Z M61 24L74 6L86 24Z M25 37V48M74 37V48',
 markt:'M19 48V84H81V48M12 43L25 20H75L88 43Q80 57 70 43Q60 57 50 43Q40 57 30 43Q20 57 12 43ZM19 64H81M36 21L30 43M50 21V43M64 21L70 43',
 amboss:'M9 49H88V61H67L61 74L77 86H28L40 74L35 61Q17 61 9 49ZM48 17L78 7L83 22L53 32ZM58 29L63 43',
 brief:'M8 24H92V78H8ZM8 24L50 56L92 24M8 78L38 47M92 78L62 47',
 rolle:'M25 14H83Q95 14 92 30H77V79Q77 90 65 90H18Q5 90 8 74H21V25Q21 14 25 14ZM21 74H56Q53 88 65 90M32 31H65M32 44H65M32 57H55',
 buch:'M50 28Q33 12 8 18V76Q34 70 50 85Q67 70 92 76V18Q67 12 50 28V85M18 33L38 38M18 46L38 51M62 38L82 33M62 51L82 46',
 korn:'M50 90V18M50 73Q20 70 18 47Q47 47 50 73M50 57Q83 56 85 32Q53 34 50 57M50 42Q22 40 21 17Q48 20 50 42M50 30Q44 19 50 6Q62 17 50 30',
 waage:'M15 31L50 20L85 31M50 12V84M31 84H69M15 31L2 60H30ZM2 60Q15 84 30 60M85 31L71 60H99ZM71 60Q85 84 99 60',
 sakral:'M19 87V34L32 14L45 34V51L62 35L85 56V87ZM32 15V3M26 8H38M26 48H37V63H26ZM56 87V70Q65 57 74 70V87',
 krone:'M16 25L37 45L50 13L63 45L84 25L76 76H24ZM23 64H77M44 52L50 42L56 52L50 60Z',
 burg:'M8 83V30H17V38H26V30H35V54H65V30H74V38H83V30H92V83ZM40 83V66Q50 54 60 66V83M45 51V8L69 16L45 25',
 wurf:'M9 86H90M20 86L50 45L76 86M17 12L84 73M70 62V79H90V62ZM17 12V36L27 40L17 43',
 ballot:'M10 46H90V86H10ZM32 46L19 17L60 5L74 46ZM36 24L49 32L58 16M30 59H70',
 zug:'M5 69V48H21V23H15V16H37V23H32V48H54V20H49V14H90V20H84V69ZM63 28H76V45H63ZM14 76A10 10 0 1 0 34 76A10 10 0 1 0 14 76M53 74A13 13 0 1 0 79 74A13 13 0 1 0 53 74M24 76L66 74',
 koffer:'M10 31H90V83H10ZM35 31V18H65V31M25 31V83M75 31V83M10 51H90M43 47H57V59H43Z',
 blatt:'M15 10H85V90H15ZM25 21H75V33H25ZM25 45H46V67H25ZM55 45H75M55 56H75M55 67H75M25 78H75',
 geld:'M7 25H93V77H7ZM16 36H84V66H16ZM35 51A15 15 0 1 0 65 51A15 15 0 1 0 35 51',
 kino:'M12 18H88V82H12ZM12 30H88M12 70H88M43 38L65 50L43 62ZM30 18V30M50 18V30M70 18V30M30 70V82M50 70V82M70 70V82',
 kurs:'M15 12V83H91M24 27L41 40L54 32L83 69M64 67L83 69L80 50',
 radio:'M13 85V42Q14 8 50 8Q86 8 87 42V85ZM26 56V40Q50 5 74 40V56ZM38 30V56M50 25V56M62 30V56M26 70H73',
 amt:'M6 32L50 8L94 32ZM11 35H89M20 35V78H30V35M45 35V78H55V35M70 35V78H80V35M10 79H90V88H10Z',
 stopp:'M50 6L94 86H6ZM50 34V55M47 66H53V72H47Z',
 karte:'M6 24H94V42Q78 50 94 58V76H6V58Q22 50 6 42ZM64 24V76M29 40H51M29 55H51',
 glas:'M13 12H76V23H60Q57 33 72 45Q89 61 50 91Q10 61 27 45Q41 33 38 23H24V12M34 30Q1 20 25 53M65 30Q98 20 75 53M29 62H70',
 bogen:'M6 80V22H94V80H80V60Q75 26 56 60V80H44V60Q25 26 19 60V80ZM6 32H94',
 licht:'M8 65H92Q84 86 43 86Q23 85 8 65ZM65 55Q50 43 75 9Q96 48 65 55ZM65 55L59 65',
 aufzug:'M16 88V12H84V88M9 88H91M26 64H74V73H26ZM26 64L50 26L74 64M50 12V26M50 26L87 26V56',
 abdruck:'M28 66Q50 27 72 66Q92 96 50 82Q7 96 28 66ZM9 39a9 12 0 1 0 18 0a9 12 0 1 0 -18 0M33 25a8 13 0 1 0 16 0a8 13 0 1 0 -16 0M56 25a8 13 0 1 0 16 0a8 13 0 1 0 -16 0M77 40a8 12 0 1 0 16 0a8 12 0 1 0 -16 0',
 fels:'M6 67L21 23L61 12L94 55L75 83L34 89ZM21 23L42 45L61 12M42 45L34 89M42 45L94 55',
 geweih:'M50 88Q32 37 10 27L7 9M24 39L25 12M40 64L45 30M50 88Q68 37 90 27L93 9M76 39L75 12M60 64L55 30',
 haus:'M4 48L30 16L74 25L96 59L51 54L30 16M10 44V80L50 85L90 81V59M50 54V85M21 81V56H35V82',
 zelt:'M11 83L60 7M87 83L40 7M50 22L89 83H11ZM34 83L50 50L66 83',
 web:'M15 91V10H85V91M28 11V70L21 84H35L28 70M50 11V70L43 84H57L50 70M72 11V70L65 84H79L72 70M16 22H85M16 32H85M16 42H85M16 52H85',
 fell:'M18 8Q50 34 82 8L91 27Q58 50 91 73L82 92Q50 66 18 92L9 73Q42 50 9 27Z',
 schuh:'M22 13H60V47Q62 59 84 60L91 80H18ZM16 13H65V28H16ZM22 40L58 51M22 51L58 40M19 70H86',
 ring:'M13 50A37 37 0 1 0 87 50A37 37 0 1 0 13 50M24 50A26 26 0 1 1 76 50A26 26 0 1 1 24 50'
 };
 const cards=[
 ['Römischer Meilenstein','stein','Wegmarke mit Inschrift'],['Hund','hund','Ein Begleiter des Menschen'],['Schaf','schaf','Haustier mit dichtem Fell'],['Ziege','ziege','Achte auf Hörner und Bart.'],['Schwein','schwein','Kennzeichen des Hausschweins'],
 ['Marktplatz','korn waage glas','Getreide und Töpferwaren auf dem Markt'],
 ['Werkstatt und Zunft','amboss rolle','Welche Regeln galten für Handwerker?'],
 ['Rathaus und Bürgerschaft','amt rolle','Wer durfte in der Stadt mitentscheiden?'],
 ['Kloster und Klerus','sakral buch korn','Beten, Lesen und Arbeiten im Kloster'],
 ['Burgsaal und Lehnswesen','krone rolle burg','Herrschaft, Treue und Lehen'],
 ['Burgvorfeld und Belagerung','wurf burg','Eine Blide schleudert Steine gegen eine Befestigung.'],
 ['Wandteppich','web burg','Gewebte Bilder erzählen vom Leben auf der Burg.'],
 ['Rathaus','ballot amt','Wahlen und politische Mitbestimmung'],
 ['Bahnhof','zug koffer','Heimkehr nach dem Krieg'],
 ['Zeitungskiosk','blatt rolle','Nachrichten und Meinungen unterscheiden'],
 ['Versammlungshaus','amt stopp','Gefahren für die junge Demokratie'],
 ['Litfaßsäule','blatt ballot','Plakate werben um Stimmen.'],
 ['Reisekoffer','koffer zug','Was erwartet die Heimkehrer?'],
 ['Zeitungsständer','blatt stopp','Politische Gewalt in den Nachrichten'],
 ['Marsch auf','amt stopp','Angriff auf die Demokratie in München 1923'],
 ['Bank ·','geld amt','Kredite für den Wiederaufbau'],
 ['Postamt ·','brief rolle','Wie gelingt die Verständigung zwischen Staaten?'],
 ['Lichtspielhaus','karte kino','Kinobesuch als Freizeitvergnügen'],
 ['Café ·','kurs geld','Wie wirkt sich der Börsenkrach auf das Leben aus?'],
 ['Die vergessene','karte zug','Eine Fahrkarte als Spur'],
 ['Lohnumschlag','brief geld','Was ist der Lohn am Abend noch wert?'],
 ['Das Radio','radio','Nachrichten und Unterhaltung zu Hause'],
 ['Personenwagen','zug koffer','Soldaten kehren nach Hause zurück.'],['Dampflokomotive','zug','Dampf treibt die Räder an.'],
 ['Wasserverteiler','bogen','Wasser überquert ein Tal.'],['Amphoren','glas glas','Transportgefäße aus Ton'],['Waren am Limes','fell glas','Felle und Keramik als Handelswaren'],['Bühnenaufzug','aufzug','Seile heben die Plattform.'],['Öllämpchen','licht','Docht und Öl als Lichtquelle'],
 ['Ockerspur','fels','Farbstoff aus Gestein'],['Trittsiegel','abdruck','Eine Pfote hinterlässt Spuren.'],['Abgeschliffene','fels','Wasser schleift scharfe Kanten ab.'],['Geweih','geweih','Rohstoff für Werkzeuge'],['Spuren im Stall','haus','Wo im Haus standen Tiere?'],['Wie zieht','haus','Wie gelangt der Rauch ins Freie?'],['Schwarze Erde','licht korn','Brandspuren im Ackerboden'],['Gewichte','web','Gewichte spannen die Fäden.'],['Ein kleiner Speicher','korn haus','Trockenes Korn als Vorrat'],['Ein Ring','ring','Schmuck aus Metall'],['Der Grabhügel','fels','Steine als Teil eines Grabes'],['Das Fellgestell','fell','Eine aufgespannte Tierhaut'],['Kupferkies','fels','Wie erkennt man Erz?'],['Licht im Berg','licht','Licht für die Arbeit im Dunkeln'],['Warme Fellstiefel','schuh','Schutz vor Kälte'],['Ein Fell','fell','Schutz vor Wind'],['Wie wächst','zelt zelt','Ein Lager aus Tierhäuten'],['Ein Dorf','haus haus','Aus Einzelhäusern entsteht ein Dorf.'],['Vom Erz','fels licht amboss','Erz, Hitze und Verarbeitung']
 ];
 const c=cards.find(a=>name.startsWith(a[0]));
 if(!c||panel.querySelector('img,svg,canvas'))return;
 const keys=c[1].split(' ');
 const icons=keys.map((k,i)=>{const x=240+156*(i-(keys.length-1)/2);return '<g transform="translate('+x+' 78)"><circle r="65" fill="'+['#e4b46e','#aac5bb','#daa18a'][i]+'"/><path transform="translate(-50 -50)" d="'+parts[k]+'" fill="#fff1d2" fill-rule="evenodd" stroke="#483329" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>'}).join('');
 h.insertAdjacentHTML('afterend','<figure style="margin:12px 0;background:#f1e4ce;border-radius:12px;padding:8px;text-align:center"><svg role="img" aria-label="'+esc(c[2])+'" viewBox="0 0 480 156" style="width:100%;max-height:172px">'+icons+'</svg><figcaption>Symbolbild · '+esc(c[2])+'</figcaption></figure>');
}

// Learning panels on iPad: handle a tap even if WebKit drops its mouse click.
(()=>{
 const exit=document.createElement('button');
 exit.type='button';exit.id='lessonExit';exit.textContent='×  Zurück zur Welt';
 exit.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:max(5px,env(safe-area-inset-top));z-index:20;min-height:44px;width:auto;padding:8px 18px;font:bold 16px system-ui;color:white;background:#164d49;border:2px solid #ffd587;border-radius:16px;touch-action:manipulation';
 exit.hidden=true;O.append(exit);
 const isStudy=()=>!!P.querySelector('#writingTasks,#discoveryWriting');
 const sync=()=>{exit.hidden=O.hidden||!isStudy()};
 new MutationObserver(sync).observe(O,{childList:true,attributes:true,attributeFilter:['hidden']});
 exit.onclick=()=>{document.activeElement?.blur();closePanel(false)};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!O.hidden&&isStudy())exit.click()});
 let tap=null,lastHit=null;
 function start(e,t,id){
  const button=e.target.closest?.('button');
  if(!button||button.disabled||!O.contains(button)||!isStudy())return;
  tap={button,id,x:t.clientX,y:t.clientY,top:P.scrollTop,at:performance.now()};
 }
 function drag(t){if(tap&&Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>13)tap=null}
 function stop(e,t,id){
  drag(t);const a=tap;
  if(!a||a.id!==id)return;
  tap=null;
  if(!a.button.isConnected||a.button.disabled||O.hidden||Math.abs(P.scrollTop-a.top)>7||performance.now()-a.at>800)return;
  if(e.cancelable)e.preventDefault();
  lastHit={button:a.button,at:performance.now()};
  a.button.click();
 }
 document.addEventListener('click',e=>{
  if(e.isTrusted&&e.detail>0&&lastHit&&lastHit.button.contains(e.target)&&performance.now()-lastHit.at<450){e.stopImmediatePropagation();e.preventDefault()}
 },true);
 const opt={capture:true,passive:true};
 O.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){tap=null;if(e.isPrimary)start(e,e,e.pointerId)}},opt);
 O.addEventListener('pointermove',e=>{if(tap?.id===e.pointerId)drag(e)},opt);
 O.addEventListener('pointerup',e=>{if(tap?.id===e.pointerId)stop(e,e,e.pointerId)},true);
 O.addEventListener('pointercancel',e=>{if(tap?.id===e.pointerId)tap=null},opt);
 O.addEventListener('touchstart',e=>{tap=null;if(e.touches.length===1)start(e,e.touches[0],'touch')},opt);
 O.addEventListener('touchmove',e=>{if(e.touches.length!==1)tap=null;else drag(e.touches[0])},opt);
 O.addEventListener('touchcancel',()=>tap=null,opt);
 O.addEventListener('touchend',e=>{if(tap?.id==='touch'&&!e.touches.length&&e.changedTouches.length)stop(e,e.changedTouches[0],'touch')},{capture:true,passive:false});
})();

function show(html){
  resetMovement();
  // A new scroll container discards the previous panel's momentum and scroll state.
  const next=P.cloneNode(false);
  next.innerHTML=html;
  studyIllustration(next);
  next.tabIndex=-1;
  P.replaceWith(next);
  P=next;
  O.hidden=false;
  P.focus({preventScroll:true});
  P.scrollTop=0;
}function closePanel(allowFinale=true){if(menuOrbit){menuOrbit=false;px=0;pz=-7;yaw=heading=0;resetCamera();last=0;}resetMovement();document.querySelector('#outfit547').hidden=!hall;O.hidden=true;selectMusic(hall?'hall':era(),inWeimar()&&px>=66?'Boulevard':'');}function oldOpenSite(s){if(s.caveAction){s.caveAction();return;}if(stone&&!cave&&s.n==='Das alltägliche Leben'){enterCave();return;}if(!hall&&!s.kind){visited.add(s.n);if(visited.size===count())document.querySelector('#progress').textContent=(roman?'🏆 Romanus – alle Lernorte besucht!':'🏆 Zeitforscher – alle Lernorte besucht!');}if(s.kind){explored.add(s.n);show(`<h2>${s.n} · ${s.year}</h2><p>${s.text}</p><p>${s.background||'Didaktische Nachbildung.'}</p><h3>Schreibmission</h3><p><b>${s.task}</b></p><button id="back">Weiter erkunden</button>`);document.querySelector('#back').onclick=closePanel;return;}if(hall){
  const open=portalIsOpen(s);
  show(`<h2>${esc(s.n)}</h2><p>${open?'Historische Welt mit Lernorten und Schreibaufträgen.':weimarClassMode?'Dieses Portal ist für diese Unterrichtsrunde gesperrt. Du kannst die Weimarer Republik erkunden.':'Dieses Zeitportal ist noch verschlossen.'}</p>${open?'<button id="enter">Zeitportal betreten</button>':''}<button id="back">Zurück zur Halle</button>`);
  document.querySelector('#back').onclick=closePanel;
  if(open)document.querySelector('#enter').onclick=()=>{
  switchWorld(false,s.n==='Römisches Reich',s.n==='Die Steinzeit',s.n==='Mittelalter',s.n==='Altes Ägypten');
  beginIntro(era());
};return;}show(`<h2>${s.n} · ${s.year}</h2>${illustration(s)}<p>${s.text}</p><h3>Historischer Hintergrund</h3><p>${s.extra[0]}</p><div class="source"><b>Lernmaterial</b><p>${s.material}</p>${s.extra[1]}</div><p><b>${s.q}</b></p><div id="answers"></div><p id="feedback" aria-live="polite"></p>${visited.size===count()?'<p class="good">🏆 Achievement: Zeitforscher – alle Lernorte besucht!</p>':''}<h3>Schreibmission – Geschichtsheft</h3><p>Notiere Datum und Überschrift. Bearbeite die Aufgaben in ganzen Sätzen.</p><ol>${s.extra[2].map(t=>`<li><b>${t}</b></li>`).join('')}</ol><p><b>Zusatz:</b> ${s.task}</p><button id="back">Zurück zur Welt</button>`);s.a.forEach((a,i)=>{let b=document.createElement('button');b.textContent=a;b.onclick=()=>{b.className=i===s.correct?'good':'bad';document.querySelector('#feedback').textContent=i===s.correct?'Richtig! Wissensfrage gelöst. Bearbeite nun die Schreibmission im Heft.':'Noch nicht richtig. Lies den Text erneut.';if(i===s.correct){done.add(s.n);document.querySelector('#progress').textContent=(visited.size===count()?'🏆 Zeitforscher · ':'')+'Gelöst: '+done.size+' / '+count();}};document.querySelector('#answers').append(b)});document.querySelector('#back').onclick=closePanel}
let approachHintUntil=0;
function confirmHallReturn(){
 if(hall||introActive||!O.hidden||worldFinale)return;
 show('<h2>Zurück in die Halle?</h2><p>Du verlässt diese Welt. Deine bisherigen Antworten bleiben im laufenden Spiel erhalten.</p><button id="stayHere">Hier weiterspielen</button> <button id="goToHall">Ja, zur Halle</button>');
 document.querySelector('#stayHere').onclick=()=>closePanel(false);
 document.querySelector('#goToHall').onclick=startTrip;
}
function use(){if(nilRide||introActive||worldFinale||!O.hidden)return;if(examMode){examQuestion();return;}let s=nearest();if(s)openSite(s);else approachHintUntil=sceneTime+3}document.querySelector('#use').onclick=use;document.querySelector('#returnHall').onclick=confirmHallReturn;document.querySelector('#journal').onclick=()=>{if(roman||stone){show('<h2>Forschertagebuch · Zeitreise</h2><p>'+done.size+' / '+sites.length+' gelöst · '+visited.size+' / '+sites.length+' besucht</p>'+sites.map(s=>'<p>'+(done.has(s.n)?'✓':'○')+' '+s.n+'</p>').join('')+'<button id="back">Weiter</button>');document.querySelector('#back').onclick=closePanel;return;}if(hall){show('<h2>Forschertagebuch</h2><p>Weimarer Republik: '+done.size+' / 5 Wissensfragen gelöst.</p><button id="back">Zurück</button>');document.querySelector('#back').onclick=closePanel;return;}show('<h2>Forschertagebuch</h2>'+districtJournal()+'<p>'+done.size+' von 5 Lernorten mit gelöster Wissensfrage.</p>'+sites.filter(s=>!s.kind).map(s=>'<p>'+(done.has(s.n)?'✓':'○')+' '+s.n+' – '+s.year+'</p>').join('')+'<h3>Fundstücke und Begegnungen</h3><p>'+explored.size+' / '+discoveries.length+'</p>'+discoveries.map(s=>'<p>'+(explored.has(s.n)?'✓':'○')+' '+s.n+'</p>').join('')+(done.size===count()?'<p><b>Alle Wissensfragen gelöst!</b> Beurteile im Heft: Welche Krise war deiner Meinung nach besonders gefährlich für die junge Republik? Begründe.</p>':'')+'<button id="back">Weiter erkunden</button>');document.querySelector('#back').onclick=closePanel};const pad = document.querySelector('#pad'), stick = document.querySelector('#stick');
const cross = document.querySelector('#cross'), touchMode = document.querySelector('#touchMode');
const controlLayer=document.querySelector('#gameControls');
try{controlLayer.classList.toggle('mirror',localStorage.getItem('chronos-mirror')==='true');}catch{}
const foldButton=document.querySelector('#foldActions');
const actionTray=document.querySelector('#actions');
const fitTray=()=>controlLayer.style.setProperty('--aw',actionTray.offsetWidth+'px');
new ResizeObserver(fitTray).observe(actionTray);fitTray();
foldButton.onclick=()=>{
 resetMovement();
 const folded=controlLayer.classList.toggle('folded');
 actionTray.inert=folded;
 foldButton.setAttribute('aria-expanded',String(!folded));
 foldButton.setAttribute('aria-label',folded?'Seitenmenü einblenden':'Seitenmenü ausblenden');
};
function fitGameControls(){
  const viewport=window.visualViewport;
  if(!viewport||!controlLayer)return;
  controlLayer.classList.toggle('compact-controls',viewport.height<490);
  controlLayer.style.width=viewport.width+'px';
  controlLayer.style.height=viewport.height+'px';
  controlLayer.style.transform=`translate(${viewport.offsetLeft}px,${viewport.offsetTop}px)`;
}
window.visualViewport?.addEventListener('resize',fitGameControls);
window.visualViewport?.addEventListener('scroll',fitGameControls);
window.addEventListener('resize',fitGameControls);
fitGameControls();

const touchKeys = new Map(), desktopKeys = new Set();
const arrowKeys = {ArrowUp:'w', ArrowDown:'s', ArrowLeft:'a', ArrowRight:'d'};
const cameraPointers = new Map();
let pinchDistance=0;

let padFinger=null;
function resetStick() {
  padFinger=null;
  jx = jy = 0;
  jid = null;
  stick.style.transform = 'translate(-50%,-50%)';
}
function resetMovement() {
  resetStick();
  touchKeys.clear();
  desktopKeys.clear();
  keys = {};
  cameraPointers.clear();
  pinchDistance=0;
}
function updateKey(key) {
  keys[key] = desktopKeys.has(key) || [...touchKeys.values()].includes(key);
}
function moveStick(event) {
  const rect = pad.getBoundingClientRect();
  const limit = (rect.width-stick.offsetWidth)/2;
  if (limit <= 0) return;
  let x = event.clientX-rect.left-rect.width/2;
  let y = event.clientY-rect.top-rect.height/2;
  const scale = Math.max(1,Math.hypot(x,y)/limit);
  x /= scale;
  y /= scale;
  const magnitude = Math.hypot(x,y)/limit;
  const gain = magnitude > .09 ? (magnitude-.09)/(.91*magnitude) : 0;
  jx = x/limit*gain;
  jy = -y/limit*gain;
  stick.style.transform = `translate(calc(-50% + ${x}px),calc(-50% + ${y}px))`;
}
// Touch identifiers and PointerEvent IDs are different on iPadOS.

function checkContacts(e){
 const active=Array.from(e.touches);
 if(padFinger!==null&&!active.some(t=>t.identifier===padFinger))resetStick();
 if(!active.length){
  resetStick();cameraPointers.clear();pinchDistance=0;
  for(const [id,k] of touchKeys){touchKeys.delete(id);updateKey(k)}
 }
}
for(const type of ['touchstart','touchend','touchcancel','touchmove'])
 window.addEventListener(type,checkContacts,{passive:true,capture:true});
pad.addEventListener('touchstart',e=>{
 if(!O.hidden||worldFinale||introActive||!e.changedTouches.length)return;
 if(e.cancelable)e.preventDefault();
 if(padFinger!==null)return;
 const t=e.changedTouches[0];padFinger=t.identifier;moveStick(t);
},{passive:false});
pad.addEventListener('touchmove',e=>{
 const t=Array.from(e.touches).find(t=>t.identifier===padFinger);
 if(t&&O.hidden){if(e.cancelable)e.preventDefault();moveStick(t)}
},{passive:false});
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>{
 if(e.pointerId===jid)resetStick();
 if(event==='pointercancel'){
  const k=touchKeys.get(e.pointerId);
  if(k){touchKeys.delete(e.pointerId);updateKey(k)}
  cameraPointers.delete(e.pointerId);
 }
},true);
for(const event of ['contextmenu','selectstart','dragstart'])document.addEventListener(event,e=>{
 if(e.target.closest?.('input,textarea,select,[contenteditable=true],#panel a'))return;
 if(O.hidden||e.target.closest?.('#gameControls,#intro,#overlay button')){
  e.preventDefault();resetMovement()
 }
},true);
window.addEventListener('pointerdown',e=>{
 if(O.hidden&&e.target.closest?.('button:not([data-k])'))resetMovement();
 if(e.isPrimary&&e.pointerType==='touch'&&padFinger===null&&jid!==null)resetStick()
},true);
window.addEventListener('pointermove',e=>{if(e.pointerId===jid&&e.buttons===0&&e.pointerType!=='touch')resetStick()},true);
for(const event of ['pageswap','freeze'])document.addEventListener(event,resetMovement);
window.addEventListener('keydown',e=>{if(e.key==='Escape')resetMovement()});
const panicStop=document.createElement('button');
panicStop.type='button';panicStop.textContent='■ Stopp';panicStop.id='stopMovement';
panicStop.style.cssText='position:absolute;top:max(10px,env(safe-area-inset-top));left:174px;pointer-events:auto;background:#202923e6;border:1px solid #ffd78b;border-radius:12px;color:#ffdf99;min-height:44px;padding:0 12px;touch-action:none';
panicStop.onpointerdown=panicStop.onclick=resetMovement;
panicStop.addEventListener('touchstart',resetMovement,{passive:true});
controlLayer.append(panicStop);

pad.addEventListener('pointerdown', event => {
  if (!O.hidden || jid !== null || event.button !== 0 || introActive || worldFinale) return;
  event.preventDefault();
  jid = event.pointerId;
  try{pad.setPointerCapture(jid);}catch{resetStick();return;}
  moveStick(event);
});
pad.addEventListener('pointermove', event => {
  if (event.pointerId === jid&&padFinger===null) moveStick(event);
});
for (const type of ['pointerup','pointercancel','lostpointercapture']) {
  pad.addEventListener(type, event => {
    if(event.pointerId===jid&&!(type==='lostpointercapture'&&padFinger!==null))resetStick();
  });
}
const runButton = document.querySelector('#runMode');
let runMode = false;
function toggleRunMode(){
  if(introActive || worldFinale || !O.hidden) return;
  runMode = !runMode;
  runButton.setAttribute('aria-pressed',String(runMode));
  runButton.textContent = runMode ? 'Laufen: an' : 'Laufen: aus';
}
runButton.addEventListener('click',toggleRunMode);

const axisStore='chronos-axes-v1';
const travelerAxes={moveX:1,moveY:1,lookX:1,lookY:1};
try{
 const saved=JSON.parse(localStorage.getItem(axisStore));
 for(const k of Object.keys(travelerAxes))if(saved?.[k]===-1)travelerAxes[k]=-1;
}catch{}
function controlSettings(){
 const group=(title,desc,prefix)=>`<fieldset><legend>${title}</legend><small>${desc}</small>
 <div class="axisPair"><button type="button" data-axis="${prefix}X">Links / rechts</button>
 <button type="button" data-axis="${prefix}Y">Oben / unten</button></div></fieldset>`;
 show(`<section class="axisSettings"><h2>Steuerung</h2>
 <div class="axisPair"><button type="button" id="padMode"></button><button type="button" id="sideMode"></button></div>
 ${group('Figur bewegen','Joystick, Steuerkreuz, Pfeiltasten und WASD','move')}
 ${group('Kamera drehen','Wischen sowie Drehtasten und Q / E','look')}
 <div class="axisPair"><button type="button" id="normalAxes">Richtungen zurücksetzen</button><button id="axesDone" type="button">Zurück zum Spiel</button></div></section>`);
 const buttons=P.querySelectorAll('[data-axis]'),mode=P.querySelector('#padMode'),side=P.querySelector('#sideMode');
 function paint(){
  for(const button of buttons){
   const key=button.dataset.axis,on=travelerAxes[key]<0;
   button.setAttribute('aria-pressed',String(on));
   button.innerHTML=(key.endsWith('X')?'Links / rechts':'Oben / unten')+'<strong>'+(on?'✓ Invertiert':'Normal')+'</strong>';
  }
  mode.textContent=pad.hidden?'Zum Joystick wechseln':'Zum Steuerkreuz wechseln';
  side.textContent=controlLayer.classList.contains('mirror')?'Bedienung nach links':'Bedienung nach rechts';
 }
 function save(){paint();try{localStorage.setItem(axisStore,JSON.stringify(travelerAxes))}catch{}}
 for(const button of buttons)button.onclick=()=>{travelerAxes[button.dataset.axis]*=-1;save()};
 mode.onclick=()=>{pad.hidden=!pad.hidden;cross.hidden=!pad.hidden;paint()};
 side.onclick=()=>{
  const mirrored=controlLayer.classList.toggle('mirror');paint();
  try{localStorage.setItem('chronos-mirror',String(mirrored))}catch{}
 };
 P.querySelector('#normalAxes').onclick=()=>{for(const key in travelerAxes)travelerAxes[key]=1;save()};
 P.querySelector('#axesDone').onclick=()=>closePanel(false);
 paint();
}
touchMode.addEventListener('click',controlSettings);
document.querySelectorAll('[data-k]').forEach(button => {
  const key = button.dataset.k;
  button.addEventListener('pointerdown', event => {
    if (!O.hidden || event.button !== 0) return;
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    touchKeys.set(event.pointerId,key);
    updateKey(key);
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    button.addEventListener(type, event => {
      touchKeys.delete(event.pointerId);
      updateKey(key);
    });
  }
});
function movementKey(event) {
  return arrowKeys[event.key] || event.key.toLowerCase();
}
window.addEventListener('keydown', event => {
  if (nilRide || introActive || worldFinale || !O.hidden || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest?.('input, textarea, select, [contenteditable=true]')) return;
  const key = movementKey(event);
  if (key === 'f' && !event.repeat) use();
  if (key === 'r' && !event.repeat) toggleRunMode();
  if (!['w','a','s','d','q','e'].includes(key)) return;
  event.preventDefault();
  desktopKeys.add(key);
  updateKey(key);
});
window.addEventListener('keyup', event => {
  const key = movementKey(event);
  desktopKeys.delete(key);
  updateKey(key);
});
function changeCamera(pitch,distance) {
  const maxDistance=cave?12:17;
  cameraPitch=Math.max(.15,Math.min(.83,pitch));
  cameraDistance=Math.max(5,Math.min(maxDistance,distance));
}
function resetCamera(){
  cameraPitch=.349;cameraDistance=9;
}
document.querySelector('#resetCamera').addEventListener('click',()=>{
  yaw=heading;
  resetCamera();
});
C.addEventListener('pointerdown',event=>{
  if(introActive||worldFinale||!O.hidden||event.button!==0||cameraPointers.size>=2) return;
  cameraPointers.set(event.pointerId,{x:event.clientX,y:event.clientY,sx:event.clientX,sy:event.clientY,moved:false});
  C.setPointerCapture(event.pointerId);
  if(cameraPointers.size===2) {
    const [a,b]=[...cameraPointers.values()];
    a.moved=b.moved=true;
    pinchDistance=Math.hypot(a.x-b.x,a.y-b.y);
  }
});
C.addEventListener('pointermove',event=>{
  const pointer=cameraPointers.get(event.pointerId);
  if(!pointer) return;
  const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
  pointer.x=event.clientX;pointer.y=event.clientY;
  if(cameraPointers.size===2){
    const [a,b]=[...cameraPointers.values()];
    const distance=Math.hypot(a.x-b.x,a.y-b.y);
    if(pinchDistance>8&&distance>8) changeCamera(cameraPitch,cameraDistance*pinchDistance/distance);
    pinchDistance=distance;
    return;
  }
  if(Math.hypot(pointer.x-pointer.sx,pointer.y-pointer.sy)>8) pointer.moved=true;
  if(pointer.moved){yaw-=travelerAxes.lookX*dx*.008;changeCamera(cameraPitch+travelerAxes.lookY*dy*.004,cameraDistance);}
});
C.addEventListener('pointerup',event=>{
  const pointer=cameraPointers.get(event.pointerId);
  cameraPointers.delete(event.pointerId);
  pinchDistance=0;
  if(!pointer||pointer.moved||Math.hypot(event.clientX-pointer.sx,event.clientY-pointer.sy)>8||!O.hidden) return;
  const marker=markers.find(({s,x,y,w})=>Math.abs(x-event.clientX)<w/2+6&&
    Math.abs(y-event.clientY)<22&&Math.hypot(s.x-px,s.z-pz)<interactDistance(s));
  if(marker) openSite(marker.s);
});
for(const type of ['pointercancel','lostpointercapture']) {
  C.addEventListener(type,event=>{cameraPointers.delete(event.pointerId);pinchDistance=0;});
}
window.addEventListener('pointerup',event=>{
  if(event.pointerId===jid)resetStick();
  cameraPointers.delete(event.pointerId);
  const key=touchKeys.get(event.pointerId);
  if(key){touchKeys.delete(event.pointerId);updateKey(key);}
});
for (const type of ['blur','pagehide','pageshow','orientationchange','resize']) {
  window.addEventListener(type,resetMovement);
}
document.addEventListener('visibilitychange',() => {
  resetMovement();
  last = 0;
});
// Back up touch-action on Safari. Only cancel repeated taps in the same
// spot; dragging, camera pinching and text-field gestures keep their behavior.
// Suppress Safari's double tap without taking over scrolling or two-finger gestures.
let tapStart=null, previousTap=null;
const editableTap=t=>t?.closest?.('input,textarea,select,option,[contenteditable=true]');
const clearTap=()=>{tapStart=previousTap=null};
document.addEventListener('touchstart',e=>{
 if(e.touches.length!==1||editableTap(e.target)){clearTap();return}
 const t=e.touches[0];
 tapStart={id:t.identifier,x:t.clientX,y:t.clientY,time:e.timeStamp};
},{capture:true,passive:true});
document.addEventListener('touchmove',e=>{
 const t=e.touches[0];
 if(!tapStart||e.touches.length!==1||Math.hypot(t.clientX-tapStart.x,t.clientY-tapStart.y)>12)clearTap();
},{capture:true,passive:true});
document.addEventListener('touchend',e=>{
 const t=e.changedTouches[0],start=tapStart;
 tapStart=null;
 if(!start||e.touches.length||!t||t.identifier!==start.id||e.timeStamp-start.time>400||
   Math.hypot(t.clientX-start.x,t.clientY-start.y)>12){previousTap=null;return}
 const repeated=previousTap&&e.timeStamp-previousTap.time<410&&
  Math.hypot(t.clientX-previousTap.x,t.clientY-previousTap.y)<38;
 previousTap={x:t.clientX,y:t.clientY,time:e.timeStamp};
 // Native controls use touch-action:manipulation to retain rapid button taps.
 if(repeated&&e.cancelable&&!e.target.closest?.('button,a,label,summary,[role=button]'))e.preventDefault();
},{capture:true,passive:false});
document.addEventListener('touchcancel',clearTap,{capture:true,passive:true});
document.addEventListener('dblclick',e=>{if(!editableTap(e.target))e.preventDefault()},true);
let examMode=false,examStep=0,examList=[],examErrors=0;
const openedGates=new Map();
function leavePassedExam(){
 if(!examMode||!(stone&&stageIndex>=0?results[stageIndex]!=null:finaleUnlocked(era())))return;
 switchWorld(false,roman,stone,medieval,egypt);
 px=stone&&stageIndex>=0?stages[stageIndex].x:0;pz=stone&&stageIndex>=0?0:-7;if(egypt){px=15;pz=-146;}if(inWeimar()&&secondPath){px=112;pz=8;}yaw=heading=0;
 closePanel();
}
function examQuestion(){if(!examMode||!examList.length)return;if(examStep===examList.length){if(pz<examStep*6){show('<h2>Fast geschafft!</h2><p>Gehe bis zum Ende des Pfades.</p><button onclick="closePanel()">Weiter</button>');return;}passStage();
certificate(secondPath&&era()==="weimar"?"golden":stone&&stageIndex>=0?stageIndex:era(),true);
return;}if(Math.abs(pz-(examStep*6+5))>2.5){show('<p>Gehe näher zum nächsten Tor.</p><button onclick="closePanel()">Weiter</button>');return;}if(era()==='weimar')return cityQuestion();let q=trailTask(examList[examStep]);show(`<div class="learn-kicker">Tor ${examStep+1} von ${examList.length}</div><h2>${esc(q.n)}</h2><p><b>${q.q}</b></p><div id="examAnswers"></div><p role="status" id="examFeedback"></p><button onclick="closePanel()">Zurück zum Pfad</button>`);q.a.map((a,i)=>({a,i})).sort(()=>Math.random()-.5).forEach(({a,i})=>{let b=document.createElement('button');b.textContent=a;b.onclick=()=>{if(i===q.correct){openedGates.set(examStep,sceneTime);examStep++;closePanel();document.querySelector('#progress').textContent='Prüfung: '+examStep+' / '+examList.length;}else{examErrors++;b.className='bad';document.querySelector('#examFeedback').textContent='Tipp · '+(q.hint||'Lies die Frage noch einmal.')}};document.querySelector('#examAnswers').append(b)});}
document.querySelector('#exam').onclick=()=>{if(hall||examMode||introActive||worldFinale)return;if(stone){stageMenu();return}if(inWeimar())return cityMenu();beginExam(-1)};
function beginExam(i){if(stone&&!hall&&!examMode&&!introActive&&!worldFinale&&!epochAllowed(i)){show('<h2>Epoche gesperrt</h2><p>Schließe zunächst die vorherige Epoche mit ihrem Prüfungspfad ab.</p><button onclick="closePanel()">Zurück</button>');return;}if(hall||examMode||worldFinale||introActive)return;secondPath=inWeimar()&&i===-2;
 if(inWeimar()){const k=+secondPath;if(!cityOpen(k))return cityMenu();if(!copied[k])return timeline(k)}
 if(stone?!stages[i]||!stageOpen(i):!fixedStationsComplete(era())){show('<h2>Prüfungspfad</h2><p>Bearbeite zuerst alle Hauptlernorte einschließlich Schreibaufgaben und Heftsicherung.</p><button onclick="closePanel()">Weiter</button>');return;}stageIndex=stone?i:-1;examList=inWeimar()?cityTests[+secondPath]:stone?stageList(i):worldStations(era());examStep=examErrors=0;
 document.querySelector('#hud b').textContent='Prüfungspfad · '+(inWeimar()?routeNames[+secondPath]:stone?timeChapters[i]:eraTitles[era()]);openedGates.clear();resetCamera();examMode=true;cave=false;castleInside=false;discoveryInside=false;colosseumInside=false;px=yaw=heading=0;pz=0;document.querySelector('#progress').textContent='Prüfung: 0 / '+examList.length;closePanel();};
// Keepsakes use the existing inventory in the save file. No account-wide unlocks.
const garments547={
 stone:{n:'Bernsteinkette',x:-6,z:8,color:'#e39d37',trim:'#ffe097',note:'Eine Kette aus honigfarbenen Perlen.'},
 rome:{n:'Roter Reisemantel',x:7,z:9,color:'#a52f36',trim:'#f4c778',note:'Der rote Umhang wird von einer goldfarbenen Fibel gehalten.'},
 medieval:{n:'Grüne Gugel',x:-5,z:-5,color:'#24563f',trim:'#b2c987',note:'Die grüne Kapuze liegt auf dem Rücken. Der breite Kragen schützt die Schultern.'},
 egypt:{n:'Breiter Schmuckkragen',x:17,z:-134,color:'#10889a',trim:'#f4bf55',note:'Türkisfarbene und goldene Reihen schmücken den Hals.'},
 weimar:{n:'Gestreifter Schal',x:-8,z:6,color:'#273e75',trim:'#efcd91',note:'Ein dunkelblauer Schal mit hellen Streifen und Fransen.'}
};
for(const [id,t] of Object.entries(garments547))Object.assign(t,{kind:'world-info',findId:id,height:1.75});
let wardrobe547=new Set(),worn547='';
function activeFind547(){
 if(hall||examMode||cave||castleInside||discoveryInside||colosseumInside)return null;
 const t=garments547[era()];return t&&!wardrobe547.has(t.findId)?t:null
}
function drawFind547(){
 const t=activeFind547();if(!t||Math.hypot(px-t.x,pz-t.z)>62)return;
 const {x,z,color,trim}=t,y=terrain(x,z),old=surfaceMaterial;
 surfaceMaterial=0;shadow(x,z,1.3,1,.4);
 box(x,y,z,1.06,.53,.74,'#673c26');box(x,y+.51,z,1.12,.09,.79,'#c38d51');
 for(const k of [-1,1])box(x+k*.37,y+.02,z,.07,.61,.8,'#d9aa5c');
 for(const k of [-1,1])box(x,y+.31,z+k*.389,.15,.23,.04,'#f3c269');
 for(let i=0;i<3;i++)box(x,y+.604+i*.072,z,.73-i*.045,.075,.49,i===1?trim:color);
 surfaceMaterial=old
}
function takeFind547(t){
 if(t!==activeFind547()||Math.hypot(t.x-px,t.z-pz)>3.1)return;
 wardrobe547.add(t.findId);
 show(`<div class="learn-kicker">Fundstück · ${wardrobe547.size} von 5</div><h2>${t.n}</h2><p>${t.note}</p><p>In deiner Sammlung! Über „Outfit“ in der Halle kannst du es anlegen. Speichere deinen Spielstand, damit dein Fund erhalten bleibt.</p><button onclick="closePanel()">Weiter erkunden</button>`)
}
function wardrobeReady547(){return hall&&!introActive&&!worldFinale&&!menuOrbit&&!!travelers[travelerId]}
function outfitMenu547(){
 if(!wardrobeReady547())return;
 const choices=[['','Alltagskleidung','Das ursprüngliche Outfit von '+travelers[travelerId].name]];
 if(awards.stone)choices.push(['fur','Steinzeit-Outfit','Fellumhang und gefütterte Stiefel']);
 for(const [key,item] of Object.entries(historic550))if(unlocked550(key))choices.push(['kit-'+key,item.name,item.description]);
 for(const id of wardrobe547)choices.push([id,garments547[id].n,garments547[id].note]);
 const current=equipped550?'kit-'+equipped550:wearingStoneOutfit?'fur':worn547;
 const missing=Object.keys(garments547).filter(k=>!wardrobe547.has(k)).map(k=>({stone:'Steinzeit',rome:'Rom',egypt:'Ägypten',weimar:'Weimar',medieval:'Mittelalter'})[k]);
 show(`<div class="learn-kicker">Halle der Zeit · ${travelers[travelerId].name}</div><h2>Outfit wählen</h2><p>Deine Wahl gilt bis zum nächsten Wechsel in der Halle.</p>
 ${choices.map(([id,n,note],i)=>`<button id="wear547_${i}" aria-pressed="${id===current}" style="display:block;width:100%;margin:7px 0;text-align:left;padding:14px;white-space:normal;height:auto;color:#fff9e7;background:${id===current?'#13574b':'#243638'};border:2px solid #c69b58;border-radius:12px"><strong>${id===current?'✓ ':''}${n}</strong><br><span style="font-size:16px">${note}</span></button>`).join('')}
 <p>${missing.length?'Suche in diesen Welten nach einer Truhe mit Lichtkugel – '+missing.join(', ')+'.':'Alle fünf Truhen entdeckt!'}</p>
 ${awards.stone?'':'<p>Für das Fell-Outfit brauchst du die drei bestandenen Prüfungen der Steinzeitwelt.</p>'}<button onclick="closePanel()">Zurück</button>`);
 const panel=P;
 choices.forEach(([id],i)=>panel.querySelector('#wear547_'+i).onclick=()=>{
 if(!wardrobeReady547()||panel!==P||O.hidden)return;
 equipped550=id.startsWith('kit-')&&unlocked550(id.slice(4))?id.slice(4):'';
 wearingStoneOutfit=id==='fur'&&!!awards.stone;worn547=wardrobe547.has(id)?id:'';
 campGear.cloak=campGear.boots=false;closePanel()
 })
}
document.querySelector('#outfit547').onclick=outfitMenu547;
const historic550={
 rome:{name:'Legionärsausrüstung',description:'Rote Tunika, Schienenpanzer, Helm und Riemensandalen'},
 egypt:{name:'Ägyptisches Leinengewand',description:'Leinenkleid oder Wickelschurz mit Leinenoberteil, Schmuckkragen und Sandalen'}
};
let equipped550='',loan550='';
function unlocked550(k){return (k==='egypt'||k==='rome')&&!!awards[k]}
function costume550(){
 return !hall&&loan550===era()?loan550:unlocked550(equipped550)?equipped550:''
}
function offer550(key){
 const button=document.querySelector('#costume550'),kit=historic550[key];
 button.hidden=!kit||key===equipped550;
 button.onclick=null;
 if(button.hidden)return;
 introStory.textContent+=' '+(unlocked550(key)?'Dieses Outfit gehört schon zu deiner Sammlung.':'Probiere die Kleidung auf dieser Reise aus. Bestehe den Prüfungspfad, um sie für die Halle zu gewinnen.');
 button.textContent=key==='rome'?'Mit Legionärsausrüstung starten':'Mit Leinengewand starten';
 introContinue.textContent='Aktuelles Outfit behalten';
 button.onclick=()=>{
  if(!introActive||hall||era()!==key)return;
  loan550=key;finishIntro()
 };
}
let wearingStoneOutfit=false;
const stoneOutfit={boots:true,cloak:true};

let menuLast=0;
function profile(resume=false){
 if(resume)return crewDeck(false);
 if(hall&&!menuOrbit){menuOrbit=true;menuLast=last;px=0;pz=-4.5}
 show(`<section class="crew546 welcome546"><div class="eyebrow546">✦　Halle der Zeit　✦</div><button class="primary546" id="start">Charakterwahl</button><button onclick="loadSave()">Spielstand laden</button>${typeof tabAvailable==='function'&&tabAvailable()?'<button onclick="tabLoad()">Schnellsicherung laden</button>':''}</section>`);
 P.querySelector('#start').onclick=()=>crewDeck(true)
}
function crewDeck(first){
 const ids=Object.keys(travelers),n=ids.length;
 const roles={mira:'Spurenleserin',sam:'Filmreporter',clara:'Textilrestauratorin',emil:'Vermessungstechniker',helene:'Archivarin',otto:'Mechaniker',neele:'Fotografin',farid:'Rätsellöser',hussein:'Klangforscher',murat:'Kartograf',antonia:'Kulturforscherin'};
 let current=Math.max(0,ids.indexOf(travelerId)),drag=null,wait=false,block=0;
 show(`<section class="crew546 deck546" role="dialog" aria-label="Charakterwahl">
 <header><span class="eyebrow546">CHRONOS　✦　Zeitreisende</span><h2>Wer reist durch die Zeit?</h2></header>
 <div class="rail546">${ids.map((id,i)=>{
 const person=travelers[id];
 return `<button class="hero546" type="button" aria-label="${person.name} wählen"><span class="frame546"><img alt="" draggable="false" decoding="async" src="assets/portraet-${person.portrait||id}.jpg"><b>✦　${String(i+1).padStart(2,'0')} / ${n}</b></span><span class="bio546"><span class="role546">${roles[id]}</span><strong>${person.name}</strong><span class="story546">${esc(biographies[id])}</span><span class="choose546">${person.name} wählen　→</span></span></button>`
 }).join('')}</div>
 <div class="nav546"><button aria-label="Vorherige Karte" id="prev546">←</button><output aria-live="polite"></output><button aria-label="Nächste Karte" id="next546">→</button></div>
 <div class="tools546"><button id="leave546">${first?'Zurück':'Abbrechen'}</button><button id="prefs546">Spielname & Steuerung</button></div>
 <div class="prefs546" hidden><label>Spielname (freiwillig)<input id="pn" maxlength="30" autocomplete="off"></label><button id="mirrorChoice"></button><button onclick="loadSave()">Spielstand laden</button></div></section>`);
 const panel=P,rail=P.querySelector('.rail546'),cards=Array.from(rail.children),name=P.querySelector('#pn'),settings=P.querySelector('.prefs546'),mirror=P.querySelector('#mirrorChoice');
 name.value=playerName;
 const side=()=>mirror.textContent=controlLayer.classList.contains('mirror')?'Joystick rechts · Nach links wechseln':'Joystick links · Nach rechts wechseln';
 side();mirror.onclick=()=>{controlLayer.classList.toggle('mirror');side();try{localStorage.setItem('chronos-mirror',String(controlLayer.classList.contains('mirror')))}catch{}};
 P.querySelector('#prefs546').onclick=()=>{settings.hidden=!settings.hidden;if(!settings.hidden)settings.scrollIntoView({block:'end'})};
 function layout(offset=0,live=false){
 cards.forEach((card,i)=>{
 let k=(i-current+n)%n;if(k>n/2)k-=n;
 const front=k===0,show=Math.abs(k)<=2;
 card.style.visibility=show?'visible':'hidden';
 card.style.transitionDuration=live||!show?'0s':'';
 card.style.zIndex=String(5-Math.abs(k));
 card.style.opacity=front?1:Math.abs(k)===1?.59:0;
 card.style.filter=front?'none':'blur(2px) saturate(.72)';
 card.style.transform='translateX(calc('+(-50+k*99)+'% + '+offset+'px)) scale('+(front?1:.88)+')';
 card.tabIndex=front?0:-1;card.setAttribute('aria-hidden',String(!front));
 });
 panel.querySelector('output').textContent=(current+1)+' von '+n;
 }
 const shift=k=>{if(wait)return;current=(current+k+n)%n;layout()};
 const leave=()=>{if(!wait){if(first)profile();else closePanel()}};
 panel.querySelector('#leave546').onclick=leave;
 panel.querySelector('#prev546').onclick=()=>shift(-1);
 panel.querySelector('#next546').onclick=()=>shift(1);
 async function select(){
 if(wait||P!==panel||O.hidden)return;wait=true;drag=null;
 const card=cards[current],id=ids[current];
 document.activeElement?.blur();panel.inert=true;
 const finish=()=>{
 if(P!==panel||O.hidden)return;
 if(playerName!==name.value.trim()&&typeof forgetTarget==='function')forgetTarget();
 playerName=name.value.trim();travelerId=id;
 document.querySelector('#playerLabel').textContent=playerName;
 panel.inert=false;closePanel();resize();
 if(classroomStartPending){classroomStartPending=false;switchWorld(false);beginIntro('weimar')}
 };
 try{
 if(!hallMotionReduced&&card.animate){
 cards.forEach(c=>{if(c!==card)c.style.opacity=0});
 await card.animate([{transform:'translateX(-50%) scale(1)'},{transform:'translateX(-50%) scale(.91) rotateY(175deg) rotateZ(-8deg)',offset:.38},{transform:'translateX(-50%) scale(.69) rotateY(360deg) rotateZ(9deg)',offset:.68},{transform:'translateX(-50%) scale(.09) rotateY(720deg) rotateZ(-22deg)',opacity:0}],{duration:880,easing:'ease-in-out',fill:'forwards'}).finished
 }
 }finally{finish()}
 }
 cards.forEach((c,i)=>c.onclick=e=>{if(e.detail&&performance.now()<block)return;if(i===current)select();else shift((i-current+n)%n===1?1:-1)});
 rail.onpointerdown=e=>{if(wait||!e.isPrimary||e.button!==0)return;block=0;drag={x:e.clientX,y:e.clientY,id:e.pointerId}};
 rail.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.active&&Math.abs(x)>8&&Math.abs(x)>Math.abs(y)){drag.active=true;rail.setPointerCapture(e.pointerId)}
 if(drag.active)layout(Math.max(-210,Math.min(210,x*.75)),true)
 };
 function end(e){
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,swipe=drag.active;drag=null;
 if(swipe){block=performance.now()+320;shift(e.type==='pointerup'&&Math.abs(dx)>36?Math.sign(-dx):0)}
 }
 rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=end;
 panel.onkeydown=e=>{
 if(wait||P!==panel||O.hidden||e.target===name)return;
 if(e.key==='Escape')leave();
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();shift(e.key==='ArrowRight'?1:-1);cards[current].focus({preventScroll:true})}
 };
 layout();cards[current].focus({preventScroll:true})
}
const eraKeys=['stone','rome','weimar','egypt','medieval','industry','ww1','ns','future'];
const eraTitles={egypt:"Altes Ägypten",stone:'Die Steinzeit',rome:'Römisches Reich',weimar:'Weimarer Republik',medieval:'Mittelalter'};
let awards={},otherWorlds={};
function award(){if(secondPath&&era()==="weimar"){awards.golden??={date:new Date().toISOString(),errors:examErrors};return}let k=era();hallRewardsClaimed.add(k);if(!awards[k])awards[k]={date:new Date().toISOString(),errors:examErrors};}
function snapshot(){return {closet547:{equipped550,loan550,items:[...wardrobe547],worn:worn547},weimarMode,chronicles,copied,iceScores:iceGames.scores(),writing,format:'CHRONOS',version:1,player:{name:playerName,female:!!travelers[travelerId].female,quality,traveler:travelerId,stoneOutfit:wearingStoneOutfit},world:hall?'hall':era(),position:{kLayout:2,timeLayout:2,furBoots:stone&&campGear.boots,furCloak:stone&&campGear.cloak,px,pz,yaw,heading,cave,caveRoom,castleInside,discoveryInside,colosseumInside},exam:{cityPart:secondPath?2:1,stage:stageIndex,active:examMode,step:examStep,errors:examErrors},worlds:{...otherWorlds,egypt:{done:[...egyptDone],visited:[...egyptVisited]},medieval:{done:[...medievalDone],visited:[...medievalVisited]},stone:{done:[...stoneDone],visited:[...stoneVisited]},rome:{done:[...romanDone],visited:[...romanVisited]},weimar:{done:[...weimarDone],visited:[...weimarVisited],explored:[...explored]}},awards,finales:{results:[...results],stageDates:[...stageDates],claimed:[...hallRewardsClaimed]}};}
function downloadFile(blob,name){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}
function safeName(){return (playerName||'Zeitforscher').replace(/[^\p{L}\p{N}_-]/gu,'_').slice(0,30);}
let currentSave=null,saveOwner='';
const tabKey='chronos-tab-542';
function forgetTarget(){currentSave=null;saveOwner=''}
function tabSave(){
 const msg=document.getElementById('saveStatus');
 try{
  const fresh=snapshot(),prior=JSON.parse(sessionStorage.getItem(tabKey)||'null');
  if(prior&&prior.player.name!==fresh.player.name&&!confirm('Die bisherige Schnellsicherung in diesem Tab ersetzen?'))return;
  sessionStorage.setItem(tabKey,JSON.stringify(fresh));
  msg.textContent='✓ In diesem Tab gesichert. Vor dem Schließen über „Speichern unter …“ nach IServ sichern.';
  P.querySelectorAll('[data-tab-load]').forEach(b=>b.hidden=false)
 }catch{msg.textContent='Schnellsicherung nicht möglich. Nutze „Speichern unter …“.'}
}
function tabAvailable(){try{return !!sessionStorage.getItem(tabKey)}catch{return false}}
function tabLoad(){
 if(!tabAvailable()||!confirm('Aktuellen Fortschritt durch die Schnellsicherung dieses Tabs ersetzen?'))return;
 restoreFile(new File([sessionStorage.getItem(tabKey)],'Tab.json'),true)
}
function saveOptions(){
 const direct=typeof window.showSaveFilePicker==='function';
 return `<strong>Spielstand sichern</strong>
 ${direct?'<p>Beim ersten Speichern wählst du eine Datei. Weitere Klicks aktualisieren diese Datei, solange du im Spiel bleibst. Nach einem Neustart oder Laden wählst du neu.</p><button type="button" onclick="saveFile()">Spielstand speichern</button>':'<p>Die Schnellsicherung bleibt nur in diesem Tab. Für IServ wähle „Speichern unter …“ und dann „In Dateien sichern“.</p><button type="button" onclick="tabSave()">Schnellsicherung im Tab</button><button type="button" data-tab-load '+(tabAvailable()?'':'hidden')+' onclick="tabLoad()">Schnellsicherung laden</button>'}
 <button type="button" onclick="saveFile(false,true)">Speichern unter …</button>
 <div class="schoolRoute">IServ → Files → CHRONOS → Sichern</div>`
}

let savingGame=false;
async function saveFile(downloadOnly=false,asNew=false){
 if(savingGame)return;
 savingGame=true;
 const status=document.getElementById('saveStatus');
 const note=msg=>{if(status)status.textContent=msg;else alert(msg)};
 try{
  const data=JSON.stringify(snapshot(),null,2), base='CHRONOS_'+safeName()+'_Spielstand';
  const file=new File([data],base+'.json',{type:'application/json'});
  if(!downloadOnly&&typeof window.showSaveFilePicker==='function'){
   const handle=(!asNew&&saveOwner===playerName&&currentSave)||await window.showSaveFilePicker({id:'chronos-save',suggestedName:file.name,types:[{description:'CHRONOS-Spielstand',accept:{'application/json':['.json']}}]});
   const stream=await handle.createWritable();
   try{await stream.write(file);await stream.close()}catch(err){try{await stream.abort()}catch{}throw err}
   currentSave=handle;saveOwner=playerName;note('✓ Gespeichert als '+handle.name+' · Erneutes Speichern aktualisiert diese Datei.');return;
  }
  if(!downloadOnly&&navigator.canShare&&navigator.share){
   for(const candidate of [file,new File([data],base+'.txt',{type:'text/plain'})]){
    const payload={files:[candidate]};
    let supported=false;
    try{supported=navigator.canShare(payload)}catch{continue}
    if(supported){
     try{await navigator.share(payload)}catch(error){
      if(error.name==='AbortError')throw error;
      if(candidate===file&&error.name==='TypeError')continue;
      throw error;
     }
     if(status)status.textContent='Prüfe in „Dateien“, ob '+candidate.name+' im gewünschten Ordner liegt.';
     return;
    }
   }
  }
  downloadFile(file,file.name);
  note('Download angefordert. Verschiebe die Datei aus „Downloads“ nach IServ → Files → CHRONOS.');
 }catch(err){
  if(err.name==='AbortError'){if(status)status.textContent='Speichern abgebrochen.';}
  else if((forgetTarget(),confirm('Speichern nicht bestätigt. Möchtest du eine Kopie herunterladen?'))){
   downloadFile(new Blob([JSON.stringify(snapshot(),null,2)],{type:'application/json'}),'CHRONOS_'+safeName()+'_Spielstand.json');
  }
 }finally{savingGame=false}
}
function loadSave(){archive543(false)}
function archive543(save){
 resetMovement();
 const dlg=document.createElement('dialog');
 dlg.style.cssText='width:min(720px,94vw);max-height:86dvh;overflow:auto;touch-action:pan-y;color:#fff4db;background:linear-gradient(145deg,#163d3b,#112325);border:2px solid #ceab6c;border-radius:20px;padding:20px;font:17px/1.45 system-ui;box-shadow:0 10px 60px #0009';
 const leave=()=>{dlg.close();dlg.remove()};
 dlg.oncancel=e=>{e.preventDefault();leave()};dlg.onkeydown=e=>e.stopPropagation();
 document.body.append(dlg);dlg.showModal();
 const key=i=>'chronos543.'+location.pathname.replace(/index\.html$/,'')+'.'+i;
 const button=(host,text,action,minor=false)=>{
 let b=document.createElement('button');b.type='button';b.textContent=text;b.style.cssText='min-height:44px;width:auto;margin:4px;padding:8px 13px;border:1px solid #dbbc80;border-radius:10px;font:600 16px system-ui;'+(minor?'background:#193433;color:#fff3d4':'background:#f2d89e;color:#132925');b.onclick=action;host.append(b)};
 function render(msg=''){
 dlg.innerHTML='<small style="letter-spacing:3px;color:#edce90">CHRONOS · ZEITARCHIV</small><h2 style="margin:4px 0;color:#ffdf9c">'+(save?'Speicherplatz wählen':'Spielstand laden')+'</h2><p style="font-size:15px;margin:6px 0">Nur in diesem Browser. Wer dieses Gerät mit demselben Browserprofil nutzt, kann die Spielstände lesen. Auf Schulgeräten besser ein Kürzel verwenden und eine Kopie in IServ sichern.</p><div role="status">'+esc(msg)+'</div>';
 for(let i=1;i<=3;i++){
 const section=document.createElement('section');section.style.cssText='background:#ffffff0b;border:1px solid #ffffff36;border-radius:14px;padding:10px;margin:10px 0;display:flex;align-items:center;gap:12px;flex-wrap:wrap';
 const box=document.createElement('div');box.style.flex='1 1 190px';section.append(box);dlg.append(section);
 let raw,d;
 try{raw=localStorage.getItem(key(i))}catch{box.textContent='Lokale Ablage ist gesperrt.';break}
 try{d=JSON.parse(raw);if(!d?.player||!d.worlds)d=null}catch{d=null}
 box.innerHTML='<b style="color:#ffda8b">Platz 0'+i+' · '+(d?esc(String(d.player.name||'Zeitreise')):raw?'Nicht lesbar':'Frei')+'</b>';
 if(d){
 const who=Object.hasOwn(travelers,d.player.traveler)?travelers[d.player.traveler]:null;
 const w=d.world==='stone'?timeChapters[d.exam?.active?d.exam.stage:ageOfX(d.position?.px||0)]:({hall:'Eingangshalle',rome:'Rom',weimar:'Weimar',egypt:'Ägypten',medieval:'Mittelalter'})[d.world];
 const count=Object.values(d.worlds).reduce((a,r)=>a+(Array.isArray(r?.done)?r.done.length:0),0);
 const info=document.createElement('div');info.style.fontSize='15px';info.textContent=(who?.name||'Figur')+' · '+(w||'Zeitreise')+(d.exam?.active?' · Prüfung':'')+' · '+count+' Hauptstationen insgesamt';box.append(info);
 const date=document.createElement('small');date.textContent=new Date(d.slotTime).toLocaleString('de-DE');box.append(date);
 if(who){const pic=document.createElement('canvas');pic.width=116;pic.height=135;pic.style.cssText='width:65px;height:76px;border-radius:9px;background:#edd8b3';section.prepend(pic);travelerPortrait(pic,who,d.player.stoneOutfit?stoneOutfit:null)}
 }
 const actions=document.createElement('div');section.append(actions);
 if(save)button(actions,raw?'Ersetzen':'Hier sichern',()=>{
 if(raw&&!confirm('Platz '+i+' wirklich überschreiben?'))return;
 try{const data=JSON.stringify({...snapshot(),slotTime:Date.now()});if(new Blob([data]).size>5000000)throw Error();localStorage.setItem(key(i),data)}catch{render('Speichern fehlgeschlagen. Bitte als Datei sichern.');return}
 render('✓ Auf Platz '+i+' gesichert.')});
 else if(d)button(actions,'Laden',()=>{if(confirm('Platz '+i+' laden? Ungesicherte Änderungen gehen verloren.')){leave();restoreFile(new File([raw],'Spielstand.json'))}});
 if(raw)button(actions,'Löschen',()=>{if(confirm('Platz '+i+' auf diesem Gerät löschen?')){try{localStorage.removeItem(key(i));render('Platz '+i+' gelöscht.')}catch{render('Löschen fehlgeschlagen.')}}},true)
 }
 if(!save)button(dlg,'Datei importieren · IServ / Dateien',()=>{leave();import543()});
 button(dlg,'Zurück',leave,true)
 }
 render()
}

function import543(){let f=document.createElement('input');f.type='file';f.accept='.json,.txt,application/json,text/plain';f.onchange=()=>{if(f.files[0])restoreFile(f.files[0])};f.click()}
async function restoreFile(file,fromTab=false){try{if(file.size>5000000)throw Error();let d=JSON.parse(await file.text());if(d.format!=='CHRONOS'||d.version!==1||!d.worlds||!d.player||!['hall','rome','weimar','stone','medieval','egypt'].includes(d.world))throw Error();if(weimarClassMode&&d.world!=='weimar'&&d.world!=='hall'){
  d.world='weimar';
  d.position={};
  d.exam=null;
}
 weimarMode=prescribed||(d.weimarMode==='folge'?'folge':'frei');
 chronicles=dates545.map((a,i)=>Array.isArray(d.chronicles?.[i])?[...new Set(d.chronicles[i].filter(j=>Number.isInteger(j)&&a[j]))]:[]);
 copied=dates545.map((a,i)=>sortedDates(i)&&d.copied?.[i]===true);
 forgetTarget();classroomStartPending=false;let fill=(set,arr,allowed)=>{set.clear();if(Array.isArray(arr))arr.filter(x=>allowed.includes(x)).forEach(x=>set.add(x));};fill(egyptDone,d.worlds.egypt?.done,egyptSites.map(s=>s.n));fill(egyptVisited,d.worlds.egypt?.visited,egyptSites.map(s=>s.n));fill(medievalDone,d.worlds.medieval?.done,medievalSites.map(s=>s.n));fill(medievalVisited,d.worlds.medieval?.visited,medievalSites.map(s=>s.n));fill(stoneDone,d.worlds.stone?.done,stoneSites.map(s=>s.n));fill(stoneVisited,d.worlds.stone?.visited,stoneSites.map(s=>s.n));let r=d.worlds.rome||{},w=d.worlds.weimar||{};fill(romanDone,r.done,romanSites.map(s=>s.n));fill(romanVisited,r.visited,romanSites.map(s=>s.n));fill(weimarDone,w.done,weimarSites.filter(s=>!s.kind).map(s=>s.n));fill(weimarVisited,w.visited,weimarSites.filter(s=>!s.kind).map(s=>s.n));fill(explored,w.explored,[...discoveries,...additions].map(s=>s.n));writing=cleanWriting(d.writing);otherWorlds={...d.worlds};awards={};for(let k of [...eraKeys,"golden"]){let a=d.awards?.[k];if(a&&typeof a.date==='string'&&Number.isFinite(Date.parse(a.date)))awards[k]={date:a.date,errors:Math.max(0,Number(a.errors)||0)};}restoreFinaleProgress(d.finales);iceGames.restore(awards.stone?d.iceScores:null);wearingStoneOutfit=!!awards.stone&&d.player.stoneOutfit===true;wardrobe547=new Set((Array.isArray(d.closet547?.items)?d.closet547.items:[]).filter(id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(garments547,id)));worn547=!wearingStoneOutfit&&wardrobe547.has(d.closet547?.worn)?d.closet547.worn:'';playerName=typeof d.player.name==='string'?d.player.name.slice(0,30):'';travelerId=savedTraveler(d.player);setGraphicsQuality(d.player.quality);switchWorld(d.world==='hall',d.world==='rome',d.world==='stone',d.world==='medieval',d.world==='egypt');equipped550=unlocked550(d.closet547?.equipped550)?d.closet547.equipped550:'';
 loan550=!hall&&['rome','egypt'].includes(era())&&d.closet547?.loan550===era()?era():'';
 if(equipped550){wearingStoneOutfit=false;worn547=''}
 let p=d.position||{},num=(v,max)=>Number.isFinite(v)?Math.max(-max,Math.min(max,v)):0;if(roman&&!d.exam?.active&&!p.discoveryInside&&Math.abs(p.px-26)<4&&Math.abs(p.pz+53)<3.1){p.pz=-48;}
 if(roman&&!d.exam?.active&&p.pz>=-66&&kWallBlocked(p.px,p.pz))p.pz=-62.5;
 if(roman&&!d.exam?.active&&p.pz<-66){
 if(p.kLayout!==2)p.pz-=Math.min(24,(-66-p.pz)*3);
 if(kCartBlocks(p.px,p.pz))p.pz=kLane(p.px,p.pz);
 if(kWallBlocked(p.px,p.pz)){p.px=48;p.pz=-71;}if(!kPass(p.px,p.pz)){p.px=48;p.pz=-96;}
}px=stone&&!hall&&p.px>=66?num(p.px,364.6):num(p.px,hall?22:medieval?medievalBoundary:inWeimar()&&inExtension(p.px,p.pz)?168:66);pz=num(p.pz,egypt?151:roman&&p.pz>64&&p.pz<160&&riverPass(px,p.pz)?160:roman&&p.pz<-66&&kPass(px,p.pz)?143:hall?22:medieval?medievalBoundary:stone&&px>=66?74:66);yaw=num(p.yaw,10000);heading=num(p.heading,10000);if(egypt&&!p.discoveryInside&&!d.exam?.active&&!nilPass(px,pz)){px=15;pz=-146}if(roman&&p.colosseumInside&&!d.exam?.active){colosseumInside=true;if(!colosseumInteriorPass(px,pz)){px=0;pz=-10.7;}}if(stone&&p.cave&&!d.exam?.active){cave=true;caveRoom=d.position?.caveRoom==='shelter'?'shelter':'gallery';px=Math.max(-10,Math.min(10,px));pz=Math.max(-13.5,Math.min(13.5,pz));if(!stonePass(px,pz)){px=0;pz=-9;}}if(medieval&&p.castleInside&&!d.exam?.active){castleInside=true;if(!medievalPass(px,pz)){px=0;pz=-7;}}if(p.discoveryInside&&currentDiscovery()&&!cave&&!castleInside&&!d.exam?.active){discoveryInside=true;if(!discoveryPass(px,pz)){px=0;pz=-5.4;}}if(inWeimar()&&!discoveryInside&&px>=65.58&&!goldenReady()){px=50;pz=12;yaw=heading=Math.PI/2}
 if(inWeimar()&&!d.exam?.active&&(!weimarPass(px,pz)||sites.some(s=>!s.kind&&Math.abs(px-s.x)<3.45&&Math.abs(pz-s.z)<2.95))){
    const startX=px,startZ=pz;
    let placed=false;
    for(let distance=.5;distance<=10&&!placed;distance+=.5){
      for(const [x,z] of [[startX-distance,startZ],[startX+distance,startZ],[startX,startZ-distance],[startX,startZ+distance]]){
        if(!weimarPass(x,z)||Math.abs(z)>=66||x<=-66||(x>=66&&!inExtension(x,z)))continue;
        if(sites.some(site=>Math.abs(site.x-x)<3.5&&Math.abs(site.z-z)<3))continue;
        px=x;pz=z;placed=true;break;
      }
    }
    if(!placed){px=0;pz=0;}
  }
  campGear.boots=campGear.cloak=false;
  if(stone&&!cave&&!hall&&!discoveryInside&&!d.exam?.active){
    const blocked=rockAt(px,pz);
    if(blocked){px=blocked.x;pz=blocked.z+5;yaw=heading=Math.PI;}
    if(px>=66&&p.timeLayout!==2){
      if(px>=310)px-=112;
      else if(px>=198)px=132+(px-198)*66/112;
      else px=66+(px-66)*.5;
    }
    if(px<epochLimit()-.42&&px>=66&&!stonePass(px,pz)){px=px>198?194:Math.round(px);pz=0;}

  }
  if(hall&&Math.hypot(px,pz)<3.1){px=0;pz=-7;}stageIndex=stone&&Number.isInteger(d.exam?.stage)&&stages[d.exam.stage]?d.exam.stage:-1;
 if(stone&&!hall&&!cave&&!discoveryInside&&(px>=epochLimit()-.42||d.exam?.active&&!stageOpen(stageIndex))){
   const i=epochLimit()===66?0:epochLimit()===132?1:2;
   px=stages[i].x;pz=0;yaw=heading=Math.PI/2;
 }
 secondPath=inWeimar()&&d.exam?.cityPart===2;
 if(!hall&&d.exam?.active&&(!inWeimar()||cityOpen(+secondPath)&&copied[+secondPath])&&(stone?stageOpen(stageIndex):fixedStationsComplete(era()))){openedGates.clear();examList=inWeimar()?cityTests[+secondPath]:stageIndex>=0?stageList(stageIndex):worldStations(era());
 document.querySelector('#hud b').textContent='Prüfungspfad · '+(inWeimar()?routeNames[+secondPath]:stageIndex>=0?timeChapters[stageIndex]:eraTitles[era()]);examStep=Math.max(0,Math.min(examList.length,Math.floor(Number(d.exam.step)||0)));examErrors=Math.max(0,Math.floor(Number(d.exam.errors)||0));examMode=true;px=num(px,2.5);pz=Math.max(0,Math.min(examStep*6+5,num(p.pz,examList.length*6+5)));document.querySelector('#progress').textContent='Prüfung: '+examStep+' / '+examList.length;}document.querySelector('#playerLabel').textContent=playerName;resize();closePanel();}catch(e){alert('Spielstand konnte nicht geladen werden. Bitte eine gültige CHRONOS-Datei auswählen.');}}
function schoolSaveCard(full=false){
 return `<section class="schoolSave"><button type="button" onclick="archive543(true)">Auf diesem Gerät sichern</button>
 ${saveOptions()}
 ${full?'<button type="button" onclick="loadSave()">Spielstand laden</button>':''}
 <p id="saveStatus" role="status" aria-live="polite"></p>
 <details><summary>Wie speichere und lade ich mit IServ?</summary>
 <p><b>1. IServ einrichten</b><br>Melde dich in der IServ-App mit deinem eigenen Schulkonto für hs-sophiescholl.net an. Öffne die App „Dateien“. Tippe auf „…“ → „Seitenleiste bearbeiten“. Aktiviere „IServ Schulplattform“ und tippe auf „Fertig“.</p>
 <p><b>2. Deinen Ordner finden</b><br>Öffne unter „Speicherorte“ die IServ Schulplattform. Wähle „Files“ (deine eigenen Dateien). „Groups“ ist für Gruppen. Lege in „Files“ einmal den Ordner „CHRONOS“ an.</p>
 <p><b>3. Sichern</b><br>Wähle beim Speichern diesen Ordner. Prüfe danach in „Dateien“, ob dein Spielstand dort liegt. Behalte deine alte Datei, bis die neue funktioniert.</p>
 <p><b>4. Weiterspielen</b><br>Wähle beim Spielstart „Vorhandenen Spielstand laden“ oder im Zeitreiseprofil „Spielstand laden“. Öffne deinen Ordner und tippe auf deine neueste CHRONOS-Datei (.json oder .txt).</p>
 <p><b>Fehlt „In Dateien sichern“?</b> Lade eine Kopie herunter. Halte die Datei unter „Downloads“ gedrückt und wähle „Bewegen“. Wähle dann deinen IServ-Ordner.</p>
 <button type="button" onclick="saveFile(true)">Kopie herunterladen</button>
 <a href="https://hs-sophiescholl.net/iserv/" target="_blank" rel="noopener noreferrer">IServ der Schule öffnen ↗</a>
 <p>Der Link öffnet die Schulwebsite. Er lädt keine Datei hoch.</p></details></section>`;
}
function saveMenu(){show('<h2>Mein Zeitreiseprofil</h2>'+(awards.golden?`<button onclick="certificate('golden')">Urkunde · Goldene Zwanziger</button>`:'')+(stone&&awards.stone&&!examMode?'<button onclick="iceGames.menu()">★ Minispiele der Jägergruppe</button>':'')+schoolSaveCard(true)+'<h3>Erinnerungsstücke in der Halle</h3>'+Object.entries(hallCollection).map(([k,item])=>'<p>'+(hallRewardsClaimed.has(k)?'✓ ':'🔒 ')+esc(item.name)+'</p>').join('')+'<h3>Urkunden aus den Prüfungspfaden</h3>'+timeChapters.map((title,i)=>results[i]!=null?`<button onclick="certificate(${i})">✓ ${title} · Urkunde ansehen</button>`:`<p>🔒 ${title}</p>`).join('')+Object.entries(eraTitles).map(([k,t])=>'<p>'+ (awards[k]?'🏆':'🔒')+' '+t+' · '+(k==='egypt'?egyptDone.size+'/'+egyptSites.length:k==='medieval'?medievalDone.size+'/'+medievalSites.length:k==='stone'?stoneDone.size+'/'+stoneSites.length:k==='rome'?romanDone.size+'/'+romanSites.filter(s=>!s.kind).length:weimarDone.size+'/5')+' Wissensfragen</p>'+(awards[k]?'<button onclick="certificate(\''+k+'\')">'+(k==='stone'?'Gesamturkunde · Urgeschichte':'Prüfungsurkunde ansehen')+'</button>':'')).join('')+'<p>🏆 Gesamtpokal: '+eraKeys.filter(k=>awards[k]).length+' / '+eraKeys.length+' Portale abgeschlossen. Weitere Welten folgen.</p>'+(eraKeys.every(k=>awards[k])?'<button onclick="certificate(\'all\')">Gesamtpokal ansehen</button>':'')+'<button onclick="closePanel()">Weiterspielen</button>');}
function grandStoneCertificate(name,stamp){
 const cv=document.createElement('canvas');cv.width=3200;cv.height=2260;
 const c=cv.getContext('2d');c.scale(2,2);
 const green='#113c37',gold='#ab7830',cream='#fff5d8',ink='#153e38';
 function grad(x,y,u,v,...colors){const g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
 function poly(color,...pts){c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill()}
 function oval(x,y,w,h,col,rot=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,rot,0,Math.PI*2);c.fill()}
 function bar(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function text(t,x,y,size,color=ink,font='Georgia,serif',width=1340){
  c.textAlign='center';c.fillStyle=color;c.font='bold '+size+'px '+font;c.fillText(t,x,y,width);
 }
 function diamond(x,y,r,col){poly(col,[x-r,y],[x,y-r],[x+r,y],[x,y+r])}
 const metal=grad(30,0,1570,900,'#8d5621','#f9dc88','#a6681c','#fff0ad','#b38032');
 bar(0,0,1600,1130,green);
 for(let i=0;i<4;i++){const m=[16,22,44,51][i];c.strokeStyle=metal;c.lineWidth=i===2?6:2;c.strokeRect(m,m,1600-2*m,1130-2*m)}
 bar(56,56,1488,1018,grad(0,55,0,1075,'#edd9ad','#fff9e9','#fffaed','#f3e2be'));
 for(let i=0;i<2;i++){
  c.save();c.translate(i?1600:0,i?1130:0);if(i)c.rotate(Math.PI);
  for(let x=45;x<1570;x+=20)diamond(x,33,4,metal);
  for(let y=53;y<1090;y+=20)diamond(33,y,4,metal);
  for(let j=0;j<2;j++){
   c.save();if(j){c.translate(1600,0);c.scale(-1,1)}
   poly(green,[55,55],[220,55],[55,220]);
   for(let n=0;n<3;n++)poly('#dab463',[68+n*24,68],[83+n*24,68],[68,83+n*24],[68,68+n*24]);
   for(let n=0;n<9;n++)oval(94+n*8,152-n*8,13,4,'#edcc7b',n%2?.1:-1.6);
   c.restore();
  }c.restore();
 }
 for(const d of [-1,1]){
  c.save();c.translate(800,0);c.scale(d,1);
  c.beginPath();c.moveTo(476,785);c.quadraticCurveTo(790,545,527,271);c.strokeStyle=gold;c.lineWidth=4;c.stroke();
  for(let j=1;j<20;j++){
   const t=j/20,u=1-t,x=u*u*476+2*t*u*790+t*t*527,y=u*u*785+2*t*u*545+t*t*271;
   const a=Math.atan2(-240*u-274*t,314*u-263*t);
   for(const k of [-1,1]){const r=a+k*.75;oval(x+21*Math.cos(r),y+21*Math.sin(r),25,7,j%2?'#b48035':'#c99946',r)}
  }c.restore();
 }
 text('C H R O N O S',800,133,33,green);
 bar(475,157,650,2,gold);diamond(800,158,10,gold);
 text('Gesamturkunde',800,260,94);
 text('R E I S E   D U R C H   D I E   U R G E S C H I C H T E',800,312,21,'#895126','sans-serif');
 if(name)text(name,800,442,76,'#893c29','Georgia,serif',1000);
 bar(320,463,960,2,gold);
 text('hat alle drei Prüfungspfade erfolgreich abgeschlossen.',800,517,35);
 for(let i=0;i<3;i++){
  const x=464+i*336;c.save();c.translate(x,660);
  for(const d of [-1,1])poly('#8a392c',[d*4,50],[d*43,49],[d*64,121],[d*37,110],[d*20,129]);
  for(let n=0;n<40;n++)oval(84*Math.sin(n*Math.PI/20),84*Math.cos(n*Math.PI/20),7,7,'#ad7931');
  oval(0,0,86,86,grad(-62,-60,67,66,'#77461b','#ffdd8d','#a56a26','#ffe59c'));
  oval(0,0,76,76,green);oval(0,0,69,69,'#dfb663');oval(0,0,67,67,green);
  if(!i){
   const a=[[3,-53],[25,-12],[35,24],[19,43],[-12,47],[-34,28],[-28,-5],[-13,-34]];
   a.forEach((v,j)=>poly(['#fbe4af','#c69b58','#91622f','#f4c577'][j%4],v,a[(j+1)%8],[2,11]));
  }else if(i===1){
   bar(-2,-34,4,83,'#ffdb85');oval(0,-39,6,15,cream);
   for(let n=0;n<5;n++)for(const d of [-1,1])oval(d*13,n*13-25,6,16,n%2?'#fbd992':'#d69d42',d*.86);
  }else{
   c.rotate(.45);bar(-8,-33,14,92,'#bf8146');bar(-6,-32,4,89,'#edae5e');
   poly('#d58946',[-36,-37],[10,-37],[42,-50],[42,-3],[9,-14],[-36,-15]);
   poly('#ffde93',[30,-45],[42,-50],[42,-3],[30,-7]);
   for(let j=0;j<4;j++)bar(-12,-37+j*7,22,3,cream);
  }
  c.restore();text(timeChapters[i],x,839,35);
 }
 bar(342,881,916,2,gold);diamond(800,882,10,gold);
 if(stamp)text(new Date(stamp).toLocaleDateString('de-DE'),800,947,30);
 else{bar(665,941,270,2,gold);text('Datum',800,968,19)}
 text('Sophie-Scholl-Schule  ·  Georgsmarienhütte',800,1020,28,green,'sans-serif');
 return cv;
}
function certificate(k,completed=false){
 const chapter=Number.isInteger(k);
 if(chapter?results[k]==null:k==='all'?!eraKeys.every(x=>awards[x]):!awards[k])return;
 const title=k==='golden'?routeNames[1]:k==='weimar'?routeNames[0]:k==='stone'?'Gesamturkunde · Urgeschichte':chapter?timeChapters[k]:k==='all'?'Meister/in aller Zeitportale':eraTitles[k];
 const date=chapter?stageDates[k]:k==='all'?Date.now():awards[k].date;
 const fileKey=chapter?title:k==='stone'?'Gesamturkunde_Urgeschichte':k;
 let cv;
 if(k==='stone')cv=grandStoneCertificate(playerName,date);
 else{
 cv=document.createElement('canvas');cv.width=1600;cv.height=1130;let c=cv.getContext('2d');c.fillStyle='#f8efd9';c.fillRect(0,0,1600,1130);c.strokeStyle='#a57b35';c.lineWidth=12;c.strokeRect(45,45,1510,1040);c.lineWidth=2;c.strokeRect(65,65,1470,1000);c.textAlign='center';function line(t,y,size,color='#263a35'){c.fillStyle=color;c.font=`bold ${size}px Georgia`;c.fillText(t,800,y,1400);}line('C H R O N O S',160,70);line('URKUNDE DER ZEITREISE',240,40);c.fillStyle='#c69a42';c.beginPath();c.moveTo(650,300);c.lineTo(950,300);c.lineTo(920,440);c.quadraticCurveTo(800,580,680,440);c.closePath();c.fill();c.strokeStyle='#c69a42';c.lineWidth=24;for(let x of [650,950]){c.beginPath();c.arc(x,365,65,0,Math.PI*2);c.stroke();}c.fillRect(780,480,40,90);c.fillRect(700,570,200,30);line(playerName||'Zeitforscher/in',700,64);line(title,790,52);
 line(chapter?'Alle Hauptstationen bearbeitet und den Prüfungspfad bestanden.':'Alle Pflichtfragen und die Abschlussprüfung erfolgreich gelöst.',865,29);
 if(date)line(new Date(date).toLocaleDateString('de-DE'),930,30);
 line('Sophie-Scholl-Schule · Georgsmarienhütte · CHRONOS',1000,25);
 }
 const progress=k==='golden'?'Beide Prüfungspfade geschafft!':k==='weimar'?'Der Weg in die Goldenen Zwanziger ist frei. Gehe über die mittlere Brücke nach Osten.':chapter&&!awards.stone?`${results.filter(v=>v!=null).length} von 3 Prüfungspfaden bestanden.`:
   k==='all'?'':`In der Halle wartet dein Erinnerungsstück „${esc(hallCollection[chapter?'stone':k].name)}“.`;
 const actions=completed?`<p>${progress}</p>${unlocked550(k)?`<p><b>Outfit gewonnen · ${historic550[k].name}</b><br>In der Halle unter „Outfit“ verfügbar. Speichere jetzt deinen Fortschritt.</p>`:''}${stone&&awards.stone?'<p>Pokal, Mammut, Steinzeit-Outfit und beide Minispiele sind freigeschaltet.</p>':''}
 ${chapter&&awards.stone?`<button onclick="certificate('stone',true)">Gesamturkunde ansehen und speichern</button>`:''}
 <button onclick="leavePassedExam()">Zur Welt</button><button onclick="closePanel();confirmHallReturn()">Zur Halle</button>`:
 '<button onclick="saveMenu()">Zurück zum Profil</button>';
 show(`<h2>${k==='stone'?esc(title):(completed?'Prüfung bestanden':'Deine Urkunde')+' · '+esc(title)}</h2>
 <img id="certImage" style="width:100%;height:auto" alt="Urkunde · ${esc(title)}">
 <button id="certSave">Urkunde als PNG speichern</button>
 <button id="certPrint">Drucken / als PDF sichern</button>
 <button onclick="window.open('https://hs-sophiescholl.net','_blank')">IServ öffnen und Datei anhängen</button>
 ${actions}`);
 document.querySelector('#certImage').src=cv.toDataURL();document.querySelector('#certSave').onclick=()=>cv.toBlob(b=>downloadFile(b,'CHRONOS_'+safeName()+'_'+fileKey+'_Pokal.png'));document.querySelector('#certPrint').onclick=()=>{
   const style=document.createElement('style');
   style.textContent='@page{size:A4 landscape;margin:8mm}@media print{html,body,#overlay,#panel{height:auto!important;max-height:none!important;max-width:none!important;margin:0!important;padding:0!important;overflow:visible!important}#panel{background:white!important;box-shadow:none!important;border-radius:0!important}#panel #certImage{display:block!important;width:273mm!important;max-width:100%!important;margin:auto!important}}';
   document.head.append(style);window.addEventListener('afterprint',()=>style.remove(),{once:true});window.print();
 };}
function portalStatus(s){if(!portalIsOpen(s))return ' · 🔒';let k=s.n==='Altes Ägypten'?'egypt':s.n==='Die Steinzeit'?'stone':s.n==='Römisches Reich'?'rome':s.n==='Weimarer Republik'?'weimar':s.n==='Mittelalter'?'medieval':null;return k?' · '+(awards[k]?'🏆':(k==='egypt'?egyptDone.size+'/'+egyptSites.length:k==='medieval'?medievalDone.size+'/'+medievalSites.length:k==='stone'?stoneDone.size+'/'+stoneSites.length:k==='rome'?romanDone.size+'/'+romanSites.filter(s=>!s.kind).length:weimarDone.size+'/5')):' · 🔒'}
function inMarsh(){return (kOutside()&&kWater(px,pz))||stone&&!cave&&!discoveryInside&&!examMode&&swamp(px,pz);}
function terrain(x,z){if(egypt)return nilRide?.32+.032*Math.sin(2*sceneTime+pz):0;if(examMode||discoveryInside||hall||cave)return 0;return stone?(x>=199?pitY(x,z):stoneElevation(x,z)):roman?z<-72?kFloor(x,z):colosseumInside?0:bridgeY(x,z)+hillY(x,z):medieval?0:weimarElevation(x,z)}
function wildDecor(){for(let i=0;i<100;i++){let x=Math.sin(i*12.7)*96,z=Math.cos(i*8.9)*96;if(inWeimar()&&(x>64||!safeTree(x,z)))continue;if(Math.hypot(x-px,z-pz)>70||Math.abs(x-32)<7||sites.some(s=>Math.hypot(x-s.x,z-s.z)<8)||Math.abs(x)<8||Math.abs(z)<7)continue;if(i%3===0)tree(x,z);else if(i%3===1)jewel(x,.35,z,.8,.55,.65,roman?'#78874c':'#527b45');else{jewel(x,.15,z,.55,.28,.4,'#a09b88');if(i%2)jewel(x+.6,.3,z,.12,.15,.12,'#e6c65b')}}for(let x=-144;x<144;x+=16)for(let z=-144;z<144;z+=16)if(Math.abs(x)>64||Math.abs(z)>64)poly([[x,-.06,z],[x+16,-.06,z],[x+16,-.06,z+16],[x,-.06,z+16]],'#84975c');}
function hearthFlames(x,y,z,k,seed,t){
  const time=t+seed,wind=.11*Math.sin(time*2.7);
  for(let i=0;i<7;i++){
    const a=2.4*i+seed,r=i===0?0:.26,phase=5.1*time+i*3.7;
    const h=(i===0?1.19:.76)+.14*Math.sin(phase)+.095*Math.cos(phase*1.63);
    const bend=.13*Math.sin(phase*.8)+wind, drift=.09*Math.cos(phase);
    const v=(u,b,w)=>[x+k*(r*Math.cos(a)+u),y+k*b,z+k*(r*Math.sin(a)+w)];
    const ring=(j,l,d)=>v(Math.cos(j*1.257+a)*d+bend*l*l,l*h,Math.sin(j*1.257+a)*d+drift*l);
    for(let j=0;j<5;j++){
      const left=ring(j,0,.135),right=ring(j+1,0,.135),m=ring(j,.27,.172),n=ring(j+1,.27,.172);
      poly([left,right,n,m],'#ff812e');
      poly([m,n,ring(j+1,.61,.087),ring(j,.61,.087)],i%2?'#ffb534':'#ffce54');
      poly([ring(j,.61,.087),ring(j+1,.61,.087),v(bend,h,drift)],'#ff792cd8');
      poly([left,right,ring(j+.5,.55,.18)],'#fff3ab');
    }
  }
  for(let i=0;i<11;i++){
    const f=(t*(.45+.03*i)+i*.618)%1,a=i*2.4+f*2.1;
    const u=x+k*(Math.sin(a)*(.21+.18*f)+wind*f),b=y+k*(.25+1.67*f),w=z+k*Math.cos(a)*.37,d=.023*k*(1-.76*f);
    const c=f<.6?'#ffe593':'#ff9b4ca0';
    poly([[u-d,b,w],[u+d,b,w],[u+wind*d,b+4*d,w]],c);
    poly([[u,b,w-d],[u,b,w+d],[u,b+4*d,w]],c);
  }
}
function fire(x,z){
 const t=hallMotionReduced?0:sceneTime,y=previewFaces?0:terrain(x,z),seed=Math.abs(x*3+z)%6;
 for(let i=0;i<10;i++){
  const a=i*.62832;
  jewel(x+Math.cos(a)*.63,y+.12,z+Math.sin(a)*.63,.19,.14+.04*Math.cos(i*5),.18,i%2?'#846658':'#675449',a);
 }
 for(let j=0;j<3;j++)hallRing(x,z,y+.025,.59+j*.36,1.01+j*.36,['#ff8b3344','#ff993322','#ffad4011'][j],18);
 for(let i=0;i<3;i++){
  const p=localFrame(x,z,Math.sin(i*2.094),Math.cos(i*2.094));
  localBox(p,0,y+.116,.185,.88,.155,.16,'#4b2821');
  localBox(p,0,y+.272,.185,.68,.018,.065,'#e55f24');
 }
 jewel(x,y+.21,z,.39,.11,.39,'#ffb02c');
 hearthFlames(x,y+.25,z,.94,seed,t);
}

const caveExit={n:'Höhle verlassen',x:0,z:-13,kind:'exit',caveAction:leaveCave};
const caveDailyLife={...stoneSites[7],x:-3.35,z:5.25,height:1.75,caveAction:null,
  text:'Dieser Arbeitsplatz zeigt drei Nachbildungen: ein Fell, einen scharfkantigen Steinschaber und einen Korb. Mit einer scharfen Kante konnte man Fleischreste von Tierhäuten entfernen. Aus bearbeiteten Häuten ließ sich Kleidung herstellen. Ein Korb konnte beim Sammeln und Tragen helfen. Solche Arbeiten gehörten neben Jagd und Nahrungssuche zum Alltag.',
  q:'Wozu konnte ein Steinschaber dienen?',a:['Zum Bearbeiten von Tierhäuten','Zum Bemalen der Wand mit Strom','Zum Schmelzen von Eisen'],correct:0,
  material:'Schau auf den Boden. Suche Fell, Steinschaber und Korb am Arbeitsplatz.',
  extra:['Haut, Holz und Pflanzenfasern verrotten leichter als Stein. Deshalb finden Archäologinnen und Archäologen häufiger Steinwerkzeuge als Körbe oder Fellreste.','',
    ['Nenne zwei Gegenstände am Arbeitsplatz und erkläre, wozu sie dienten.','Stell dir vor, deine Gruppe braucht vor dem Winter wärmere Kleidung. Beschreibe zwei Arbeitsschritte. Erkläre, welches Material und welches Werkzeug du dafür brauchst.']]};
const caveSites=[caveExit,caveDailyLife,
  {n:'Tierbilder an der Felswand',x:-4.7,z:12.25,height:3.3,kind:'art',
   text:'Schau zuerst auf die Felswand. Menschen stellten in Höhlen unter anderem Tiere dar. An rundlichen Körpern, Hörnern und Beinen erkennst du Tierumrisse. Die Farben konnten aus farbigen Mineralien oder Holzkohle stammen. Welche Bedeutung einzelne Bilder hatten, wissen wir oft nicht.',
   extra:['Unterscheide Beobachtung und Vermutung. „Ich sehe vier Beine“ ist eine Beobachtung. „Das Bild sollte Glück bei der Jagd bringen“ ist eine Vermutung.','',
     ['Beschreibe, was du auf dem Bild siehst!','Notiere eine Frage zur Bedeutung der Bilder, die sich mit dem Bild allein nicht beantworten lässt.']]},
  {n:'Feuer und Licht',x:4,z:3,height:2.1,kind:'fire',
   text:'Die Feuerstelle im Modell spendet Licht und Wärme. Menschen konnten an Feuer Nahrung garen. In einem geschlossenen Raum kann sich Rauch sammeln. Ein Platz mit Luftzug lässt den Rauch leichter abziehen.',
   extra:['Feuer brauchte Brennstoff. Trockene Zweige konnten leichter Feuer fangen als nasses Holz.','',
     ['Nenne zwei Vorteile des Feuers.','Stell dir vor, Rauch zieht in den hinteren Teil der Höhle. Wo würdest du dich aufhalten? Begründe mithilfe der Hinweise zu Luftzug und Rauch.']]}];
const shelterSites=[caveExit,{...stoneSites[6],x:-2.8,z:6.5},{...caveSites[3],x:4,z:3}];
function enterCave(room='gallery'){
  resetCamera();caveRoom=room;cave=true;px=0;pz=-9;yaw=heading=0;walk=gait=0;
  closePanel();
}
function leaveCave(){
  const entry=caveEntrances[caveRoom];
  cave=false;px=entry.x;pz=entry.z+9;yaw=heading=0;
  resetCamera();cameraDistance=5;walk=gait=0;closePanel();
}
const plants=Array.from({length:460},(_,i)=>({x:Math.sin(i*12.97+1)*100,z:Math.cos(i*7.31+2)*100,i})).filter(p=>p.x<62&&![[28,33],[13,30],[-18,12],[12,-32],[45,-15]].some(([x,z])=>Math.hypot(p.x-x,p.z-z)<6)&&!(p.x>32&&Math.abs(p.z)<4)&&Math.hypot(p.x,p.z)>5&&!stoneSites.some(s=>Math.hypot(p.x-s.x,p.z-s.z)<8));
function stonePass(x,z){
  if(!cave&&x>=epochLimit()-.42)return false;
  if(cave) return Math.abs(x)<caveBounds.x-.98&&z>caveBounds.minZ+1&&z<caveBounds.maxZ-.98&&Math.hypot(x-4,z-3)>1.05&&
    (caveRoom!=='gallery'||Math.hypot(x-caveDailyLife.x,z-caveDailyLife.z)>1.18);
  if(rockAt(x,z))return false;
  if(awards.stone&&partyMembers.some(([u,v])=>Math.hypot(x-u,z-v)<.58&&Math.hypot(x-u,z-v)<Math.hypot(px-u,pz-v)))return false;
  for(const item of campFinds){
    if(!item.gear)continue;
    const dx=Math.abs(x-item.x),dz=Math.abs(z-item.z);
    if(dx<1.12&&dz<.78&&Math.max(dx/1.12,dz/.78)<=Math.max(Math.abs(px-item.x)/1.12,Math.abs(pz-item.z)/.78))return false;
  }
  if(!summerPass(x,z)||Math.hypot(x+35,z-36)<1.79||Math.hypot(x-167,z-12)<1.38||Math.hypot(x-162,z-14.05)<.55)return false;
  return !iceAnimals.some(animal=>iceAnimalOccupies(animal,x,z))&&!plants.some(p=>freeIcePlant(p.x,p.z)&&p.i%3!==0&&Math.hypot(x-p.x,z-p.z)<.55&&['pine','birch'].includes(woodlandType(p.x,p.z)))&&
    !stoneSites.some((s,i)=>i===7||i===6?Math.abs(x-s.x)<3.9&&Math.abs(z-s.z)<2.6:Math.hypot(x-s.x,z-s.z)<(i===2?2.5:1.35));
}
function stoneScene(){
  iceTerrain();
  icePlants();if(px<201)windMeadow();timeVillage();campScenes();drawHuntingParty();
for(const [i,s] of stoneSites.entries()){
    if(s.photo||Math.hypot(px-s.x,pz-s.z)>103)continue;
    if(i===7||i===6)mountainEntrance(s);
    stoneStationModel(s,s===iceMan?8:i);
  }
  for(const s of stoneDiscoveries)stoneDiscoveryModel(s);
  iceFauna();}
let writing={};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function cleanWriting(v){let out={};if(v&&typeof v==='object')for(let [k,r] of Object.entries(v).slice(0,550)){if(r&&Array.isArray(r.answers))out[k]={answers:r.answers.slice(0,12).map(x=>typeof x==='string'?x.slice(0,3000):''),quiz:r.quiz===true,finished:r.finished===true};}return out}
function era(){if(egypt)return "egypt";return medieval?'medieval':stone?'stone':roman?'rome':'weimar'}
function record(s){let k=era()+':'+s.n;return writing[k]??=( {answers:[],quiz:false,finished:false} )}
function allWritten(){return sites.filter(s=>!s.kind).every(s=>record(s).finished)}
const lessons={
'Kolosseum':['Aufführungen in der Arena','Große Sitzreihen umgeben die Arena. Ein Aufzug konnte Tiere und Kulissen aus dem Untergeschoss nach oben bringen. Die heutige Spielszene zeigt einen Einzug.',''],
'Therme':['Vom warmen zum kalten Raum','Das Wasser kam über Leitungen. Ein Feuer erwärmte Luft unter dem Boden. Thermen waren Treffpunkte, an denen Menschen badeten, sich bewegten und unterhielten.',''],
'Wollhaarmammut':['An Kälte angepasst','Kleine Ohren verringern den Wärmeverlust. Das dichte Fell hält Wärme am Körper. Am Modell sind außerdem Rüssel und gebogene Stoßzähne zu erkennen.',''],
'Rentier':['Breite Hufe','Breite Hufe verteilen das Gewicht auf eine größere Fläche. So sinkt das Tier weniger tief in weichen Boden oder Schnee ein.',''],
'Wisent':['Kräftiger Vorderkörper','Das Modell zeigt einen hohen Schulterbereich, längeres Fell am Vorderkörper und zwei kurze gebogene Hörner.',''],
'Höhlenbär':['Knochen als Spuren','Am Modell erkennst du breite Pfoten und einen kräftigen Körper. Knochen zeigen Form und Größe. Der Sachtext erklärt, wovon sich das Tier ernährte und wozu es Höhlen nutzte.',''],
'Höhlenlöwe':['Großkatze der Altsteinzeit','Der bewegliche Körper, die runden Ohren und der lange Schwanz sind am Modell zu erkennen. Höhlenfunde allein verraten nicht, wo das Tier jagte.',''],
'Riesenhirsch':['Breites Geweih','Das Geweih des Riesenhirsches ist im Modell sehr breit und hat große flache Schaufeln. Das Rentiergeweih ist stärker verzweigt und wirkt schmaler.',''],
'Wollnashorn':['Fell und Hörner','Beide Tiere hatten dichtes Fell. Das Nashorn hatte zwei Hörner auf der Schnauze. Das Mammut hatte einen Rüssel und gebogene Stoßzähne.',''],

'Palatin':['Sage und Befund','753 v. Chr. ist das traditionelle Gründungsdatum. Hüttenreste belegen frühe Besiedlung, nicht die Wölfin. Eine gemeinsame Sage konnte Identität stiften.','753 v. Chr. | 509 v. Chr. (traditioneller Beginn der Republik)'],
'Forum Romanum':['Ein Reich wächst','Rom wuchs von einer Stadt zum Mittelmeerreich. Straßen und Schiffe verbanden Provinzen, ermöglichten Handel und Truppenbewegungen.','753 v. Chr. → 509 v. Chr. → 27 v. Chr. → 117 n. Chr.'],
'Legionslager':['Organisation','Eine Legion bestand in der Kaiserzeit aus mehreren Tausend Soldaten, gegliedert in kleinere Einheiten. Die Armee sicherte Grenzen, baute Straßen und führte Kriege.','Typische Sollstärke einer kaiserzeitlichen Legion: ungefähr 5.000 Soldaten; tatsächliche Stärke variierte.'],
'Übungsplatz':['Ausrüstung','Schild schützt, Helm schützt den Kopf, Schwert dient dem Kampf. Training verbessert Ausdauer und Zusammenarbeit. Der Alltag war militärisch geregelt.','Ausrüstung variierte nach Zeit und Einheit.'],
'Stadtviertel':['Wohnen und Gesellschaft','Insula: Mietshaus; domus: wohlhabendes Stadthaus. Thermen dienten Körperpflege und Begegnung. Versklavte Menschen hatten keine persönliche Freiheit.','Vergleich: Mietwohnung / Stadthaus / öffentliche Therme'],
'Villa rustica':['Vom Feld zur Stadt','Getreide wurde geerntet, gelagert und transportiert. Städte brauchten Lebensmittel vom Land; Landgüter brauchten Absatzmärkte.','Ernte → Lager → Transport → Markt'],
'Limes':['Grenze und Austausch','Der Limes überwachte Wege und diente militärischer Sicherung. Handel und Kontakte fanden trotzdem statt. Funde in Kalkriese helfen, Ereignisse der frühen Kaiserzeit zu untersuchen.','Obergermanisch-raetischer Limes: rund 550 km (UNESCO-Welterbe).'],
'Gallisches Dorf':['Comic oder Quelle?','Gallische Siedlungen und römische Herrschaft sind historisch belegt; Zaubertrank und Asterix sind erfunden. Comics können Interesse wecken, müssen aber mit Quellen verglichen werden.','Historischer Kontext ≠ erfundene Handlung'],
'Die ersten Menschen':['Gemeinsam überleben','In Gruppen konnten Menschen Nahrung teilen, Kinder betreuen und sich gegenseitig schützen. Homo sapiens entstand in Afrika.','Homo sapiens: seit ungefähr 300.000 Jahren.'],
'Die ersten Werkzeuge':['Stein als Werkzeug','Eine scharfe Steinkante konnte schneiden oder schaben. Ein Faustkeil konnte für verschiedene Arbeiten dienen. Die Abschlagflächen und die Schneide sind in der Zeichnung markiert.','Stein → Abschlag → scharfe Kante'],
'Nomadentum':['Unterwegs','Ein leichtes Zelt ließ sich abbauen und transportieren. Gruppen wechselten Lagerplätze, wenn Nahrung knapp wurde oder Tiere weiterzogen.','Lagerplatz → Nahrungssuche → neuer Lagerplatz'],
'Tiere der Steinzeit':['Leben in der Kälte','Mammuts hatten dichtes Fell, eine Fettschicht und kleine Ohren. Diese Merkmale verringerten Wärmeverlust.','Wollhaarmammut: Schulterhöhe häufig etwa 3 m, je nach Tier unterschiedlich.'],
'Die Jagd':['Zusammenarbeit','Menschen konnten gemeinsam Tiere beobachten, Aufgaben verteilen und Nahrung teilen. Jagd war gefährlich und nicht immer erfolgreich.','Beobachten → planen → zusammenarbeiten'],
'Jäger und Sammler':['Nahrung im Jahreslauf','Im Sommer konnten je nach Region Beeren, essbare Wurzeln, Kräuter und andere Pflanzen gesammelt werden. Auch Fisch und Fleisch waren mögliche Nahrung.','Nahrung hing von Region und Jahreszeit ab.'],
'Neandertaler':['Verwandte Menschen','Neandertaler und Homo sapiens stellten Werkzeuge her, nutzten Feuer und lebten in Gruppen. Beide waren Menschenarten.','Neandertaler verschwanden vor ungefähr 40.000 Jahren.'],
'Das alltägliche Leben':['Ein Arbeitsplatz am Boden','Ein scharfer Schaber hilft, Reste von der Haut zu lösen. Aus der gereinigten und bearbeiteten Haut kann Kleidung entstehen. Ein Korb dient zum Sammeln und Tragen.','Fell, Schaber und Korb · Nachbildungen'],
'Tierbilder an der Felswand':['Beobachten und deuten','Umrisse, Farben und übermalte Stellen kann man beschreiben. Die Absicht der Menschen hinter den Malereien kennen wir oft nicht.',''],
'Feuer und Licht':['Licht, Wärme und Rauch','Feuer spendet Licht und Wärme und gart Nahrung. Nahe einer Öffnung kann Rauch besser abziehen als tief in der Höhle.',''],
'Circus Maximus':['Die Rennbahn und ihre Kurven','Die Spina trennte die beiden Geraden. Wendemarken zeigten das Ende der Mittelmauer an. Wer eng wendete, konnte Weg sparen, kam der Begrenzung aber besonders nahe.',''],
'Gaius Julius Cäsar':['Macht in der späten Republik','Fragen könnten sich auf Gallien, den Bürgerkrieg oder die lebenslange Diktatur beziehen. Cäsars Aufstieg war Teil der Krise der römischen Republik.',''],

'Ötzi – der Mann aus dem Eis':['Ein Fund im Eis','Kälte verlangsamte die Zersetzung. Ötzi besaß ein Kupferbeil und Steinwerkzeuge. Er lebte in der Kupferzeit, lange nach der Altsteinzeit.','Fund 1991; Lebenszeit ungefähr 3300 v. Chr.'],
'Rathaus':['Vom Kaiserreich zur Republik','Der Kaiser verlor seine Herrschaft. Die Republik wurde ausgerufen. Frauen und Männer konnten 1919 reichsweit wählen; die Verfassung regelte Rechte und Staatsorgane.','9.11.1918 → 19.1.1919 → August 1919'],
'Bahnhof':['Kriegsende und Legende','Hunger, Verletzungen und Arbeitslosigkeit belasteten Menschen. Der Waffenstillstand beendete Kämpfe, der Friedensvertrag regelte Friedensbedingungen. Die Dolchstoßlegende war eine falsche Schuldzuweisung an die Heimat.','11.11.1918 Waffenstillstand; 28.6.1919 Vertragsunterzeichnung.'],
'Zeitungskiosk':['Versailler Vertrag','Gebietsverluste, Kolonialverlust, Heeresbegrenzung und Reparationen belasteten Deutschland. Frankreich wollte Sicherheit vor einem weiteren Angriff.','Heeresobergrenze: 100.000 Mann (Art. 160).'],
'Versammlungshaus':['Gefährdete Demokratie','1920 Kapp-Putsch, 1922 Mord an Rathenau, 1923 Ruhrbesetzung und Hitlerputsch. Ein Generalstreik entzog den Putschisten Unterstützung. Rechtsstaat und Beteiligung schützen demokratische Verfahren.','1920 → 1922 → 1923'],
'Bäckerei':['Kaufkraft','Im Modell reichen 4 Millionen Mark morgens für vier Brote, abends für zwei. Steigende Preise senken die Kaufkraft. Ersparnisse verlieren Wert; Sachwerte können ihren Nutzen behalten.','Modellvergleich mit gleichem Geldbetrag.']};
function lessonArt(s){let n=s.n, caveArt=s.kind==='art'||n==='Das alltägliche Leben', fireArt=s.kind==='fire';let bg=stone?'#b7b28a':roman?'#c5c6a5':'#b8c5c7', scene='';const animal=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#713f2c" stroke="#713f2c" stroke-width="5" stroke-linecap="round"><path d="M0 0 Q28 -24 72 -8 L91 -20 103 -8 91 5 72 8 62 39 53 39 53 12 20 12 10 39 2 39 7 8Z"/><path d="M91 -18 Q104 -40 114 -30 M87 -19 Q90 -42 80 -42 M2 0 L-14 -12" fill="none"/></g>`;const flame=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="12" rx="48" ry="13" fill="#2e2925"/><path d="M-36 13 L35 -4 M-34 -4 L34 13" stroke="#75513a" stroke-width="12" stroke-linecap="round"/><path d="M-23 4 Q-39 -25 -8 -55 Q-13 -23 3 -32 Q22 -51 13 -82 Q53 -40 27 4Z" fill="#e88736"/><path d="M-10 3 Q-19 -15 5 -40 Q5 -14 15 -18 Q27 -5 12 4Z" fill="#ffe19a"/></g>`;if(caveArt||fireArt){bg='#493a32';scene=`<path d="M0 0 H640 V45 L560 69 490 40 410 70 320 38 230 70 130 45 0 90Z" fill="#292724"/><path d="M0 260 L100 220 210 244 330 214 490 240 640 215 V320 H0Z" fill="#77604a"/><ellipse cx="320" cy="160" rx="280" ry="135" fill="#b58a5b" opacity=".55"/>${caveArt?animal(100,130,1.3)+animal(350,150,1.15)+`<g fill="#a95036" transform="translate(275 85)"><ellipse rx="12" ry="17"/><path d="M-12 0 L-25 -14 -29 -8 -13 14 M-9 -10 L-15 -39 -9 -41 -2 -13 M0 -13 L0 -45 7 -45 8 -12 M10 -10 L17 -36 23 -34 17 2 M15 1 L30 -18 35 -13 21 13Z"/></g>`:''}${flame(320,270)}`;}else if(stone){scene=`<path d="M0 165 L110 75 220 160 370 65 640 170 V320 H0Z" fill="#8a927a"/><path d="M0 210 Q240 160 640 205 V320 H0Z" fill="#777e4e"/>`;if(/Tiere|Jagd/.test(n))scene+=animal(150,185,1.8)+animal(410,200,1);else if(/Werkzeuge|Ötzi/.test(n))scene+=`<ellipse cx="320" cy="250" rx="190" ry="42" fill="#817463"/><path d="M180 230 L225 125 270 215 240 249Z" fill="#b8b2a1" stroke="#554e45" stroke-width="4"/><path d="M380 260 L440 110" stroke="#765035" stroke-width="15"/><path d="M410 125 L480 130 465 170 400 150Z" fill="#a66d45"/>`;else scene+=`<path d="M130 245 L240 100 350 245Z" fill="#b9996b"/><path d="M210 245 L240 170 270 245Z" fill="#473b30"/>${flame(420,250)}`;}else if(roman){scene=`<path d="M0 235 H640 V320 H0Z" fill="#b39b78"/><path d="M80 105 L320 35 560 105Z" fill="#a76a50"/><rect x="90" y="105" width="460" height="20" fill="#e6d3ac"/>${[120,210,300,390,480].map(x=>`<rect x="${x}" y="125" width="35" height="112" fill="#e7d6b8"/><rect x="${x-6}" y="230" width="47" height="12" fill="#b8a382"/>`).join('')}<path d="M65 245 H575 L600 265 H40Z" fill="#d5c2a0"/>`;}else{scene=`<path d="M0 240 H640 V320 H0Z" fill="#8d8a80"/>${[40,230,420].map((x,i)=>`<g><rect x="${x}" y="100" width="165" height="140" fill="${['#c4a17d','#d5c5a5','#a7aaa0'][i]}"/><path d="M${x-10} 100 L${x+82} 45 ${x+175} 100Z" fill="#765b50"/>${[0,1,2].map(j=>`<rect x="${x+20+j*45}" y="125" width="25" height="42" fill="#53676b"/>`).join('')}<rect x="${x+65}" y="190" width="35" height="50" fill="#665345"/></g>`).join('')}`;if(n==='Bahnhof')scene+=`<rect x="80" y="205" width="440" height="55" rx="10" fill="#394844"/><rect x="110" y="165" width="85" height="45" fill="#394844"/>${[130,230,420,480].map(x=>`<circle cx="${x}" cy="263" r="18" fill="#393631" stroke="#b2a18c" stroke-width="4"/>`).join('')}`;}return `<figure class="learn-art"><svg viewBox="0 0 640 320" role="img" aria-label="${esc(n)} – schematische Rekonstruktion"><rect width="640" height="320" fill="${bg}"/>${scene}</svg><figcaption><b>${esc(n)}</b> · Didaktische Illustration, keine historische Originalquelle</figcaption></figure>`;}
const crisisEvents=[
  ['März 1920','Kapp-Lüttwitz-Putsch','Ein Generalstreik trägt dazu bei, den Putsch zu stoppen.'],
  ['Juni 1922','Mord an Walther Rathenau','Rechtsextreme ermorden den deutschen Außenminister.'],
  ['Januar 1923','Ruhrbesetzung','Französische und belgische Truppen besetzen das Ruhrgebiet.'],
  ['November 1923','Hitlerputsch','Der Umsturzversuch in München scheitert.']
];
function materialGraphic(site,lesson){
  if(site.n==='Bäckerei'){
    return `<section class="study-material">
      <h4>Brotpreise an einem Tag</h4>
      <table><thead><tr><th>Zeit</th><th>Preis pro Brot</th><th>Geld im Portemonnaie</th></tr></thead>
      <tbody><tr><td>Morgens</td><td>1 Mio. Mark</td><td>4 Mio. Mark</td></tr>
      <tr><td>Abends</td><td>2 Mio. Mark</td><td>4 Mio. Mark</td></tr></tbody></table>
      <p>Die Preise sind Rechenbeispiele. Einen echten Geldschein findest du in der Geldkiste nebenan.</p>
    </section>`;
  }
  if(site.n==='Versammlungshaus'){
    return `<section class="study-material"><h4>Gefährdete Demokratie · 1920 bis 1923</h4>
      <ol class="study-timeline">${crisisEvents.map(([date,event,note])=>`<li><strong>${date} · ${event}</strong><br>${note}</li>`).join('')}</ol>
      <p><a href="https://www.dhm.de/lemo/jahreschronik/1920" target="_blank" rel="noopener">LeMO-Jahreschroniken des Deutschen Historischen Museums</a></p>
    </section>`;
  }
  if(site.n==='Gallisches Dorf'){
    return '<section class="study-material"><h4>Am Hinkelstein</h4><p>Beschreibe Zaun, Tor und Hütten des Spielmodells. Welche Spuren könnten die Pfosten eines Zauns im Boden hinterlassen?</p><p>Der Hinkelstein dient hier als Lernmarker. Viele bekannte aufgerichtete Großsteine stammen aus der Jungsteinzeit und sind älter als die gallische Eisenzeit. Die Figuren im Dorf sind erfunden.</p><p><a href="https://www.bibracte.fr/bibracte-eine-gallische-stadt-unter-dem-wald" target="_blank" rel="noopener">Archäologische Funde und Ausgrabungen in Bibracte</a> </p></section>';
  }
  if(site.n==='Circus Maximus') return '<section class="study-material"><h4>Blick auf die Rennbahn</h4><p>Beobachte am Geländer die Pferde, die Räder und die Kurven. Suche die lange Mittelmauer und die Wendemarken. Das 3D-Modell ist verkleinert.</p></section>';
  if(site.kind==='animal'){
    return '';
  }
  const info=(lesson[2]||'').trim();
  if(!info||info==='Didaktische Rekonstruktion') return '';
  const steps=info.split('→').map(part=>part.trim()).filter(Boolean);
  return `<section class="study-material"><h4>${esc(lesson[0])}</h4>${steps.length>1
    ?`<ol class="study-timeline">${steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>`
    :`<p>${esc(info)}</p>`}</section>`;
}
function openSite(s){if(s.findId)return takeFind547(s);if(nilRide||guardCity(s))return;
  if(s===empireEcho)return empireTalk();
  if(s===republicGate||s===goldenGate)return timeline(+(s===goldenGate));
  if(s===huntingParty){iceGames.menu();return;}
  if(s.kind==='stage'){show('<h2>'+s.n+'</h2><p>'+stageList(s.i).length+' Tore · Beantworte an jedem Tor eine Frage.</p><button onclick="beginExam('+s.i+')">Prüfung starten</button><button onclick="closePanel()">Zurück</button>');return;}
  if(s.kind==="talk"){talkTo(s);return;}
  selectedMarker={name:s.n,until:sceneTime+3.8};
  revealSite(s);
  if(!hall && !O.hidden) selectMusic(era(),s.kind==='district'&&!s.kalk&&!s.bank?'Boulevard':s.n);
}
// Kurztexte und ausdrücklich als Denkbeispiele ausgewiesene Vergleichsfälle.
const timeStudies={
'Die ersten Menschen':['Eine Gruppe teilt die Arbeit. Einige suchen Nahrung. Andere tragen Wasser. Am Lager teilen sie das Essen.','Wie helfen sich die Menschen? Nenne zwei Tätigkeiten.','Sie sammeln Nahrung und holen Wasser. Beides teilen sie.','Am Lager liegen viele zerbrochene Knochen.','Steinabschläge liegen etwas abseits. Beide Spuren können zu verschiedenen Zeiten entstanden sein.','Die Gruppe hatte feste Berufe.','Getrennte Arbeitsplätze sind denkbar. Dieselbe Person könnte aber erst Stein geschlagen und später Knochen geöffnet haben.'],
'Die ersten Werkzeuge':['Eine scharfe Steinkante schneidet Fell in Streifen. Mit einer stumpferen Kante kann man Reste von der Haut schaben.','Womit schneidest du Fell? Beginne mit „Ich brauche …“.','Ich brauche eine scharfe Steinkante.','Eine Kante trägt feine Kratzer.','Beim Versuch entstehen ähnliche Kratzer beim Schaben von Fell und beim Bearbeiten von Holz.','Das Werkzeug diente nur zum Bearbeiten von Fell.','Beide Versuche passen. Reste von Holz oder Tierhaut an der Kante könnten die Deutungen unterschiedlich stark stützen.'],
'Nomadentum':['Viele Gruppen wechseln ihren Lagerplatz. Ziehen die Herden weiter, folgen ihnen die Menschen. So finden sie wieder Nahrung.','Warum zieht eine Gruppe weiter? Beginne mit „Die Herde …“.','Die Herde zieht weg. Die Menschen folgen ihr, um Nahrung zu finden.','Am Fluss liegen mehrere Feuerstellen übereinander.','Tierknochen aus jeder Schicht weisen auf dieselbe Jahreszeit hin.','Viele Feuerstellen beweisen, dass die Menschen das ganze Jahr hier lebten.','Wiederholte Besuche zu einer bestimmten Jahreszeit erklären die Spuren ebenfalls. Funde aus dem Winter könnten für einen längeren Aufenthalt sprechen.'],
'Tiere der Steinzeit':['Das Mammut hat dichtes Fell. Das Fell hält warme Luft am Körper. So verliert das Tier weniger Wärme.','Wie hilft das Fell bei Kälte?','Das dichte Fell hält warme Luft fest.','Unter Wolle bleibt ein warmer Becher länger warm.','Bei einem zweiten Versuch ist die Wolle nass und kühlt schneller ab.','Ein dichter Pelz schützt bei jedem Wetter gleich gut.','Die Feuchtigkeit verändert das Ergebnis. Ein Becher erzeugt anders als ein Tier keine eigene Wärme.'],
'Die Jagd':['Jäger sehen mehrere Hufspuren im Boden. Die Reihenfolge und die Richtung der Abdrücke zeigen, wohin die Tiere liefen.','Woran erkennst du, wohin die Herde lief?','Ich folge den Hufabdrücken und achte auf ihre Richtung.','Eine Reihe von Hufabdrücken führt zur Furt.','In der Nähe liegt eine Speerspitze. Eine Furt ist eine flache Stelle im Fluss.','An der Furt wurde ein Tier erfolgreich erlegt.','Spuren und Spitze passen zu einer Jagd. Die Spitze kann auch verloren gegangen sein. Ein Knochen mit passender Verletzung wäre stärker.'],
'Jäger und Sammler':['Menschen sammelten Beeren und Nüsse von wilden Sträuchern. Sie jagten auch Tiere. Dafür brauchten sie keinen eigenen Acker.','Nenne zwei Lebensmittel, die man sammeln konnte.','Beeren und Nüsse wuchsen wild.','Im Lager finden sich 80 Knochenstücke und zwei Nussschalen.','Weiche Pflanzenreste verrotten schnell. Ein Knochen kann in viele Stücke zerbrechen.','Die Gruppe aß vierzigmal so viel Fleisch wie Nüsse.','Stückzahlen sind keine Mahlzeiten. Knochen bleiben leichter erhalten und können mehrfach gezählt werden.'],
'Neandertaler':['Neandertaler und Homo sapiens waren verschiedene Menschenformen. Beide nutzten Feuer an ihren Lagerplätzen. Feuer spendete Wärme und Licht.','Was konnten beide Menschenformen? Nenne einen Nutzen.','Beide nutzten Feuer, zum Beispiel zum Wärmen.','Zwei Lager enthalten Feuerstellen und bearbeitete Steine.','Nur an einem Ort sind auch Knochen gefunden worden, die eine Menschenform erkennen lassen.','Eine Feuerstelle verrät, welche Menschenform hier lebte.','Beide nutzten Feuer. Erst weitere sicher zugeordnete Spuren wie menschliche Knochen helfen bei der Zuordnung.'],
'Das alltägliche Leben':['Mit einem Schaber reinigten Menschen Tierhäute. Mit einer Nadel konnten sie Fellstücke verbinden. So entstand warme Kleidung.','Was machten die Menschen zuerst mit dem Schaber und dann mit der Nadel?','Sie reinigten die Haut und nähten die Stücke zusammen.','Neben einer Feuerstelle liegen eine Nadel und bearbeitete Fellreste.','Für Kleidung, Beutel und Zeltdecken mussten Häute verbunden werden.','Hier wurde ein Wintermantel genäht.','Die Werkzeuge passen zur Fellverarbeitung. Erst ein erhaltener Ärmel oder ein Schnittmuster würde besonders für Kleidung sprechen.'],
'Im Langhaus':['Dicke Holzpfosten trugen das Dach. Wenn das Holz verfault, bleiben dunkle Stellen im Boden. Reihen solcher Pfostenlöcher zeigen die Form des Hauses.','Welche Spur zeigt, wo das Haus stand?','Reihen von Pfostenlöchern zeigen den Grundriss.','Zwei Reihen dunkler Bodenflecken begrenzen einen langen Raum.','Im Spiel stehen hinten Tiere. In diesem Beispiel fehlen dort Spuren von Mist oder Zäunen.','Im hinteren Teil lebte sicher Vieh.','Die Pfosten zeigen den Bau. Ein Lagerraum wäre ebenfalls denkbar. Erhaltene Mistspuren würden die Stallidee stärken.'],
'Vom Wald zum Kornfeld':['Menschen räumten Bäume und Sträucher weg. Sie säten Getreide. Nach der Ernte hoben sie Körner auf. Diese Saat brauchten sie im nächsten Jahr.','Warum durfte man nicht alle Körner essen?','Ein Teil der Körner wurde als Saat gebraucht.','Unter einem alten Acker liegt eine Schicht Holzkohle.','In der Nähe wachsen nach einem natürlichen Waldbrand Gräser. Auch beim absichtlichen Abbrennen entsteht Kohle.','Die Holzkohle beweist absichtliche Brandrodung.','Beide Feuerarten hinterlassen Kohle. Gleichzeitige Hackspuren und wiederholte Aussaat würden gezielte Nutzung wahrscheinlicher machen.'],
'Die Herde am Dorf':['Rinder geben Milch. In alten Töpfen können winzige Reste von Milchfett bleiben. So erfahren wir, dass Menschen Milch verarbeitet haben.','Was kann in einem alten Topf auf Milch hinweisen?','Milchfett kann im Ton erhalten bleiben.','Ein Topf enthält Spuren von Milchfett.','Im Dorf gibt es Knochen von Rindern und Ziegen. Auch Ziegen geben Milch.','Alle Menschen im Dorf tranken täglich frische Kuhmilch.','Das Fett spricht für Milchnutzung. Tierart, Häufigkeit und Verarbeitung zu Käse bleiben offen.'],
'Ton und Fäden':['Man formte Ton und brannte ihn hart. Gewichte aus Ton hielten Fäden am Webstuhl straff. So ließ sich Stoff weben.','Warum hingen Gewichte an den Fäden?','Sie hielten die Fäden straff.','Durchbohrte Tonstücke liegen in einer Reihe.','Anderswo hängen ähnliche Gewichte an einem Netz. Holz und Fäden sind hier vergangen.','In diesem Raum stand sicher ein Webstuhl.','Die Reihe passt zu einem Webstuhl. Auch ein abgelegtes Netz ist denkbar. Pfostenspuren eines Rahmens könnten helfen.'],
'Ötzi – der Mann aus dem Eis':['Ötzi lebte vor über 5 000 Jahren. Er trug ein Beil aus Kupfer und Werkzeuge aus Stein. Menschen nutzten also schon vor der Bronzezeit Metall.','Welche zwei Werkstoffe hatte Ötzi bei sich?','Kupfer und Stein.','Zu Ötzis Ausrüstung gehörten Kupfer und Feuerstein.','Bronze ist meist eine Mischung aus Kupfer und Zinn. Ein einzelner Fund zeigt nur einen Ausschnitt.','Mit dem ersten Metall endete die Nutzung von Stein sofort.','Die Ausrüstung widerlegt einen plötzlichen Wechsel. Das Kupferbeil allein belegt auch keine Herstellung von Bronze.'],
'Die Werkstatt der Bronzezeit':['Kupfer und Zinn ergeben zusammen Bronze. Eine Person übt das Gießen immer wieder. So beherrscht sie diese Arbeit besonders gut. Das nennt man Spezialisierung.','Erkläre Spezialisierung am Beispiel des Gießens.','Wer oft Metall gießt, lernt diese Arbeit besonders gut.','In einem Haus stehen sechs Gussformen. Andere Häuser haben keine.','Dort liegen auch Mahlsteine für Getreide. Formen können gelagert oder weitergegeben werden.','In diesem Haus arbeiteten ausschließlich hauptberufliche Metallgießer.','Viele Formen sprechen für einen Schwerpunkt. Mahlsteine passen zu weiteren Tätigkeiten. Über die Arbeitszeit sagen die Funde wenig.'],
'Tausch über weite Wege':['Metall aus verschiedenen Bergen kann sich unterscheiden. Ein Vergleich zeigt, woher das Metall stammen könnte. Händler konnten es mehrmals tauschen.','Was verrät der Vergleich von Metall?','Er gibt einen Hinweis auf die Herkunft.','Das Kupfer im Ring ähnelt Erz aus einem 300 km entfernten Bergwerk.','Der Ring könnte über mehrere Dörfer getauscht oder aus altem Metall gegossen worden sein.','Die Besitzerin des Rings war selbst am Bergwerk.','Der Vergleich betrifft das Material. Tausch und Wiederverwendung erklären die Entfernung ohne eine Reise der Besitzerin.'],
'Das Rätsel von Nebra':['Auf der Himmelsscheibe sind goldene Punkte und eine Sichel zu sehen. Viele deuten die Punkte als Sterne. Sehen und Deuten sind zwei verschiedene Dinge.','Was siehst du? Was könnten die Punkte bedeuten?','Ich sehe Punkte. Vielleicht stellen sie Sterne dar.','Auf der Scheibe sind Punkte und eine Sichel zu erkennen.','Die Scheibe wurde mehrfach verändert. Ein heutiges Foto zeigt nur einen Zustand.','Das Foto erklärt genau, wozu die Scheibe immer diente.','Die Formen erlauben eine Deutung als Himmel. Veränderungen könnten auf andere Nutzungen hinweisen. Ein Ablauf ist nicht zu sehen.'],
'Im Kupferbergwerk':['Im Berg führten Gänge unter die Erde. Am Mitterberg bauten Menschen Kupfererz ab. In Hallstatt gewannen sie Salz. An beiden Orten brauchten sie Licht.','Was war gleich und was holten die Menschen jeweils aus dem Berg?','Beide Gruppen arbeiteten unter Tage. Sie gewannen Kupfererz oder Salz.','In Hallstatt blieb ein Tragsack aus Leder erhalten. Dort wurde Salz abgebaut.','Das Modell zeigt einen Kupferstollen am Mitterberg. In beiden Bergwerken mussten Lasten nach draußen.','Der Sack beweist, wie alle Menschen am Mitterberg Erz trugen.','Die gleiche Transportaufgabe macht den Vergleich sinnvoll. Ein Fund aus dem Salzbergwerk belegt aber keine einheitliche Technik im Kupferbergwerk.'],
'Tierbilder an der Felswand':['Auf der Wand erkennst du Tierumrisse. Die Menschen malten mit Farben aus der Natur. Den Grund kennen wir nicht sicher.','Beschreibe eine Form, die du erkennst.','Ich erkenne den Umriss eines Tieres mit Beinen.','Auf der Wand sieht man Tiere.','Im Bild fehlen Angaben zu Ort und Zeitpunkt.','Das Bild zeigt eine ganz bestimmte Jagd.','Ein Tierbild kann eine Erinnerung oder eine erfundene Szene sein.'],
'Feuer und Licht':['Das Feuer wärmt und leuchtet. Rauch kann in der Höhle bleiben. Frische Luft ist wichtig.','Nenne einen Vorteil und eine Gefahr.','Feuer wärmt. Rauch kann gefährlich sein.','Am Eingang zieht Rauch leichter ab.','Weiter hinten ist die Gruppe besser vor Wind geschützt.','Ganz hinten ist immer der beste Feuerplatz.','Windschutz ist hilfreich. Ohne Luftaustausch kann Rauch gefährlich werden.']
};
const fieldAnimals={
'Wollhaarmammut':['Ein dichtes Fell schützt das Mammut vor Kälte. Die Stoßzähne sind lang und gebogen.','Ein Stoßzahn liegt im Lager.','Menschen konnten Elfenbein auch von bereits toten Tieren sammeln.','Die Gruppe hat selbst ein Mammut erlegt.','Der Zahn belegt den Umgang mit Elfenbein. Seine Herkunft bleibt unklar.'],
'Rentier':['Rentiere ziehen oft in Herden. Sie haben breite Hufe und tragen ein Geweih.','Viele Rentierknochen liegen am Fluss.','Herden nutzen bestimmte Übergänge immer wieder.','Die Knochen stammen alle von einem Jagdtag.','Auch viele einzelne Aufenthalte könnten die Ansammlung erklären.'],
'Wollnashorn':['Es hatte dichtes Fell und zwei Hörner. Mit dem breiten Maul fraß es Pflanzen.','Das Modell zeigt zwei Hörner.','Am Schädel sind Ansatzstellen erkennbar. Horn bleibt seltener erhalten als Knochen.','Die genaue Länge beider Hörner lässt sich immer am Schädel ablesen.','Die Ansätze geben die Lage an. Die Länge muss durch erhaltene Hörner verglichen werden.'],
'Wisent':['Das Tier hat kräftige Schultern und kurze gebogene Hörner. Es frisst Pflanzen.','Eine Höhlenzeichnung zeigt einen hohen Rücken.','Auch andere Wildrinder haben Hörner. Zeichnungen können Merkmale übertreiben.','Jedes Bild eines gehörnten Tieres zeigt einen Wisent.','Die Rückenlinie hilft beim Vergleich. Hörner allein reichen für die Bestimmung nicht.'],
'Höhlenbär':['Viele Höhlenbären ruhten im Winter in Höhlen. Sie fraßen vor allem Pflanzen.','In einer Höhle liegen viele Bärenknochen.','Kranke Tiere konnten auch während der Winterruhe sterben.','Menschen erlegten alle Bären in dieser Höhle.','Natürlicher Tod ist möglich. Schnittspuren könnten eine spätere Bearbeitung zeigen.'],
'Höhlenlöwe':['Der Höhlenlöwe war eine große Raubkatze. Er hatte lange Eckzähne.','Ein Löwenknochen liegt nahe einer Feuerstelle.','Die Höhle wurde in verschiedenen Zeiten genutzt.','Löwen und Menschen lebten dort gleichzeitig.','Räumliche Nähe belegt keine Gleichzeitigkeit. Man muss die Schichten und das Alter vergleichen.'],
'Riesenhirsch':['Männliche Riesenhirsche trugen ein sehr breites Geweih. Es wog viel.','Ein breites Geweih fällt auf.','Hirsche werfen Geweihe ab. Menschen konnten sie aufheben.','Ein Geweih im Lager beweist eine erfolgreiche Jagd.','Ein abgeworfenes Geweih liefert das gleiche Material ohne Jagd.']
};
for(const [n,[a,b,c,d,e]] of Object.entries(fieldAnimals))timeStudies[n]=[a,'Nenne ein Merkmal oder eine Gewohnheit des Tieres.',a,b,c,d,e];
const paths543=['Basis','Fortgeschritten','Experte'],colors543=['#196344','#96400a','#164d8b'],light543=['#e3f4e8','#ffedda','#e5efff'];
function work543(n,i){
 const k=era()+':'+n,base=writing[k]??={answers:[],quiz:false,finished:false};
 const id=k+' · '+paths543[i];
 if(!writing[k+' · Fortgeschritten'])writing[k+' · Fortgeschritten']={...base,answers:base.answers.slice()};
 return writing[id]??={answers:[],quiz:false,finished:false}
}
function credit543(n,r){
 const v=writing[era()+':'+n];
 v.finished=true;v.quiz=r.quiz;v.answers=r.answers.slice()
}
function choose543(n,go,optional=false,display=n){
 const desc=['Kurzer Text und eine Satzhilfe','Material vergleichen und Zusammenhänge erklären','Belege abwägen und ein Urteil begründen'];
 show('<div class="learn-kicker">CHRONOS · DEIN LERNWEG</div><h2>'+esc(display)+'</h2><p>Wähle dein Niveau. Du kannst jederzeit wechseln.'+(optional?'':' Deine Texte bleiben je Stufe erhalten. Ein Abschluss genügt.')+'</p>'+paths543.map((v,i)=>{
 const r=optional?null:work543(n,i);
 return '<button data-pick="'+i+'" style="display:block;text-align:left;border:0;border-left:8px solid '+colors543[i]+';width:100%;margin:10px 0;padding:16px;background:'+light543[i]+';color:'+colors543[i]+'"><b style="font-size:21px">'+v+(r?.finished?' · ✓ geschafft':r?.answers.some(Boolean)||r?.quiz?' · weiterarbeiten':'')+'</b><br>'+desc[i]+'</button>'}).join('')+'<button onclick="closePanel()">Zurück</button>');
 P.querySelectorAll('[data-pick]').forEach((b,i)=>b.onclick=()=>go(i))
}
function frame543(i,go){
 const nav=document.createElement('nav');
 nav.style.cssText='position:sticky;top:0;z-index:9;display:flex;flex-wrap:wrap;gap:4px;padding:5px;background:#fffaf0;border-bottom:4px solid '+colors543[i];
 nav.setAttribute('aria-label','Lernniveau wechseln');
 paths543.forEach((v,j)=>{let b=document.createElement('button');b.type='button';b.textContent=(j===i?'✓ ':'')+v;b.setAttribute('aria-pressed',String(j===i));b.style.cssText='flex:1 1 auto;width:auto;min-height:44px;font:bold 16px system-ui;margin:0;padding:7px;border-radius:8px;border:1px solid '+colors543[j]+';color:'+(j===i?'white':colors543[j])+';background:'+(i===j?colors543[j]:light543[j]);if(i!==j)b.onclick=()=>go(j);nav.append(b)});
 P.prepend(nav);
 P.querySelectorAll('h2,h3,.learn-kicker').forEach(e=>e.style.setProperty('color',colors543[i],'important'));
 P.querySelectorAll('#writingTasks label,.source,.study-material,figure,.lvl543').forEach(e=>{e.style.setProperty('border-left','5px solid '+colors543[i],'important');e.style.setProperty('background-color',light543[i],'important');e.style.padding='14px'});
 P.querySelectorAll('textarea,button,summary,#learnQuiz,#solution,#copyPage').forEach(e=>e.style.scrollMarginTop='104px');P.scrollTop=0
}
function study543(s,i){
 const [short,q,answer,a,b,claim,model]=timeStudies[s.n];
 const evidence={
 'Die ersten Menschen':'Vergleiche das Alter beider Fundschichten. Verschiedene Zeiten würden gegen eine gemeinsame Arbeitsteilung sprechen.',
 'Die ersten Werkzeuge':'Fasern von Tierhaut an der Schneide würden die Fellbearbeitung stützen, eine weitere Verwendung aber nicht ausschließen.',
 'Nomadentum':'Vergleiche die Jahreszeiten, aus denen Reste der Nahrung stammen. Wiederkehrende Sommerfunde sprechen für saisonale Besuche.',
 'Tiere der Steinzeit':'Vergleiche die Abkühlung bei gleicher Windstärke mit nasser und trockener Wolle. Nur die Feuchtigkeit darf sich ändern.',
 'Die Jagd':'Eine passende Verletzung an einem gleich alten Tierknochen würde die Jagdthese stärken.',
 'Jäger und Sammler':'Verkohlte Pflanzenreste aus gesiebter Erde könnten zusätzliche Nahrung sichtbar machen.',
 'Neandertaler':'Sicher datierte menschliche Überreste aus der gleichen Schicht wären ein wichtiger Hinweis.',
 'Das alltägliche Leben':'Eine erhaltene Naht an einem Ärmel wäre aussagekräftiger als eine lose Nadel.',
 'Im Langhaus':'Prüfe Bodenproben aus beiden Hausteilen. Konzentrierte Spuren von Tierkot im hinteren Bereich sprächen für einen Stall.',
 'Vom Wald zum Kornfeld':'Zeigen zeitgleiche Baumstümpfe Werkzeugspuren? Das spräche für Rodung, ließe aber die Brandursache weiter offen.',
 'Die Herde am Dorf':'Untersuche mehrere Gefäße aus anderen Haushalten. Ähnliche Spuren würden eine weitere Verbreitung stützen.',
 'Ton und Fäden':'Ein erhaltener Rahmen mit befestigten Fäden und Gewichten spräche für Webarbeit.',
 'Ötzi – der Mann aus dem Eis':'Vergleiche gleich alte Fundorte. Weitere Mischungen aus Stein und Metall würden die gleichzeitige Nutzung auch für andere Gruppen belegen.',
 'Die Werkstatt der Bronzezeit':'Metallreste in den Formen würden das Gießen belegen. Die Arbeitsdauer bliebe unklar.',
 'Tausch über weite Wege':'Zwischenstationen mit ähnlichen Metallfunden würden eine Tauschkette plausibel machen, ohne den Reiseweg einer Person zu belegen.',
 'Das Rätsel von Nebra':'Untersuche, welche Teile später hinzugefügt wurden. Das könnte auf veränderte Vorstellungen hindeuten.',
 'Im Kupferbergwerk':'Ein Tragsack mit Erzresten aus einem datierten Stollen am Mitterberg wäre ein direkterer Beleg.'
 };
 const texts=i===0?'<p>'+esc(short)+'</p><p><b>Satzhilfe</b> · '+esc(answer.split(' ').slice(0,2).join(' '))+' …</p>':
 '<p><b>A</b> · '+esc(a)+'</p><p><b>B</b> · '+esc(b)+'</p>'+(i===2?'<p><b>Prüfe diese Behauptung</b><br>„'+esc(claim)+'“</p><p>Ein Hinweis kann für mehrere Erklärungen sprechen. Unterscheide, was du belegen kannst und was offenbleibt.</p>':'');
 return {html:'<section class="lvl543"><b>'+paths543[i]+' · '+(i===0?'Kurz gelesen':'Denkbeispiel zum Vergleichen')+'</b>'+texts+'</section>',
 tasks:i===0?[q]:i===1?['Vergleiche A und B. Erkläre in eigenen Worten, was du durch B über A erfährst.']:['Analysiere A und B. Welche Beobachtung stützt die Behauptung und welche schränkt sie ein?','Beurteile die Behauptung. Begründe mit beiden Hinweisen, prüfe eine andere Erklärung und nenne einen weiteren Beleg, der dir helfen würde.'],
 sample:i===0?[answer]:[a+' '+b,model].concat(i===2?[evidence[s.n]||'Ein weiterer Beleg sollte zwischen den Erklärungen unterscheiden. Beschreibe, welches Ergebnis für welche Erklärung sprechen würde.']:[])}
}
function side543(s,i){
 const go=j=>side543(s,j);
 if(i==null)return choose543(s.n,go,true);
 show('<h2>'+esc(s.n)+'</h2>'+(s.picture?timePhoto(s.picture,'Vergleiche das Bild mit dem Spielmodell.'):'')+'<section class="lvl543"><b>'+paths543[i]+'</b><p>'+esc(i===0?s.text.split(/(?<=\.) /).slice(0,2).join(' '):s.text)+'</p><h3>Entdeckerfrage</h3><p>'+esc(i===0?'Nenne ein Merkmal. Beginne mit „Ich erkenne …“':i===1?(s.question||'Erkläre die Bedeutung dieser Spur für den Alltag.')+' Vergleiche dazu Text und Modell.':'Prüfe den Aussagewert der Darstellung. Was stützt der Text, was hat das Spiel ergänzt? Entwickle eine zweite plausible Darstellung und begründe, welcher Fund bei der Entscheidung helfen würde.')+'</p><details><summary>Denkhilfe</summary>'+esc(i===2?'Trenne zuerst sichtbare Eigenschaften von vermuteten Handlungen.':s.hint||s.text)+'</details></section><button onclick="closePanel()">Weiter erkunden</button>');frame543(i,go)
}

function revealSite(s,level){if(guardCity(s))return;
 const change=j=>revealSite(s,j);
 if(stone&&!hall&&s.kind==='stone-info'&&!s.gear)return side543(s,level);
 const river=egypt&&egyptSites.includes(s);const graded=river||stone&&!hall&&Object.hasOwn(timeStudies,s.n)&&(cave||s.n!=='Das alltägliche Leben');
 if(graded&&level==null)return choose543(s.n,change,false,river?riverTitle(s):s.n);
 const lesson543=river?riverCourse(s,level):graded?study543(s,level):null;
 if(s.ferry)return nilCross(s);
  if(s.gear){gearPanel(s);return;}
  if(s.hint&&s.kind==='stone-info'){
    show(`<h2>${esc(s.n)}</h2><p>${esc(s.text)}</p>${s.picture?timePhoto(s.picture,"Vergleiche das Bild mit dem Spielmodell."):""}<h3>Dein Entdeckerauftrag</h3><p>${esc(s.question||'Wie könnte eine Familie das Fell nutzen?')}</p><details><summary>Idee vergleichen</summary><p>${esc(s.hint)}</p></details><button onclick="closePanel()">Weiter erkunden</button>`);return;
  }
  if(s.kind==='stone-info'||s.kind==='world-info'){
    show(`<h2>${esc(s.n)}</h2><p>${esc(s.text)}</p><button onclick="closePanel()">Weiter erkunden</button>`);
    return;
  }
if(s===colosseumDoor){enterColosseum();return;}if(s===colosseumExit){leaveColosseum();return;}if(s.kind==='discovery-door'){enterDiscovery();return;}if(s===discoveryExit){leaveDiscovery();return;}if(s.kind==='discovery-study'){openDiscovery();return;}if(s===medievalDoor){enterMedievalCastle();return;}if(s===medievalExit){leaveMedievalCastle();return;}if(hall||s.kind==='exit'||(stone&&!cave&&s.n==='Das alltägliche Leben'))return oldOpenSite(s);let main=!s.kind,quizRequired=main||s.kind==='district',r=record(s),l=s.takeaway?[s.n,s.takeaway,'']:(medieval?[s.n,s.answer,'']:lessons[s.n])||[s.n,s.text|| (s.kind==='art'?'Beschreibe Tiere, Farben und Formen. Die Bedeutung der Bilder ist nicht sicher bekannt.':'Feuer spendete Wärme und Licht; Rauch war gefährlich.'),'Didaktische Rekonstruktion'];let tasks=s.extra?.[2]||[s.task||(s.kind==='art'?'Beschreibe die Höhlenbilder.':'Nenne zwei Vorteile und eine Gefahr des Feuers.')];if(s.kind==='animal'&&animalReading[s.n]?.imagined)tasks=[...tasks,animalReading[s.n].imagined];if(graded){
 r=work543(s.n,level);
 if(level===1)tasks=[...tasks,...lesson543.tasks];
 else tasks=lesson543.tasks;
 if(level===0)l=[s.n,river?lesson543.short:timeStudies[s.n][0],''];
 }
 if(main)visited.add(s.n);let title=(routeNumber(s)?routeNumber(s)+' · ':'')+s.n;const romVisual=s.bank?riverStudy(s):s.kalk?kalkPhoto(s):roman?romanMaterial(s)+romePhoto(s):'';
if(river){title=riverTitle(s);l[0]=title}if(graded)title+=' · '+paths543[level];
const contextText=s.context||readingContexts[s.n];
const dossierContent=quellenAtelier(s);
const sourceContent=(medieval||roman||stone)&&s.kind!=='art'&&dossierContent
  ?'<details class="medieval-source-details"><summary>Originalquelle und Quellenauftrag für Interessierte</summary>'+dossierContent+'</details>'
  :dossierContent;
const material=egypt?nilStudy(s):(s.bank||s.kalk)?'':medieval?medievalMaterial(s):materialGraphic(s,l);
const animalPortrait=s.image? `<figure class="learn-art"><img src="assets/tier-${s.image}.jpg" alt="Illustration von ${esc(s.n)}" style="display:block;width:100%;max-height:300px;object-fit:contain"><figcaption>Didaktische Tierillustration</figcaption></figure>`:'';
const lessonMaterial=material?(stone?'':'<h3>Material zum Untersuchen</h3>')+material:'';
show(`<h2>${esc(title)}</h2>${siteIntro(s)}${stone&&!cave&&s.n==='Neandertaler'?'<button onclick="enterCave(&quot;shelter&quot;)">Felsunterstand betreten</button>':''}<div class="learn-kicker">CHRONOS · LERNATELIER</div>${romVisual}${stone?s.photo?timeVisual(s):stonePanelVisual(s):''}${animalPortrait}${lesson543?.html||""}${graded&&level===0?"":animalReadingPanel(s)}${medieval?medievalReadingBlock(s):''}${graded&&level===0?(river?lessonMaterial:""):`${sourceContent}${!roman&&!stone&&s.n==='Rathaus'?'<p class="source"><strong>Gebäude im Spiel</strong> Die Fassade ist dem neugotischen Rathaus am Weimarer Markt nachempfunden. Der Bau stammt aus dem Jahr 1841. <a href="https://stadt.weimar.de/de/datei/anzeigen/id/12537%2C48/februar_2023.pdf" target="_blank" rel="noopener">Foto der Stadt Weimar</a></p>':''}${(!egypt&&!quellenDossiers[s.n]&&!roman&&!medieval&&!stone&&!s.kind)?lessonArt(s):''}${caveSites.includes(s)?'':workshopMaterial(s)}<p>${esc(s.text||l[1])}</p>${contextText?`<p>${esc(contextText)}</p>`:""}${s.extra?.[0]?`<h3>Historischer Hintergrund</h3><p>${s.extra[0]}</p><div class="source">${stone&&s.material?'<strong>So gehst du vor</strong><br>':''}${s.material??''}${s.extra[1]}</div>`:''}${lessonMaterial}${stone&&s.n==='Die ersten Werkzeuge'?toolFolderTask:''}`}<h3>Schreibaufträge</h3><p>Schreibe in eigenen Worten. Vergleiche danach deine Antworten mit der Musterlösung. Schreibe deinen überprüften Text ins Heft. Erst mit „Ich habe verglichen und abgeschrieben“ schließt du die Station ab.</p><div id="writingTasks"></div>${quizRequired?`<h3>Wissensfrage</h3><p>${esc(s.q)}</p><div id="learnQuiz"></div>`:''}<p id="learnStatus"></p><button id="unlock">Musterlösung zum Vergleichen öffnen</button><div id="solution"></div>${schoolSaveCard()}<button onclick="closePanel()">Zurück zur Welt</button>`);if(stone&&!s.photo) startStonePreview(P,s);
if(graded)frame543(level,change);
const sourceAnswer = document.querySelector('#quellen-antwort');
if (sourceAnswer) {
  const sourceRecord = record({n:s.n+':Quellenatelier'+(graded&&level===2?' · Experte':'')});
  sourceAnswer.value = sourceRecord.answers[0] || '';
  sourceAnswer.addEventListener('input', () => { sourceRecord.answers[0] = sourceAnswer.value; });
}
let status=document.querySelector('#learnStatus'),sol=document.querySelector('#solution');function ready(){return (!quizRequired||r.quiz)&&tasks.every((_,i)=>(r.answers[i]||'').trim().length>0)}const unlockBtn=P.querySelector('#unlock'),quizBox=P.querySelector('#learnQuiz');
const waiting=()=>tasks.findIndex((_,i)=>!(r.answers[i]||'').trim());
function update(){
 const i=waiting(),pending=quizRequired&&!r.quiz;
 status.textContent=ready()?'✓ Alles beantwortet. Vergleiche jetzt mit der Musterlösung.':i>=0?'Bitte beantworte Schreibauftrag '+(i+1)+'.'+(pending?' Danach kommt die Wissensfrage.':''):'✓ Alle Texte sind eingetragen. Wähle noch die richtige Antwort auf die Wissensfrage.';
 status.style.cssText='padding:12px;border-radius:10px;background:'+(ready()?'#dcf6e3;color:#144627':'#fff0c7;color:#632d09');
 unlockBtn.textContent=ready()?'Musterlösung zum Vergleichen öffnen':i>=0?'Zum fehlenden Schreibauftrag '+(i+1):'Zur offenen Wissensfrage';
 if(quizBox)quizBox.style.outline=pending?'2px solid #b37222':'none';
}
tasks.forEach((t,i)=>{let label=document.createElement('label');label.style.display='block';label.textContent=(i+1)+'. '+t;let a=document.createElement('textarea');a.style.cssText='display:block;width:100%;min-height:100px;font:inherit;padding:12px;margin:8px 0 20px;color:#222;background:#fff';a.maxLength=3000;a.value=r.answers[i]||'';a.oninput=()=>{a.removeAttribute('aria-invalid');r.answers[i]=a.value;update();refreshCopy()};label.append(a);document.querySelector('#writingTasks').append(label)});if(quizRequired)s.a.forEach((a,i)=>{let b=document.createElement('button');b.textContent=a;b.type='button';
 function mark(ok){b.textContent=(ok?'✓ Richtig · ':'✗ Versuche es noch einmal · ')+a;b.style.cssText='background:'+(ok?'#176442':'#993623')+';color:white;font-weight:bold;opacity:1';b.className=ok?'good':'bad'}
 if(r.quiz&&i===s.correct)mark(true);
 b.onclick=()=>{
  if(r.quiz){update();return}
  mark(i===s.correct);r.quiz=i===s.correct;update();
  if(!r.quiz)status.textContent='Noch nicht richtig. Lies den Sachtext und wähle eine andere Antwort.';
 };document.querySelector('#learnQuiz').append(b)});let copyPage,copyText,finish;
function refreshCopy(){
  if(!copyPage||copyPage.hidden)return;
  copyText.textContent=new Date().toLocaleDateString('de-DE')+' – '+title+'\n\n'+tasks.map((task,i)=>'Aufgabe '+(i+1)+': '+task+'\nMeine Antwort: '+(r.answers[i]||'')).join('\n\n')+'\n\nMerksatz: '+l[1];
  finish.disabled=r.finished||!ready();
  finish.textContent=(r.finished?'✓ ':'')+'Ich habe verglichen und abgeschrieben';
}
function reveal(){
  sol.innerHTML=`<section class="check-example"><h3>1. Überprüfe deinen Text</h3>
    <p>Lies die Musterlösung. Was stimmt schon? Was fehlt? Ergänze oder verbessere deine Antworten oben in den Schreibfeldern.</p>
    <h4>Musterlösung · ${esc(l[0])}</h4><p>${esc(l[1])}</p>${graded?'<ol>'+[...(level===1?s.sample||[]:[]),...lesson543.sample].map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>':s.sample?'<ol>'+s.sample.map(answer=>'<li>'+esc(answer)+'</li>').join('')+'</ol>':''}${stone&&level!==0&&!caveSites.includes(s)&&stoneWorkshop[s.n]?`<p><b>Forscherfrage:</b> ${esc(stoneWorkshop[s.n][2])}</p>`:""}</section>
    <button id="copyLearn">2. Meinen Text zum Abschreiben öffnen</button>
    <section id="copyPage" class="copy-page" hidden><h3>Abschreibansicht · Dein Hefteintrag</h3>
    <p>Schreibe jede Aufgabe mit deiner überprüften Antwort ins Heft. Übertrage zum Schluss den Merksatz. Zeichnungen gehören ebenfalls ins Heft.</p>
    <div class="copy-text" id="copyText"></div>
    <h3>3. Stationsabschluss bestätigen</h3>
    <p id="finishNote" role="status">${r.finished?'Du hast diese Station bereits abgeschlossen.':'Alles im Heft? Erst wenn du unten bestätigst, zählt die Station als abgeschlossen.'}</p>
    <button id="finishLearn">Ich habe verglichen und abgeschrieben</button></section>`;
  copyPage=document.querySelector('#copyPage');copyText=document.querySelector('#copyText');
  finish=document.querySelector('#finishLearn');
  document.querySelector('#copyLearn').onclick=()=>{
    copyPage.hidden=false;refreshCopy();copyPage.scrollIntoView({block:'start'});
  };
  finish.onclick=()=>{if(copyPage.hidden||r.finished||!ready())return;
  r.finished=true;if(graded)credit543(s.n,r);refreshCopy();
  document.querySelector('#finishNote').textContent='Du hast diese Station abgeschlossen.';
if(main)done.add(s.n);else explored.add(s.n);status.textContent=stone&&main&&stageOpen(ageOfX(stoneSites.find(t=>t.n===s.n)?.x??px))?'Prüfungsportal geöffnet! Suche den Torbogen auf der Karte oder tippe auf „Prüfungspfad“.':main&&fixedStationsComplete(era())&&!awards[era()]
    ?inWeimar()?'Alle fünf Stationen geschafft! Das Prüfungsportal vor dem Rathaus ist offen. Suche das P auf der Karte oder tippe auf „Prüfungspfad“.':'Alle Pflichtstationen geschafft! Schließe das Fenster und tippe auf „Prüfungspfad“. Bestehe die Prüfung für deine Trophäe und dein Erinnerungsstück.'
    :main?'Station abgeschlossen! Die rote Fahne ist gesetzt.':'Station abgeschlossen!';document.querySelector('#progress').textContent='Gelöst: '+done.size+' / '+count();if(routeNumber(s))status.textContent='✓ Abgeschlossen · '+weimarGuide();};}document.querySelector('#unlock').onclick=()=>{if(!ready()){update();status.setAttribute('role','alert');
    P.querySelectorAll('#writingTasks textarea').forEach(field=>field.setAttribute('aria-invalid',String(!field.value.trim())));
    const missing=[...document.querySelectorAll('#writingTasks textarea')].find(field=>!field.value.trim());
    const target=missing||quizBox||status;if(!missing&&quizBox){document.activeElement?.blur();status.textContent='Deine Texte sind vollständig. Tippe auf die richtige Antwort. Danach öffnet sich die Musterlösung über den blauen Button.';requestAnimationFrame(()=>quizBox.scrollIntoView({block:'center'}));}
    target.scrollIntoView({block:'center'});return;}
    reveal();sol.scrollIntoView({block:'start'});};update();if(r.finished&&ready())reveal();}

document.querySelector('#saveMenu').onclick=saveMenu;
const weimarBlocks=makeWeimarBlocks(weimarSites);
const townHall=weimarSites.find(site=>site.n==='Rathaus');
function weimarPass(x,z){if(x>=65.58&&!goldenReady())return false;
  if(Math.hypot(x-empireEcho.x,z-empireEcho.z)<.72||roadBlocked(x,z))return false;
  if(Math.abs(x-townHall.x)<4.87&&Math.abs(z-townHall.z-.62)<2.57) return false;
  return weimarTrainPass(x,z)&&!weimarBlocks.some(block=>Math.abs(x-block.x)<block.hx+.22&&Math.abs(z-block.z)<block.hz+.22);
}

const priorJournal=document.querySelector('#journal').onclick;
document.querySelector('#journal').onclick=()=>{
  if(inWeimar())return cityBook();if(egypt)return nileLog();if(!medieval){priorJournal();return;}
  show(`<h2>Tagebuch · Mittelalter</h2><p>${medievalDone.size} von ${medievalSites.length} Lernorten abgeschlossen.</p>
    <ul>${medievalSites.map(site=>`<li>${medievalDone.has(site.n)?'✓':'○'} ${esc(site.n)}</li>`).join('')}</ul>
    <p>Erkunde zuerst die Stadt. Das Nordtor und die Brücke führen zu Hof, Kloster und Burg.</p>
    <p><a href="${kcMittelalter}" target="_blank" rel="noopener">Kerncurriculum Geschichte Hauptschule · Leben im Mittelalter, S. 22</a></p>
    <button onclick="closePanel()">Weiter erkunden</button>`);
};
romanSites.push(colosseumLesson,thermaeLesson);
const limesSite=romanSites.find(site=>site.n==='Limes');
Object.assign(limesSite,{
  x:48,z:-54,height:6.25,
  text:'Der Limes markierte einen Teil der römischen Reichsgrenze. Wachtürme und Kastelle halfen bei der Kontrolle. An Übergängen konnten Römer und Menschen aus Gebieten jenseits der Grenze miteinander handeln.',
  q:'Was geschah an kontrollierten Übergängen?',a:['Menschen und Waren konnten die Grenze passieren','Alle Händler wurden Soldaten','Es gab dort nur unbewachte Waldwege'],correct:0,
  extra:['Die Grenze wurde auf unterschiedlichen Abschnitten mit Gräben, Wällen, Palisaden oder Mauern gesichert. Handel war trotz der Überwachung möglich.',
    '<p>Beobachte am Modell Wachtürme, Übergang und Waren.</p>',
    ['Erkläre eine Aufgabe der Wachtürme.','Nenne zwei Waren, die über eine Grenze gehandelt werden konnten. Erkläre, warum ein Übergang für den Handel wichtig war.']]
});
romePosts.push([42,-116,'← Kalkriese','Limes ↑']);Object.assign(romanSites.find(s=>s.n==='Stadtviertel'),{x:-12,z:132});romePosts.push([-36,58,'Tiber ↑','Stadtviertel ↑'],[36,58,'Tiber ↑','Speicher ↑'],[-36,105,'Brückenbau →','Stadtviertel ↑'],[36,105,'← Speicher','Markt ↑'],[4,118,'← Stadtviertel','Brunnen →']);
initializeRome(romanSites);
seedRomanPlants([...romanSites.filter(site=>site!==colosseumLesson),{...colosseum,n:'Kolosseum'}]);
const selectMusic = createChronosMusic(document.querySelector('#musicToggle'));
setupRiftAudio();
const intro = document.querySelector('#intro');
const introTitle = document.querySelector('#introTitle');
const introStory = document.querySelector('#introStory');
const introContinue = document.querySelector('#introContinue');
const introViews = {
  hall: {duration:6500, from:[-2.6,-16.6,-.14,.54,7.1], to:[0,-7,0,.349,7.4]},
  stone: {
    duration:8300, from:[-12,-19,-1.45,.84,36], to:[-3,13,.44,.66,26],
    story:'Beginne in der Altsteinzeit. Wähle an jeder Lernstation dein Niveau. Schließe die Hauptstationen und den Prüfungspfad ab. Dann verschwindet die leuchtende Wand im Osten. So gelangst du zuerst in die Jungsteinzeit und danach in die Bronzezeit. Dazwischen liegen viele Jahrtausende. Die Schilder zeigen ungefähre Zeiten für Mitteleuropa. Die Mittelsteinzeit ist hier übersprungen.'
  },
  rome: {
    duration:8000, from:[-14,4,-.92,.76,38], to:[8,32,.48,.64,28],
    story:'Erkunde römische Straßen, das Legionslager, das gallische Dorf und die Rennbahn des Circus Maximus. Im Norden führen zwei Brücken ins Tiberviertel. Im Südosten führt das Tor im Limes zum Lernweg „Varusschlacht bei Kalkriese“. Folge dahinter dem braunen Weg.'
  },
  medieval: {
    duration:8500, from:[-13,1,-.38,.83,41], to:[11,29,.46,.66,32],
    story:'Komm auf den Markt, erkunde die Stadt und geh durch das Tor aufs Land. Untersuche Hof, Kloster und Burg und finde heraus, wer im Mittelalter welche Aufgaben hatte.'
  },
  egypt:{duration:9500,from:[-8,20,.23,.68,56],to:[13,-134,-.24,.79,38],story:"Gehe auf dem goldenen Weg nach Norden. Erlebe dasselbe Feld zu drei Zeiten – Achet, Peret und Schemu. Wähle an jedem Halt dein Niveau. Danach untersuchst du die Arbeit der Beamten und fährst mit der Fähre ans Westufer. Neun Lernorte öffnen den Prüfungspfad. Das Haus des Lebens mit dem violetten Zeichen ist freiwillig."},
  weimar: {
    duration:8000, from:[-13,-15,-.68,.78,38], to:[11,22,.55,.64,26],
    story:'Beginne am Rathaus. Im Folgemodus öffnest du die Stationen der Reihe nach. Im Explorationsmodus wählst du die Reihenfolge selbst. Nach den Stationen 1 bis 5 und der ersten Prüfung öffnet sich der Weg nach Osten zu 6 bis 9.'
  }
};
let introActive = false;
let introStart = null;
let introLastFrame = null;
let currentIntro = 'hall';
let introSpawnZ = 0;

function beginIntro(key='hall'){
  currentIntro = key;
  introSpawnZ = pz;
  introStart = introLastFrame = null;
  introActive = true;
  intro.hidden = false;
  if(key==='hall'&&weimarClassMode){
    introTitle.textContent='CHRONOS · Weimarer Republik';
    introStory.textContent='Reise in die Jahre 1918 bis 1923. Wähle eine Figur und untersuche die fünf Hauptstationen. Östlich der mittleren Brücke warten vier weitere Lernorte zu 1924–1929.';
  }
  if(key!=='hall'){
    introTitle.textContent = eraTitles[key];
    introStory.textContent = introViews[key].story;
    introContinue.textContent = 'Welt erkunden';
  }
  offer550(key);instituteIntro(key==='hall');
  const invite=document.querySelector('#iceInvite');
  invite.hidden=key!=='stone'||!awards.stone;
  invite.onclick=()=>{finishIntro(true);iceGames.menu();};
  const b545=document.querySelector('#folge545');
  b545.hidden=key!=='weimar'||!!prescribed;
  b545.onclick=()=>{weimarMode='folge';finishIntro()};
  if(key==='weimar')introContinue.textContent=prescribed==='folge'?'Folgemodus':'Explorationsmodus';
  introContinue.onclick=()=>{if(key==='weimar')weimarMode=prescribed||'frei';finishIntro()};
  introContinue.focus({preventScroll:true});
}

function advanceIntro(timestamp){
  introStart ??= timestamp;
  const {duration,from,to} = introViews[currentIntro];
  const elapsed = timestamp-introStart;
  const progress = hallMotionReduced ? 1 : Math.min(1,elapsed/duration);
  const ease = progress*progress*(3-2*progress);
  [px,pz,yaw,cameraPitch,cameraDistance] = from.map((value,i)=>value+(to[i]-value)*ease);
  if(instituteTime())instituteFly(elapsed);
  sceneTime += introLastFrame === null ? 0 : Math.min(.05,(timestamp-introLastFrame)/1000);
  introLastFrame = timestamp;
  draw();
}

function finishIntro(direct=false){
  if(!introActive)return;
  introActive = false;
  intro.hidden = true;
  px = yaw = heading = walk = gait = 0;
  pz = introSpawnZ;if(egypt)px=15;
  resetCamera();
  last = 0;
  lastDraw = false;
  selectMusic.resume();
  if(currentIntro==='hall')profile();else if(direct!==true)enterWorld549();

}

document.querySelector('#profile').onclick = ()=>profile(true);
const graphicsChoice=document.querySelector('#graphicsChoice');
graphicsChoice.value=String(quality);
graphicsChoice.onchange=()=>{
  resetMovement();
  setGraphicsQuality(Number(graphicsChoice.value));
};
switchWorld(true);
beginIntro();
requestAnimationFrame(loop);
