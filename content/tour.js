// The route and its writing. Field-by-field notes are in README.md.

const BLB = "https://britishlistedbuildings.co.uk/";
const NPG = "https://www.npg.org.uk/";
const LSE = "https://www.lse.ac.uk/library/";
const VM = "https://www.vaginamuseum.co.uk/";
const FL = "https://feministlibrary.co.uk/";
const TFL = { label: "TfL status", url: "https://tfl.gov.uk/tube-dlr-overground/status/" };

export const meta = {
  title: "Women's History London",
  subtitle: "A self-guided walking tour",
  intro: [
    "In 1907 women who had no vote held a parliament of their own, a short walk from the real one. This tour starts at that hall and follows what came next.",
    "Women had been petitioning for the vote since 1866. By the 1900s there were two main camps. Millicent Fawcett's suffragists worked within the law. Emmeline Pankhurst's suffragettes turned to direct action, and over a thousand women went to prison.",
    "You walk from Westminster to Aldwych, past the monuments, the portraits and the site of the suffragettes' headquarters. Then you cross London to two places where the argument carries on: a museum about women's bodies, and a library that has collected grassroots feminism since 1975.",
  ],
  facts: [
    { label: "Duration", value: "About 7 hours 15 minutes, including lunch. About 5½ hours if you finish at the Vagina Museum" },
    { label: "Walking", value: "About 6 km, plus two Tube journeys and a bus" },
    { label: "Start", value: "St James's Park station" },
    { label: "Finish", value: "Peckham Rye station" },
    { label: "Best days", value: "Wednesday or Friday. Thursday, Saturday and Sunday work without the last stop" },
    { label: "Cost", value: "Every stop is free. The Vagina Museum suggests a donation" },
  ],
  plannedStart: "09:35",
  finishWalk: "About 18 minutes by bus, or 16 on foot",
  start: { name: "St James's Park station", short: "St James's Park", coords: [51.49903, -0.13533] },
  finish: { name: "Peckham Rye station", short: "Peckham Rye", coords: [51.4700, -0.0694] },
};

export const beforeYouGo = [
  { id: "day", title: "Choose a Wednesday or Friday", text: "Those are the days when the Vagina Museum and the Feminist Library are both usually open. Wednesday is easier, because the library stays open later.", link: { label: "Feminist Library opening times", url: `${FL}contact-us/` } },
  { id: "ticket", title: "Book a free museum ticket", text: "You can walk in to the Vagina Museum, but only a ticket guarantees entry. Book up to a day ahead, for a slot around 14:00, and arrive in its first 10 minutes.", link: { label: "Vagina Museum tickets", url: `${VM}booktickets` } },
  { id: "library", title: "Check the library is open", text: "The Feminist Library is mostly run by volunteers and sometimes closes at short notice. It posts changes on Instagram.", link: { label: "Feminist Library", url: `${FL}contact-us/` } },
  { id: "tube", title: "Check the Tube", text: "You need the Central line, then the Northern line.", link: TFL },
];

export const themes = [
  { id: "deeds", name: "Deeds or words", short: "Deeds or words", icon: "megaphone", text: "Suffragists argued and organised within the law. Suffragettes broke it. Look for how each side is remembered." },
  { id: "names", name: "Named and unnamed", short: "Named and unnamed", icon: "people", text: "Some women get a statue. Some get a line of lettering. Most get neither. See who is named at each stop, and who isn't." },
  { id: "shown", name: "How she is shown", short: "How she is shown", icon: "palette", text: "A speaker, a leader, a young woman in a tiny photograph. Every likeness makes a choice about how to remember someone." },
  { id: "case", name: "Making the case", short: "Making the case", icon: "book", text: "Banners, displays, newsletters, badges. Notice how each one is made for its audience, and who could afford to make it." },
];
export const themesOutro = "The monuments speak for the winners of a long argument. The last shelves you see were filled by people still having it.";

export const shortOnTime = [
  "<strong>Thursday, Saturday or Sunday:</strong> finish after the Vagina Museum. Bethnal Green station is about 10 minutes' walk away.",
  "<strong>About five and a half hours:</strong> do the same on any day from Wednesday to Sunday.",
  "<strong>Only the morning:</strong> finish at the National Portrait Gallery. Charing Cross station is about five minutes away.",
  "<strong>Heavy rain:</strong> skip the Whitehall monument and spend longer in the National Portrait Gallery.",
];

export const parts = [
  { n: 1, title: "The campaign in Westminster", blurb: "The hall, the statues and the seat of power they were aimed at." },
  { n: 2, title: "Portraits and headquarters", blurb: "The faces of the campaign, and the place it was run from." },
  { n: 3, title: "Bodies and books", blurb: "What came after the vote, in Bethnal Green and Peckham." },
];

export const stops = [
  {
    id: "caxton-hall", part: 1, title: "Caxton Hall", tagline: "The Women's Parliament",
    duration: "15 min", stay: 15, coords: [51.49858, -0.13505], access: "exterior",
    getThere: [
      "Leave St James's Park station by the <strong>Palmer Street</strong> exit and turn left. Caxton Hall is on the left, on the corner of Caxton Street.",
      "If that exit is closed, leave by Broadway, turn right down Broadway, then right into Caxton Street. The hall is on the right.",
    ],
    onArrival: ["Cross Caxton Street and look back at the front of the building."],
    lookFor: { label: "Look for", items: [
      { id: "cax-front", text: "The red brick and pink sandstone front, built as Westminster's town hall. Women chose a grand civic building for their own parliament." },
      { id: "cax-scroll", text: "The Suffragette Memorial, a bronze-coloured scroll in Christchurch Gardens, just behind you. Find the words that mention Caxton Hall.", themes: ["deeds"] },
      { id: "cax-men", text: "Who the scroll thanks. It says \"men and women\", in that order.", themes: ["names"] },
    ] },
    context: [
      "On 13 February 1907 the Women's Social and Political Union, or WSPU, held its first Women's Parliament here. The name made a point: the real one had no women in it. Ten were held by November 1911.",
      "Delegates came from all over the country, some with fares paid by their local branch. After each meeting, groups set off to take their demands to the House of Commons. The police were always waiting, and there were always arrests.",
      "In 1910 the police were especially violent. After the last Women's Parliament, in 1911, one group marched as usual while others smashed the windows of government buildings. From then on the WSPU attacked property more and more.",
    ],
    practical: ["The hall isn't open to visitors. See it from the street."],
    sources: [
      { label: "British Listed Buildings: Caxton Hall", url: `${BLB}101357266-caxton-hall-st-jamess-ward` },
      { label: "London Remembers: the scroll", url: "https://www.londonremembers.com/memorials/suffragettes-sculpture-scroll" },
    ],
  },
  {
    id: "pankhurst", part: 1, title: "Emmeline Pankhurst", tagline: "Victoria Tower Gardens",
    duration: "15 min", stay: 15, travel: 14, coords: [51.49777, -0.1253], access: "outdoor",
    getThere: [
      "You're heading for Parliament, as the deputations did. From Christchurch Gardens, turn left along Victoria Street and follow it past Westminster Abbey.",
      "At Parliament Square, turn right and walk with the Houses of Parliament on your left. The gardens begin just after the great square Victoria Tower. The memorial is a few steps inside the first gate.",
    ],
    lookFor: { label: "Look for", items: [
      { id: "pan-hand", text: "Her right hand, held low and open. She often stood like this when she spoke. Her other hand holds an eyeglass.", themes: ["shown"] },
      { id: "pan-badge", text: "The bronze disc on the left-hand pier: a copy of the badge given to women who had been to prison. Over a thousand women earned one.", themes: ["deeds"] },
      { id: "pan-christabel", text: "The disc on the right-hand pier. This is Christabel, Emmeline's eldest daughter, who led the campaign with her." },
    ] },
    context: [
      "Pankhurst helped found the WSPU in Manchester in 1903. Two years later Christabel and Annie Kenney disrupted a Liberal election meeting, and the movement turned militant.",
      "Over the next nine years more than a thousand women were imprisoned, for offences from obstruction to arson. Many went on hunger strike, and were force-fed.",
      "She died in June 1928, weeks before women won the vote on equal terms with men. The statue went up in 1930. Its supporters insisted on a place beside Parliament, and when the gardens were redesigned in the 1950s, former suffragettes fought to keep it close.",
    ],
    nearby: [{ title: "Also in the gardens", text: "Rodin's <em>The Burghers of Calais</em>, and the colourful Buxton Memorial, which marks the abolition of slavery in the British Empire." }],
    sources: [
      { label: "British Listed Buildings: the Pankhurst memorial", url: `${BLB}101357336-memorial-to-emmeline-and-christabel-pankhurst-st-jamess-ward` },
      { label: "Royal Parks: monuments in the gardens", url: "https://www.royalparks.org.uk/visit/parks/victoria-tower-gardens/monuments" },
    ],
  },
  {
    id: "fawcett", part: 1, title: "Millicent Fawcett", tagline: "Parliament Square",
    duration: "20 min", stay: 20, travel: 7, coords: [51.50066, -0.1272], access: "outdoor",
    getThere: ["Leave by the same gate and turn right, back to Parliament Square. Use the crossings to reach the grass. Fawcett stands on the far side from Parliament, facing it."],
    onArrival: ["Read the banner first. Then walk all the way round the plinth."],
    lookFor: { label: "Look for", items: [
      { id: "faw-banner", text: "The banner in her hands. The words are her own, and it's held out for you to read, as if at a march.", themes: ["deeds", "case"] },
      { id: "faw-plinth", text: "The faces and names around the plinth. There are 59 campaigners, suffragists and suffragettes together, men as well as women.", themes: ["names"] },
      { id: "faw-baldock", text: "Minnie Baldock, somewhere among the 59. She had worked in East End sweatshops. In 1906 she helped start the WSPU's first London branch, in Canning Town, and brought working-class women into the campaign.", themes: ["names"] },
      { id: "faw-company", text: "The other statues in the square. How many are of women?", themes: ["shown"] },
    ] },
    context: [
      "Fawcett led the National Union of Women's Suffrage Societies, a large network of peaceful campaigners. The statue shows her at 50, her age when the union was founded in 1897.",
      "In 1918 the vote went to women over 30 who met a property qualification. About a third of women were still left out. In 1928 women got it on the same terms as men, from the age of 21.",
      "Until 2018 every statue here was of a man. The writer Caroline Criado Perez noticed while out jogging, and started a petition. Gillian Wearing's Fawcett was the first statue of a woman in the square, and the first by a woman.",
    ],
    sources: [
      { label: "Mayor of London: the unveiling", url: "https://www.london.gov.uk/press-releases/mayoral/historic-statue-of-suffragist-leader-unveiled" },
      { label: "University of Sheffield: choosing the 59", url: "https://sheffield.ac.uk/research/statue-suffrage" },
      { label: "Suffragette Stories: Minnie Baldock", url: "https://suffragettestories.omeka.net/bio-minnie-baldock" },
      { label: "National Archives: women's suffrage", url: "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-topic/democracy-and-protest/womens-suffrage/" },
    ],
  },
  {
    id: "ww2-women", part: 1, title: "Women of World War II", tagline: "The empty clothes on Whitehall",
    duration: "10 min", stay: 10, travel: 8, coords: [51.50356, -0.12597], access: "outdoor",
    getThere: ["Leave the square at its north-east corner and walk up Parliament Street, which becomes Whitehall. Pass the Cenotaph. The tall dark bronze block just beyond it, in the middle of the road, is the monument."],
    onArrival: ["Look from the pavement. There's traffic on both sides."],
    lookFor: { label: "Look for", items: [
      { id: "ww2-clothes", text: "The coats, hats and overalls hanging around the sides, as if their owners had just gone home. There are no faces and no names.", themes: ["names"] },
      { id: "ww2-jobs", text: "The different jobs. See if you can pick out a nurse, a land girl, an air-raid warden and a factory worker." },
    ] },
    context: [
      "Parliament Square names 59 people. This monument, by John Mills, stands for about seven million. Britain began conscripting women in 1941.",
      "It was unveiled in 2005, sixty years after the war ended. The campaign was backed by Betty Boothroyd, the first woman to be Speaker of the House of Commons, who won some of the money on a television quiz show.",
    ],
    sources: [
      { label: "National Heritage Memorial Fund", url: "https://www.memorialfund.org.uk/news/memorial-women-world-war-ii" },
      { label: "Twentieth Century Society: the memorial", url: "https://c20society.org.uk/war-memorials/london-women-of-world-war-ii" },
    ],
  },
  {
    id: "npg", part: 2, title: "National Portrait Gallery", tagline: "Three portraits",
    duration: "45 min", stay: 45, travel: 13, coords: [51.50943, -0.12785], access: "free",
    getThere: [
      "Walk up Whitehall to Trafalgar Square. Keep to the right-hand side of the square, then go up St Martin's Place, with the church of St Martin-in-the-Fields on your right.",
      "The gallery is on the left, behind the National Gallery. Go in from St Martin's Place, or carry on round to the main entrance at Ross Place, on the north side.",
    ],
    hours: { "sun-thu": "10:30-18:00", "fri-sat": "10:30-21:00" },
    closures: [{ from: "2027-12-24", to: "2027-12-26" }],
    hoursNote: `Usually open daily from 10:30 to 18:00, and to 21:00 on Friday and Saturday. Last entry is half an hour before closing. Closed 24 to 26 December. <a href="${NPG}visit/">Check opening times</a>.`,
    onArrival: ["Start at the top, on floor 3, and work down. Portraits do move, so ask a member of staff if one isn't there."],
    lookFor: { label: "Find these three", items: [
      { id: "npg-wollstonecraft", text: "<strong>Room 12, floor 3.</strong> Mary Wollstonecraft, by John Opie. Her <em>Vindication of the Rights of Woman</em> came out in 1792, more than a century before the first Women's Parliament." },
      { id: "npg-fawcett", text: "<strong>Room 24, floor 2.</strong> Millicent Fawcett in a small early photograph. Compare it with the bronze in the square.", themes: ["shown"] },
      { id: "npg-pankhurst", text: "<strong>Room 25, floor 2.</strong> Emmeline Pankhurst, by Georgina Brackenbury, who was a suffragette herself. Is this the same woman as the speaker by the river?", themes: ["shown"] },
    ] },
    context: [
      "The Pankhurst portrait and the statue you saw this morning are linked. After she died, friends and supporters raised over £2,000. It paid for the statue, for this painting to come to the gallery, and for her headstone.",
    ],
    practical: ["The main collection is free.", "Three rooms are enough for this stop. Come back another day for the rest."],
    sources: [
      { label: "Mary Wollstonecraft", url: `${NPG}collections/search/portrait/mw02603/Mary-Wollstonecraft` },
      { label: "Millicent Fawcett", url: `${NPG}collections/search/portrait/mw166412/Dame-Millicent-Fawcett` },
      { label: "Emmeline Pankhurst", url: `${NPG}collections/search/portrait/mw04857/Emmeline-Pankhurst` },
      { label: "Stanford Encyclopedia of Philosophy: Wollstonecraft", url: "https://plato.stanford.edu/entries/wollstonecraft/" },
    ],
  },
  {
    id: "lunch", part: 2, kind: "break", title: "Lunch around Aldwych", tagline: "Cafés along the Strand",
    duration: "45 min", stay: 45, travel: 14, coords: [51.513, -0.1175], access: "outdoor",
    getThere: [
      "From St Martin's Place, take William IV Street, beside the church. Follow it round to the Strand and turn left.",
      "Walk along the Strand to Aldwych, the big curve on the left. Choose anywhere on the way.",
    ],
    practical: ["Leave by about 13:00 to keep to the planned times."],
  },
  {
    id: "clements-inn", part: 2, title: "Clement's Inn", tagline: "Where the suffragettes had their headquarters",
    duration: "10 min", stay: 10, travel: 3, coords: [51.51367, -0.11512], access: "exterior",
    getThere: ["From Aldwych, turn up Houghton Street into the London School of Economics (LSE). Bear right across LSE Square into Clement's Inn. Look for Pethick-Lawrence House."],
    lookFor: { label: "Look for", items: [
      { id: "cle-name", text: "The name Pethick-Lawrence on the building. Emmeline and Frederick Pethick-Lawrence lived on this site, and paid for the WSPU's work.", themes: ["names"] },
      { id: "cle-others", text: "The neighbouring towers, Pankhurst House and Fawcett House. The two rival leaders are now next door to each other.", themes: ["deeds"] },
    ] },
    context: [
      "From 1906 to 1913 the WSPU ran its campaign from offices here. The Pethick-Lawrences edited its newspaper, <em>Votes for Women</em>, from the same address. The original buildings have gone.",
      "LSE now looks after the Women's Library, the oldest and largest in Britain on women's campaigning. It opened in 1926, two years before women had an equal vote, to keep the history of the fight for it.",
    ],
    nearby: [{ title: "The Women's Library", text: `It's a reading room for people with something to look up. You need to apply ahead, with ID and a list of what you want to see. You can browse <a href="${LSE}collection-highlights/womens-suffrage">its suffrage collections online</a>, including Mary Lowndes's designs for campaign banners.` }],
    sources: [
      { label: "LSE: women's suffrage collections and Clement's Inn", url: `${LSE}collection-highlights/womens-suffrage` },
      { label: "LSE: the Women's Library", url: `${LSE}collection-highlights/the-womens-library` },
      { label: "LSE: how to use the archives", url: `${LSE}using-the-library/access-archives-and-special-collections` },
    ],
  },
  {
    id: "vagina-museum", part: 3, title: "Vagina Museum", tagline: "Two railway arches in Bethnal Green",
    duration: "55 min", stay: 55, coords: [51.53036, -0.05704], access: "free",
    leg: {
      mode: "tube", minutes: 37,
      steps: [
        "Walk back across LSE Square and follow Clare Market to Portugal Street. Turn right up Kingsway to <strong>Holborn</strong> station. Allow 10 minutes.",
        "Take the Central line eastbound to <strong>Bethnal Green</strong>, about 10 minutes.",
      ],
      ifDisrupted: ["Take bus 8 towards Bow from <strong>Procter Street</strong>, near Holborn station, to <strong>Bethnal Green Station</strong>. Allow extra time for traffic."],
      link: TFL,
    },
    getThere: [
      "Leave Bethnal Green station by <strong>exit B</strong>, on the west side. Cross Bethnal Green Road and walk north up Cambridge Heath Road, on the left-hand pavement.",
      "Turn left into Poyser Street and follow it round to the right. The museum is in arches 275 and 276. The walk takes about 10 minutes.",
    ],
    hours: { "wed-sun": "11:00-18:00" },
    closures: [{ from: "2026-12-23", to: "2027-01-06" }],
    hoursNote: `Usually open Wednesday to Sunday, 11:00–18:00. Free, with a suggested donation. <a href="${VM}visit">Check opening times</a>.`,
    lookFor: { label: "Look for", items: [
      { id: "vag-labels", text: "How the permanent exhibition, <em>From A to V</em>, handles stigma. Which words does it use, and which does it explain?", themes: ["case"] },
      { id: "vag-activism", text: "The section on activism. What are people campaigning for, and what has changed since the marches you followed this morning?", themes: ["deeds"] },
      { id: "vag-arches", text: "The building itself. Listen for the trains overhead. It's a long way from the monuments of Westminster." },
    ] },
    context: [
      "The vote was never the whole argument. This museum is about knowledge: what people know about their own bodies, and what they've been too embarrassed to ask.",
      "It began in 2017, when its founder learned that Iceland had a penis museum and nowhere had a vagina museum. It has lost its home more than once. Supporters helped to pay for the move here, in November 2023.",
    ],
    practical: [
      "The displays include photographs of bodies, and cover subjects such as abortion, miscarriage, surgery and female genital mutilation.",
      "There's step-free access, a lift, a café and a toilet.",
    ],
    tip: { label: "Ending here?", text: "Bethnal Green station is about 10 minutes' walk back the way you came. Cambridge Heath station (Weaver line) is closer, about 4 minutes away." },
    sources: [
      { label: "Vagina Museum: visit", url: `${VM}visit` },
      { label: "Vagina Museum: access and content", url: `${VM}accessibility` },
      { label: "Vagina Museum: its story", url: `${VM}about/story` },
      { label: "Time Out: the move to Poyser Street", url: "https://www.timeout.com/london/news/the-vagina-museum-is-officially-reopening-100923" },
    ],
  },
  {
    id: "feminist-library", part: 3, title: "The Feminist Library", tagline: "Grassroots feminism since 1975",
    duration: "45 min", stay: 45, coords: [51.47794, -0.07304], access: "free", optional: true,
    leg: {
      mode: "tube", minutes: 60,
      steps: [
        "Walk back to <strong>Bethnal Green</strong> and take the Central line westbound to <strong>Bank</strong>.",
        "Change to the Northern line southbound, to <strong>Elephant &amp; Castle</strong>.",
        "Walk to the bus stops on New Kent Road. Take bus <strong>363</strong> towards Crystal Palace, or <strong>63</strong> towards Honor Oak, to <strong>St George's Way</strong>.",
      ],
      link: { label: "Plan it with TfL", url: "https://tfl.gov.uk/plan-a-journey/" },
    },
    getThere: [
      "From the bus stop, turn into Sumner Road and walk south for about 5 minutes. The library is in the Sojourner Truth Community Centre, at No. 161.",
      "Ring the Feminist Library bell at the door, and someone will let you in.",
    ],
    hours: { tue: "11:00-17:00", wed: "13:00-19:00", fri: "11:00-17:00" },
    closures: [{ from: "2026-12-12", to: "2027-01-11" }],
    hoursNote: `Usually open Tuesday and Friday 11:00–17:00, and Wednesday 13:00–19:00. On Saturday afternoon only the bookshop opens. <a href="${FL}contact-us/">Check before you travel</a>.`,
    onArrival: ["You don't need an appointment or a membership. Tell the volunteers what you've seen today, and ask what they'd show you."],
    lookFor: { label: "Look for", items: [
      { id: "fem-periodicals", text: "The periodicals: about 1,500 titles, from the late 1960s on. Pick one and read the letters or the small ads.", themes: ["case"] },
      { id: "fem-zines", text: "The zines, small do-it-yourself magazines. How do they make their case differently from a bronze on Whitehall?", themes: ["case"] },
      { id: "fem-badges", text: "The campaign badges. Think back to the prisoners' badge on the Pankhurst memorial.", themes: ["deeds"] },
      { id: "fem-shelves", text: "The labels on the non-fiction shelves. The library invented its own system in the 1970s, arranged around women's issues.", themes: ["names"] },
    ] },
    context: [
      "Women had had an equal vote for nearly fifty years when this library began, in 1975. Its collection shows how much was left to argue about, from health and the arts to queer life and political campaigning.",
      "It has never had steady core funding. Volunteers keep it going, and it mostly collects writing made by the people it's about.",
    ],
    practical: ["Free. Books can't be borrowed, but you can take photographs.", "It's step-free, with an accessible toilet. You can bring food, and there's a kitchen for tea and coffee."],
    sources: [
      { label: "Feminist Library: the collection", url: `${FL}our-collection/` },
      { label: "Feminist Library: who we are", url: `${FL}who-we-are/` },
      { label: "Feminist Library: access", url: `${FL}accessibility/` },
    ],
  },
];

export const finish = {
  getThere: [
    "Walk south down Sumner Road, turn left into Commercial Way, then left into Peckham Hill Street. From the stop there, take bus 363 towards Crystal Palace or 63 towards Honor Oak to Peckham Rye Station.",
    "You can also walk all the way, in about 16 minutes.",
  ],
  travel: 18,
  extensions: null,
};
