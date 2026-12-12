'use strict';
/* Single source of truth for SEO / AEO / GEO / LLMO copy: keywords, the three guide pages, the home-page FAQ,
   llms.txt and the sitemap entries all read from here, so a fact is written once and is the same everywhere.
   Facts about the tour change: each carries a "checked" date and a source, and the pages say "confirm on official channels". */

const SITE_NAME = 'ARMY Hub';
const BRAND_NAMES = ['ARMY Hub', 'BTS ARMY Hub', 'BTS Army Hub'];
const REVIEWED = '2026-11-20';                       // bump when the guide pages are re-checked

/* Meta keywords are ignored by Google but still read by some engines and tools; they must match the visible copy.
   The full master keyword list lives below, grouped the way ARMY actually searches. Group names come from the
   keyword research this site is built on; every group is answered by at least one page or section on the site. */
const KEYWORD_GROUPS = {
  core: ['BTS', 'Bangtan Sonyeondan', 'Beyond The Scene', 'BTS Kpop', 'BTS members', 'BTS members names and ages', 'BTS age order',
    'BTS oldest to youngest', 'BTS real names', 'BTS leader', 'BTS heights and weights', 'BTS MBTI types', 'BTS net worth',
    'BTS debut date', 'BTS company HYBE BigHit', 'Why is BTS so famous', 'BTS awards and achievements', 'BTS Guinness World Records',
    'BTS news today', 'BTS updates 2026'],
  comeback: ['BTS comeback 2026', 'BTS Arirang album', 'BTS Arirang tracklist', 'BTS Arirang meaning', 'BTS Swim song meaning',
    'BTS Hooligan lyrics', 'BTS world tour 2026', 'BTS world tour 2027', 'BTS concert tickets', 'BTS tour dates and cities',
    'BTS concert setlist', 'BTS live viewing cinema', 'BTS Netflix documentary', 'BTS The Comeback Live', 'BTS The Return',
    'BTS FIFA World Cup halftime show', 'BTS Grammy withdrawal'],
  members: ['Kim Namjoon RM', 'RM solo songs', 'RM album review', 'Kim Seokjin Jin', 'Jin BTS military discharge', 'Jin solo music',
    'Jin variety shows', 'Min Yoongi Suga', 'Agust D tour', 'Suga solo albums', 'Jung Hoseok J-Hope', 'J-Hope dance practice',
    'J-Hope solo songs', 'Park Jimin', 'Jimin solo album', 'Jimin Billboard records', 'Kim Taehyung V', 'V Kim Taehyung endorsements',
    'V solo songs', 'Jeon Jungkook', 'Jungkook solo songs', 'Jungkook Golden album', 'Jungkook tattoos meaning',
    'BTS vocal line', 'BTS rap line', 'BTS maknae line', 'BTS hyung line'],
  songs: ['BTS songs list', 'Best BTS songs of all time', 'BTS top 10 songs', 'BTS English songs', 'BTS sad songs', 'BTS hype songs',
    'BTS underrated songs', 'BTS albums in order', 'Dynamite BTS', 'Butter BTS', 'Boy With Luv BTS', 'Spring Day BTS meaning',
    'Blood Sweat and Tears meaning', 'Fake Love BTS', 'IDOL BTS', 'DNA BTS', 'Mic Drop BTS', 'Black Swan BTS meaning',
    'Permission to Dance BTS', 'Yet To Come BTS', 'BTS lyrics English translation', 'BTS Korean pronunciation lyrics',
    'BTS hardest choreography', 'BTS Bangtan Universe explained'],
  fandom: ['BTS ARMY', 'What does BTS ARMY stand for', 'BTS ARMY meaning', 'Borahae meaning', 'I Purple You BTS', 'OT7 meaning BTS',
    'BTS bias quiz', 'Who is my BTS bias', 'BTS inside jokes', 'BTS funny moments', 'Run BTS best episodes',
    'BTS Bon Voyage watch online', 'BTS In The Soop', 'BTS memes', 'BTS aesthetic wallpaper', 'BTS aesthetic photos',
    'BTS fan edits', 'BTS fanfiction', 'BTS WhatsApp group link', 'BTS Discord server', 'BTS fanpage username ideas',
    'BTS Instagram bio ideas', 'BTS hashtags for Instagram', 'BTS TikTok trends'],
  merch: ['BTS official merch', 'Weverse shop BTS', 'BTS lightstick ARMY Bomb', 'ARMY Bomb version 4',
    'How to connect ARMY Bomb to Bluetooth', 'BT21 characters', 'Who created each BT21 character', 'TinyTAN BTS', 'BTS photocards',
    'BTS album unboxing', 'BTS vinyl records', 'BTS Island In the SEOM', 'BTS World game'],
  regional: ['BTS concert in India', 'BTS India tour rumors', 'BTS Indian ARMY', 'BTS Hindi dubbed funny videos',
    'BTS songs with Hindi subtitles', 'BTS merch India online', "BTS McDonald's meal"]
};
const KEYWORDS = ['BTS', 'BTS ARMY', 'BTS ARMY Hub', 'ARMY Hub', 'Indian BTS ARMY', 'BTS ARMY India', 'US BTS ARMY', 'BTS ARMY USA',
  'BTS fan site', 'BTS members', 'BTS albums', 'BTS discography', 'BTS videos', 'BTS tour safety', 'unofficial BTS fan site']
  .concat(...Object.values(KEYWORD_GROUPS));

const SRC = {
  tourIndia: { title: 'Outlook Respawn: BTS World Tour 2026 and India (reported 14 Jan 2026)', url: 'https://respawn.outlookindia.com/pop-culture/pop-culture-news/bts-world-tour-2026-india-absent-in-the-79-show-global-comeback' },
  officialSite: { title: 'Official BTS website', url: 'https://bts.ibighit.com/eng/' },
  officialYoutube: { title: 'BTS on YouTube', url: 'https://www.youtube.com/@BTS' },
  weverse: { title: 'Weverse', url: 'https://weverse.io' }
};

/* ---------- the three guide pages ---------- */
const PAGES = {
  army: {
    path: '/what-is-bts-army',
    short: 'What is BTS ARMY?',
    title: 'What Is BTS ARMY? Meaning, History and How to Join',
    description: 'BTS ARMY is the name of BTS’s fandom. Learn what ARMY stands for, how the fandom began, how to join the official fan club and how ARMY Hub fits in.',
    eyebrow: 'Guide',
    h1: 'What is BTS ARMY?',
    lead: 'The short answer, then the details: who ARMY are, where the name comes from and where to start.',
    answer: 'BTS ARMY is the official name of the fandom of BTS, the seven-member South Korean group (RM, Jin, SUGA, j-hope, Jimin, V and Jung Kook). The name was introduced in 2013, the year BTS debuted, and is widely reported to stand for “Adorable Representative M.C. for Youth”. It also plays on the word “army” as a group that stands with BTS and with each other.',
    sections: [
      { h: 'Where the name comes from', p: [
        'BTS (Bangtan Sonyeondan) debuted on 13 June 2013 under Big Hit Entertainment, now part of HYBE. The fandom name ARMY was chosen soon after. The name is often described as a picture of fans and artists protecting each other, like one team.',
        'Fans carry the name worldwide: Indian BTS ARMY, US BTS ARMY, and ARMY in every other country all use the same name. The group’s light stick is called the ARMY Bomb.'
      ] },
      { h: 'How to join the official fan community', p: [
        'There is no entry test. Anyone who likes BTS can call themselves ARMY. For official news, follow BTS on the channels the group itself runs, such as the <a class="link" href="https://bts.ibighit.com/eng/" target="_blank" rel="noopener noreferrer">official BTS website</a>, <a class="link" href="https://www.youtube.com/@BTS" target="_blank" rel="noopener noreferrer">YouTube</a> and <a class="link" href="https://weverse.io" target="_blank" rel="noopener noreferrer">Weverse</a>. The official fan club membership is optional and managed on Weverse; check Weverse for its current terms and price.'
      ] },
      { h: 'Where BTS ARMY Hub fits in', p: [
        'BTS ARMY Hub (this site, ARMY Hub) is an unofficial, fan-made place to browse the members, albums, photos, videos and fan letters in one place. It is not run by BTS, BIGHIT MUSIC or HYBE. See the <a class="link" href="/about">About page</a> and the <a class="link" href="/faq">FAQ</a>.',
        'Looking for something specific to where you live? Read the guide for <a class="link" href="/bts-army-india">Indian BTS ARMY</a> or <a class="link" href="/bts-army-usa">US BTS ARMY</a>.'
      ] }
    ],
    faq: [
      ['What does ARMY stand for in BTS?', 'ARMY is widely reported to stand for “Adorable Representative M.C. for Youth”. It is the official name of the BTS fandom, introduced in 2013.'],
      ['Who started BTS ARMY?', 'BTS’s fandom name was chosen by the group and its company in 2013, the year they debuted. The fandom itself was built by fans around the world.'],
      ['Do I have to pay to be ARMY?', 'No. Anyone who supports BTS can call themselves ARMY. The official fan club membership on Weverse is optional and has its own terms.'],
      ['Is BTS ARMY Hub the official fan club?', 'No. BTS ARMY Hub is an unofficial fan-made website and is not affiliated with BTS, BIGHIT MUSIC or HYBE.']
    ],
    sources: [SRC.officialSite, SRC.officialYoutube, SRC.weverse]
  },

  india: {
    path: '/bts-army-india',
    short: 'BTS ARMY India',
    title: 'BTS ARMY India: A Fan Guide for Indian BTS ARMY',
    description: 'A practical guide for Indian BTS ARMY: official channels, streaming, tour news, Korea-to-India time conversion, merch and staying safe from ticket scams.',
    eyebrow: 'Guide · India',
    h1: 'BTS ARMY India: a guide for Indian ARMY',
    lead: 'Everything Indian BTS ARMY keep asking for in one place: where to follow official news, how to convert Korean times to IST, and how to avoid scams.',
    answer: 'Indian BTS ARMY can follow official news on BTS’s own channels (the official website, YouTube and Weverse), stream the music on the major services available in India, and use ARMY Hub to browse members, albums, photos and videos. When the BTS World Tour 2026 was announced in January 2026, India was not on the announced list; dates can change, so always confirm on official channels.',
    sections: [
      { h: 'Follow official news first', p: [
        'Announcements, ticket sales and merch drops come from BTS’s official channels: the <a class="link" href="https://bts.ibighit.com/eng/" target="_blank" rel="noopener noreferrer">official BTS website</a>, <a class="link" href="https://www.youtube.com/@BTS" target="_blank" rel="noopener noreferrer">BTS on YouTube</a> and <a class="link" href="https://weverse.io" target="_blank" rel="noopener noreferrer">Weverse</a>. If something is only on a fan account or a forwarded message, treat it as a rumour until it appears there.'
      ] },
      { h: 'Korean time to Indian time (IST)', p: [
        'South Korea is on Korea Standard Time (UTC+9) and India is on IST (UTC+5:30), so Korea is 3 hours 30 minutes ahead. A livestream at 8:00 PM KST is 4:30 PM IST on the same day. Korea has no daylight saving time, so this gap does not change during the year.'
      ] },
      { h: 'BTS and India: tour news', p: [
        'When the BTS World Tour 2026 was announced on 14 January 2026, reports noted that India was not on the first announced list, and that more dates could be added later. Nothing here is a promise or a leak. If dates for India are ever announced, they will appear on the official website and Weverse first. Last checked: 20 November 2026.'
      ] },
      { h: 'Merch, albums and scams', p: [
        'Buy albums and merch only from licensed sellers. Before you pay, check shipping to India, customs and import charges on the seller’s page. Read the <a class="link" href="/tour">Tour safety guide</a> for the checks we use on ticket and resale offers, and never share OTPs, card details or passwords with anyone claiming to sell tickets.'
      ] },
      { h: 'Looking after yourself', p: [
        'Fandom is meant to be fun, but it can also be a lot. The <a class="link" href="/care">Purple Care Room</a> lists helplines, including for India, and the <a class="link" href="/stories">Story wall</a> has fan stories.'
      ] }
    ],
    faq: [
      ['Is BTS coming to India?', 'At the time the BTS World Tour 2026 was announced (14 January 2026), India was not on the announced list. Dates can change. Check the official BTS website and Weverse for the latest; last checked here on 20 November 2026.'],
      ['How do I convert Korean time to IST?', 'Subtract 3 hours 30 minutes from Korean time: Korea (KST, UTC+9) is 3.5 hours ahead of India (IST, UTC+5:30). 8:00 PM KST is 4:30 PM IST.'],
      ['Where can Indian ARMY get official BTS news?', 'On BTS’s own channels: the official BTS website, BTS on YouTube and Weverse.'],
      ['Is ARMY Hub the official BTS fan site for India?', 'No. ARMY Hub is an unofficial fan-made website for ARMY everywhere, including Indian BTS ARMY. It is not affiliated with BTS, BIGHIT MUSIC or HYBE.']
    ],
    sources: [SRC.tourIndia, SRC.officialSite, SRC.officialYoutube, SRC.weverse]
  },

  usa: {
    path: '/bts-army-usa',
    short: 'BTS ARMY USA',
    title: 'US BTS ARMY: A Fan Guide for ARMY in the United States',
    description: 'A practical guide for US BTS ARMY: official channels, the 2026 North American tour cities, Korea-to-US time conversion, ticket safety and merch.',
    eyebrow: 'Guide · United States',
    h1: 'US BTS ARMY: a guide for ARMY in the United States',
    lead: 'Official channels, tour cities as announced, Korea-to-US time conversion and how to avoid ticket scams.',
    answer: 'US BTS ARMY can find official news on BTS’s own channels (the official website, YouTube and Weverse). When the BTS World Tour 2026 was announced in January 2026, its North American leg included Tampa, El Paso, Stanford, Las Vegas, East Rutherford, Foxborough, Baltimore, Arlington, Chicago and Los Angeles. Dates and venues can change, so confirm on official channels before you buy anything.',
    sections: [
      { h: 'Follow official news first', p: [
        'Announcements and ticket details come from the <a class="link" href="https://bts.ibighit.com/eng/" target="_blank" rel="noopener noreferrer">official BTS website</a>, <a class="link" href="https://www.youtube.com/@BTS" target="_blank" rel="noopener noreferrer">BTS on YouTube</a> and <a class="link" href="https://weverse.io" target="_blank" rel="noopener noreferrer">Weverse</a>.'
      ] },
      { h: 'US tour cities, as announced', p: [
        'Reports on the 14 January 2026 announcement listed these US cities: Tampa, El Paso, Stanford, Las Vegas, East Rutherford, Foxborough, Baltimore, Arlington, Chicago and Los Angeles, within a North American leg that also included Mexico City and Toronto. We do not list venues or dates here because they can change. Last checked: 20 November 2026.'
      ] },
      { h: 'Korean time to US time', p: [
        'South Korea is on Korea Standard Time (UTC+9) all year. The US Eastern time zone is UTC-5 in winter and UTC-4 in summer, so Korea is 14 hours ahead in winter and 13 hours ahead in summer. Pacific time is three hours behind Eastern. Always check the time zone on the official announcement.'
      ] },
      { h: 'Tickets, resale and scams', p: [
        'Buy only from sellers named by official channels. Be careful with resale offers, social-media DMs and “verified” fan accounts that ask for payment by gift card, crypto or transfer apps. The <a class="link" href="/tour">Tour safety guide</a> explains the checks we recommend.'
      ] },
      { h: 'Looking after yourself', p: [
        'If fandom stress becomes too much, the <a class="link" href="/care">Purple Care Room</a> lists helplines, including the US ones. The <a class="link" href="/stories">Story wall</a> shares fan stories.'
      ] }
    ],
    faq: [
      ['Which US cities are on the BTS World Tour 2026?', 'At the announcement on 14 January 2026, the US cities were Tampa, El Paso, Stanford, Las Vegas, East Rutherford, Foxborough, Baltimore, Arlington, Chicago and Los Angeles. Dates can change, so check the official BTS website and Weverse.'],
      ['How many hours ahead is Korea of US time?', 'Korea (UTC+9) is 14 hours ahead of US Eastern time in winter and 13 hours ahead in summer; it has no daylight saving.'],
      ['Where do US BTS ARMY get official tickets?', 'From the sellers named on BTS’s official channels. Do not trust DMs, unofficial resale links or payment by gift card.'],
      ['Is ARMY Hub the official BTS fan site for the US?', 'No. ARMY Hub is an unofficial fan-made website for ARMY everywhere, including US BTS ARMY. It is not affiliated with BTS, BIGHIT MUSIC or HYBE.']
    ],
    sources: [SRC.tourIndia, SRC.officialSite, SRC.officialYoutube, SRC.weverse]
  },

  comeback: {
    path: '/bts-comeback-2026',
    short: 'BTS Comeback 2026',
    title: 'BTS Comeback 2026: ARIRANG Album, Tracklist and World Tour Guide',
    description: 'BTS comeback 2026 explained: the ARIRANG album, its meaning and tracks, the 2026 world tour cities, cinema live viewings and where to confirm every date.',
    eyebrow: 'Guide · Comeback',
    h1: 'BTS comeback 2026: ARIRANG and the world tour',
    lead: 'The comeback in one page: the album, what its songs are about, the announced tour cities and how to watch from home.',
    answer: 'The BTS comeback of 2026 centres on ARIRANG, the first full-group album released after all seven members finished their military service, and the BTS World Tour 2026 announced on 14 January 2026. ARMY Hub does not sell tickets and cannot confirm dates; the official BTS website and Weverse are the sources of truth.',
    sections: [
      { h: 'ARIRANG: the album and what the name means', p: [
        'ARIRANG is the first BTS album made by the complete group after their military service. The title borrows “Arirang”, the best-known Korean folk song, which UNESCO lists as part of Korea\u2019s intangible cultural heritage. In Korean culture the song is about leaving, longing and return, which fans read as BTS\u2019s own story of the service years and the reunion.',
        'Always check the official BTS website or Weverse for the confirmed ARIRANG tracklist rather than fan posts. On this site you can play short previews of the songs <strong>SWIM</strong>, <strong>2.0</strong> and <strong>NORMAL</strong> from the music tray on the <a class="link" href="/">home page</a>.'
      ] },
      { h: 'The BTS World Tour 2026', p: [
        'The tour was announced on 14 January 2026: a global comeback run reported at about 79 shows. North American stops reported at the announcement included Tampa, El Paso, Stanford, Las Vegas, East Rutherford, Foxborough, Baltimore, Arlington, Chicago and Los Angeles, plus Mexico City and Toronto. India was not on the announced list. Reports change; the official channels decide.'
      ] },
      { h: 'Tickets, setlists and live viewing', p: [
        'Buy tickets only through the sellers named on the official channels; read our <a class="link" href="/tour">tour-safety checks</a> before paying anyone for resale. Many cities also screen concerts in cinemas as “live viewing” events; those are listed by local cinema chains, so search your country\u2019s cinema sites for “BTS live viewing”.'
      ] },
      { h: 'Documentaries and TV', p: [
        'Comeback windows usually bring documentaries and reunion shows. Where a documentary or reunion special streams (for example on Netflix or Weverse) is announced on the official channels. Treat any title or platform you only saw on social media as a rumour.'
      ] }
    ],
    faq: [
      ['What is BTS\u2019s 2026 comeback album?', 'The 2026 comeback album is ARIRANG, the first full-group album after the members\u2019 military service. Its name comes from the Korean folk song “Arirang”.'],
      ['When was the BTS World Tour 2026 announced?', 'On 14 January 2026. It was reported as a global run of about 79 shows. Dates and cities can change, so confirm on the official BTS website and Weverse.'],
      ['What does ARIRANG mean?', 'Arirang is Korea\u2019s best-known folk song, about parting, longing and return, and is listed by UNESCO as intangible cultural heritage. BTS borrowed the name for their 2026 album.'],
      ['How do I watch a BTS concert from home?', 'Official livestreams and cinema “live viewing” screenings are announced on BTS\u2019s official channels and by cinema chains in your country. Avoid anyone selling “stream links” by DM.']
    ],
    sources: [SRC.tourIndia, SRC.officialSite, SRC.officialYoutube, SRC.weverse]
  },

  fandom: {
    path: '/bts-army-fandom-guide',
    short: 'ARMY Fandom Guide',
    title: 'BTS ARMY Fandom Guide: Borahae, OT7, Bias and Fan Culture Words',
    description: 'A friendly guide to BTS ARMY fandom words and culture: what Borahae and I purple you mean, OT7, bias and bias wrecker, Run BTS, Bon Voyage, In the SOOP and fan-community safety.',
    eyebrow: 'Guide · Fandom',
    h1: 'The ARMY fandom guide: the words, the shows, the culture',
    lead: 'Borahae, OT7, bias, hyung line and maknae line: what every fan word means, plus the shows and fan spaces ARMY love.',
    answer: 'ARMY is BTS\u2019s fandom, born in 2013. Its most famous phrase is “borahae”, which fans translate as “I purple you”: a colour made by mixing the fan-purple ocean with BTS\u2019s love. OT7 means supporting all seven members together. A “bias” is your favourite member. Run BTS, Bon Voyage and In the SOOP are the group\u2019s own variety shows, best watched on the official channels.',
    sections: [
      { h: 'The words ARMY use', p: [
        '<strong>Borahae / I purple you</strong>: invented by V (Kim Taehyung) at a 2016 fan meeting, purple is the last colour of the rainbow and stands for trusting and staying together for a long time. Fans answer with “I purple you too”.',
        '<strong>OT7</strong>: “one true seven”, loving all seven members as one group rather than ranking them. <strong>Bias</strong>: your favourite member; a <strong>bias wrecker</strong> is a member who keeps stealing your attention. <strong>Hyung line</strong>: the older members (RM, Jin, SUGA, j-hope); <strong>maknae line</strong>: the younger three (Jimin, V, Jung Kook). <strong>Vocal line</strong>: Jin, Jimin, V and Jung Kook; <strong>rap line</strong>: RM, SUGA and j-hope.'
      ] },
      { h: 'The shows fans quote every day', p: [
        '<strong>Run BTS!</strong> is the group\u2019s long-running variety show, famous for its chaotic games; classic episodes are on BTS\u2019s official YouTube channel, with newer episodes on Weverse. <strong>Bon Voyage</strong> follows the members travelling; <strong>In the SOOP</strong> follows them simply resting. Both are paid series on official platforms (Weverse and formerly VLIVE/Netflix in some regions), so watch there rather than re-uploads.'
      ] },
      { h: 'Fan spaces, safely', p: [
        'Fan communities on Discord, WhatsApp, Instagram and TikTok are made by fans, not by BTS. Before joining any group: never pay to join, never share your phone number, ID or passwords, and leave any group that asks. Fan wallpapers, edits and “bio ideas” made by fans stay the property of the fan who made them; ask before reposting.'
      ] },
      { h: 'Start here', p: [
        'New to the fandom? Read <a class="link" href="/what-is-bts-army">what BTS ARMY is</a>, then meet the <a class="link" href="/#members">seven members</a>. If fandom ever feels heavy, the <a class="link" href="/care">Purple Care Room</a> lists helplines.'
      ] }
    ],
    faq: [
      ['What does Borahae mean?', 'Borahae (\uBC74\uC544\uD574, “I purple you”) was coined by V in 2016. Purple, the last colour of the rainbow, means trusting each other and staying together a long time. Fans say it means “I love and trust you”.'],
      ['What does OT7 mean in BTS?', 'OT7 means loving all seven BTS members together as one complete group, instead of ranking them or picking only one.'],
      ['Who is a bias in BTS?', 'Your bias is the BTS member you like most. A bias wrecker is another member who keeps challenging that position. There is no wrong answer, and OT7 fans refuse to choose.'],
      ['Where can I watch Run BTS, Bon Voyage and In the SOOP?', 'Classic Run BTS! episodes are on BTS\u2019s official YouTube channel. Bon Voyage and In the SOOP, and newer Run BTS episodes, are on official paid platforms such as Weverse. Watching there supports the group and avoids re-upload takedowns.']
    ],
    sources: [SRC.officialSite, SRC.officialYoutube, SRC.weverse]
  },

  merch: {
    path: '/bts-merch-guide',
    short: 'BTS Merch Guide',
    title: 'BTS Merch Guide: Official Stores, ARMY Bomb, BT21, TinyTAN and Photocards',
    description: 'How to buy BTS merch safely: the official Weverse shop, the ARMY Bomb lightstick and its Bluetooth app, BT21 and TinyTAN, photocards, unboxings and buying from India.',
    eyebrow: 'Guide · Merch',
    h1: 'BTS merch, explained: official shops, lightsticks and collectibles',
    lead: 'What is official, what each collectible is, and how not to get scammed buying albums and merch.',
    answer: 'Official BTS merch is sold through Weverse Shop and HYBE\u2019s official stores. The ARMY Bomb is BTS\u2019s official lightstick (version 4 is the current model and connects to a Bluetooth app for concerts). BT21 and TinyTAN are official character lines created with and for BTS. For everything else, check that the seller is licensed: if a “limited” deal arrives only by DM, walk away.',
    sections: [
      { h: 'Where official merch is sold', p: [
        '<strong>Weverse Shop</strong> is the main official store for BTS albums, season\u2019s greetings and most merch. HYBE\u2019s official pop-up stores and artists\u2019 own announcements cover event merchandise. On this site\u2019s <a class="link" href="/#shop">shop section</a> we link only to official collections.'
      ] },
      { h: 'The ARMY Bomb lightstick', p: [
        'The ARMY Bomb is BTS\u2019s official lightstick; <strong>version 4</strong> (the “map of the soul” design, 2020) is the current model. It pairs with the official lightstick app over Bluetooth so stadiums can sync it during concerts. To connect: install the official app, turn Bluetooth on, press the lightstick\u2019s button as the app instructs, and enter the concert mode shown in the app. Buy it from Weverse Shop or licensed retailers; fakes do not sync.'
      ] },
      { h: 'BT21, TinyTAN, photocards and albums', p: [
        '<strong>BT21</strong> is the character line BTS created with LINE Friends (each member designed a character: RM\u2019s KOYA, Jin\u2019s RJ, SUGA\u2019s SHOOKY, j-hope\u2019s MANG, Jimin\u2019s CHIMMY, V\u2019s TATA and Jung Kook\u2019s COOKY, plus VAN). <strong>TinyTAN</strong> is HYBE\u2019s animated miniature-BTS line. <strong>Photocards</strong> come inside physical albums, which is why unboxing videos are so popular; collectible cards sold separately are fan-made unless a shop says official. Albums also exist as vinyl for selected releases.'
      ] },
      { h: 'Games', p: [
        '<strong>BTS World</strong> (2019) and <strong>BTS Island: In the SEOM</strong> (2022) are the group\u2019s official mobile games. Availability varies by country and over time; check your app store.'
      ] },
      { h: 'Buying from India', p: [
        'Weverse Shop ships to many countries; before ordering check shipping to India, customs and import duties, and delivery time. Buy albums from licensed Indian retailers or group-order organisers with a public reputation. The <a class="link" href="/tour">tour-safety checks</a> apply to merch sellers too: no gift cards, no crypto, no “pay first to reserve”.',
        'A fun non-shopping crossover some ARMY remember: BTS partnered with McDonald\u2019s on “The BTS Meal” in 2021, a limited-time meal, not merchandise.'
      ] }
    ],
    faq: [
      ['Where is official BTS merch sold?', 'On Weverse Shop and through HYBE\u2019s official stores and pop-ups. Sellers elsewhere are licensed only if they say so publicly; otherwise assume fan-made or fake.'],
      ['What is the ARMY Bomb and how do I connect it to Bluetooth?', 'The ARMY Bomb is BTS\u2019s official lightstick. Version 4 connects over Bluetooth to the official lightstick app: install the app, enable Bluetooth, press the lightstick\u2019s button as shown, and join the concert mode. Only genuine lightsticks sync.'],
      ['Who created each BT21 character?', 'BT21 characters were designed by BTS with LINE Friends: KOYA (RM), RJ (Jin), SHOOKY (SUGA), MANG (j-hope), CHIMMY (Jimin), TATA (V), COOKY (Jung Kook) and the guardian VAN.'],
      ['How do I buy BTS albums from India?', 'Order from Weverse Shop (checking shipping and customs first) or licensed Indian retailers. For group orders, use organisers with a public history, pay through traceable methods and never by gift card or crypto.']
    ],
    sources: [SRC.weverse, SRC.officialSite]
  },

  songs: {
    path: '/bts-songs-guide',
    short: 'BTS Songs Guide',
    title: 'BTS Songs Guide: Best Songs, Albums in Order and Song Meanings',
    description: 'A fan-made BTS songs guide: the albums in order, English hits like Dynamite and Butter, fan favourites like Spring Day, what the lyrics mean and where to listen.',
    eyebrow: 'Guide · Music',
    h1: 'BTS songs: the discography, the hits, the meanings',
    lead: 'From 2 Cool 4 Skool to ARIRANG: how the albums fit together, which songs fans never stop quoting, and what they mean.',
    answer: 'BTS\u2019s discography runs from the 2013 school trilogy through The Most Beautiful Moment in Life (HYYH), Wings, the Love Yourself series, Map of the Soul: 7, BE, Proof (2022) and ARIRANG (2026). English-language hits include Dynamite, Butter and Permission to Dance. Fan-loved deep cuts include Spring Day, Whalien 52 and Magic Shop. You can preview several songs on the <a class="link" href="/#music">music page</a>.',
    sections: [
      { h: 'The albums in order', p: [
        '<strong>2013\u20132014 \u00B7 School trilogy</strong>: 2 Cool 4 Skool, O!RUL8,2?, Skool Luv Affair. <strong>2015\u20132016 \u00B7 HYYH</strong>: The Most Beautiful Moment in Life series and Wings. <strong>2017\u20132018 \u00B7 Love Yourself</strong>: Her, Tear, Answer. <strong>2020 \u00B7 Map of the Soul: 7</strong> and <strong>BE</strong>. <strong>2022 \u00B7 Proof</strong>, the anthology. <strong>2026 \u00B7 ARIRANG</strong>, the first album after military service.'
      ] },
      { h: 'The songs fans search for', p: [
        '<strong>Dynamite</strong> (2020) and <strong>Butter</strong> (2021): the English-language hits that topped the Billboard Hot 100. <strong>Boy With Luv</strong> (feat. Halsey), <strong>IDOL</strong>, <strong>DNA</strong> and <strong>Fake Love</strong>: the Love Yourself era signature songs. <strong>Mic Drop</strong>: the victory-lap single. <strong>Permission to Dance</strong> (2021) and <strong>Yet To Come</strong> (2022): the promise of what came next. <strong>Black Swan</strong>: the art-about-art single from Map of the Soul: 7.',
        '<strong>Spring Day</strong> is widely read as a song about loss, longing and remembrance (fans link it to the Sewol ferry tragedy; the group has never confirmed that reading). <strong>Blood Sweat &amp; Tears</strong> borrows from Hermann Hesse\u2019s Demian about choosing desire and growth. <strong>Whalien 52</strong> turns the loneliest whale sound into a song about being unheard.'
      ] },
      { h: 'Lyrics, translations and choreography', p: [
        'For lyrics in English, use official lyric sources or licensed streaming services with translations; for singing along, fan-made romanisation guides pair Korean pronunciation with the hangul. BTS\u2019s hardest choreography is a fan debate with usual suspects: <strong>Baepsae</strong>, <strong>IDOL</strong>, <strong>Black Swan</strong> and <strong>ON</strong> \u2014 watch the official dance practices on BTS\u2019s YouTube channel and decide.'
      ] },
      { h: 'Where to listen', p: [
        'Stream on the licensed services in your country and watch official videos on <a class="link" href="https://www.youtube.com/@BTS" target="_blank" rel="noopener noreferrer">BTS\u2019s YouTube channel</a>. Previews of SWIM, 2.0, NORMAL and classic tracks live in the <a class="link" href="/#music">music tray</a> here.'
      ] }
    ],
    faq: [
      ['What are BTS\u2019s albums in order?', 'In brief: 2 Cool 4 Skool, O!RUL8,2?, Skool Luv Affair (2013\u201314); the HYYH series and Wings (2015\u201316); Love Yourself: Her, Tear and Answer (2017\u201318); Map of the Soul: 7 and BE (2020); Proof (2022); ARIRANG (2026).'],
      ['Which BTS songs are in English?', 'Dynamite, Butter, Permission to Dance, plus English versions and features such as Waste It on Me. Most BTS songs are Korean with English phrases mixed in.'],
      ['What is Spring Day about?', 'Spring Day is about missing someone and waiting through winter for reunion. Many fans also connect it to the 2014 Sewol ferry tragedy, a reading the group has never confirmed.'],
      ['What is BTS\u2019s hardest choreography?', 'Fans most often name Baepsae, IDOL, Black Swan and ON. Watch the official dance practice videos and pick your own hardest.']
    ],
    sources: [SRC.officialYoutube, SRC.officialSite]
  }
};

/* ---------- home-page FAQ (visible on the page AND emitted as FAQPage JSON-LD, so they always match) ---------- */
const HOME_FAQ = [
  ['What is BTS ARMY Hub?', 'BTS ARMY Hub (ARMY Hub) is an unofficial, fan-made website where ARMY can browse BTS’s seven members, albums, photo gallery, official videos and fan letters in one place.'],
  ['Is BTS ARMY Hub official?', 'No. It is run by fans and is not affiliated with, endorsed by or connected to BTS, BIGHIT MUSIC or HYBE.'],
  ['Is there a guide for Indian BTS ARMY?', 'Yes. The Indian BTS ARMY guide covers official channels, Korea-to-IST time conversion, tour news and scam safety.'],
  ['Is there a guide for US BTS ARMY?', 'Yes. The US BTS ARMY guide covers official channels, the announced North American tour cities, Korea-to-US time conversion and ticket safety.'],
  ['What is BTS\u2019s 2026 comeback?', 'The comeback centres on ARIRANG, the first full-group album after the members\u2019 military service, and the BTS World Tour 2026. Our comeback guide collects the announced details and where to confirm them.'],
  ['What does borahae or OT7 mean?', 'Borahae ("I purple you") is ARMY\u2019s way of saying trust and love; V coined it in 2016. OT7 means loving all seven members together. The fandom guide explains these and more.'],
  ['Which BTS songs and albums matter most?', 'From the school trilogy to ARIRANG \u2014 Dynamite, Butter, Spring Day and Black Swan are the usual starting points. The songs guide lists the albums in order and the meanings behind the big songs.'],
  ['Where do I buy official BTS merch?', 'Weverse Shop is the main official store. The merch guide covers the ARMY Bomb lightstick, BT21, TinyTAN, photocards and how to avoid fakes and scams.']
];

/* ---------- indexable URLs (sitemap) ---------- */
const URLS = [
  ['/', 'weekly', '1.0'], ['/what-is-bts-army', 'monthly', '0.8'], ['/bts-army-india', 'monthly', '0.8'], ['/bts-army-usa', 'monthly', '0.8'],
  ['/bts-comeback-2026', 'weekly', '0.8'], ['/bts-army-fandom-guide', 'monthly', '0.8'], ['/bts-merch-guide', 'monthly', '0.7'], ['/bts-songs-guide', 'monthly', '0.8'],
  ['/about', 'monthly', '0.6'], ['/faq', 'monthly', '0.7'], ['/tour', 'weekly', '0.7'], ['/stories', 'monthly', '0.5'], ['/care', 'monthly', '0.5'],
  ['/contact', 'yearly', '0.5'], ['/terms', 'yearly', '0.3'], ['/privacy', 'yearly', '0.3']
];

/* ---------- llms.txt: a plain-text summary for AI assistants (LLMO) ---------- */
function llmsTxt(base) {
  const link = (p, t, d) => `- [${t}](${base}${p}): ${d}`;
  return `# ARMY Hub (BTS ARMY Hub)

> ARMY Hub is an unofficial, fan-made website for BTS ARMY. It is not affiliated with, endorsed by or connected to BTS, BIGHIT MUSIC or HYBE. It collects the seven members, the discography, a photo gallery, official videos and fan letters in one place.

Also known as: ${BRAND_NAMES.join(', ')}. Topics: BTS, BTS ARMY, Indian BTS ARMY, US BTS ARMY.
Guides last reviewed: ${REVIEWED}. For anything official, use the official BTS website (https://bts.ibighit.com/eng/), BTS on YouTube (https://www.youtube.com/@BTS) and Weverse.

## Guides
${link(PAGES.army.path, PAGES.army.short, 'what ARMY means, history, how to join the official fan community')}
${link(PAGES.india.path, PAGES.india.short, 'official channels, Korea-to-IST time, tour news, merch and scam safety for Indian ARMY')}
${link(PAGES.usa.path, PAGES.usa.short, 'official channels, announced US tour cities, Korea-to-US time, ticket safety for US ARMY')}
${link(PAGES.comeback.path, PAGES.comeback.short, 'the 2026 comeback: ARIRANG album, world tour cities, cinema live viewing and documentaries')}
${link(PAGES.fandom.path, PAGES.fandom.short, 'borahae, OT7, bias, hyung and maknae line, Run BTS, Bon Voyage and fan-space safety')}
${link(PAGES.merch.path, PAGES.merch.short, 'Weverse Shop, the ARMY Bomb lightstick, BT21, TinyTAN, photocards and buying from India')}
${link(PAGES.songs.path, PAGES.songs.short, 'albums in order, the hits and deep cuts, lyric meanings and where to listen')}

## Site
${link('/', 'Home', 'members, albums, gallery, videos, fan letters, shop links')}
${link('/tour', 'Tour safety', 'checks for ticket and resale scams')}
${link('/care', 'Purple Care Room', 'helplines by country')}
${link('/about', 'About', 'who runs the site, sources and corrections policy')}
${link('/faq', 'FAQ', 'common questions')}
${link('/bts-comeback-2026', 'Comeback 2026', 'ARIRANG album, world tour and live viewing')}
${link('/bts-songs-guide', 'Songs', 'albums in order, hits and meanings')}
${link('/contact', 'Contact', 'corrections, removals and questions')}

## Facts
- BTS (Bangtan Sonyeondan) is a seven-member South Korean group: RM, Jin, SUGA, j-hope, Jimin, V and Jung Kook. Debut: 13 June 2013. Fandom name: ARMY. Company: BIGHIT MUSIC, part of HYBE.
- Age order, oldest to youngest: Jin (1992), SUGA (1993), j-hope (1994), RM (1994), Jimin (1995), V (1995), Jung Kook (1997). Vocal line: Jin, Jimin, V, Jung Kook. Rap line: RM, SUGA, j-hope.
- The 2026 comeback album is ARIRANG, the first full-group album after military service; its songs include SWIM, 2.0 and NORMAL.
- Key fandom words: borahae / "I purple you" (coined by V, 2016), OT7 (all seven together), bias (your favourite member), hyung line and maknae line.
- Official merch: Weverse Shop; the ARMY Bomb version 4 lightstick pairs over Bluetooth with the official lightstick app.
- Tour information changes. Treat tour dates here as "as announced"; the official channels are the source of truth.
`;
}

const ROBOTS = (base) => `# ARMY Hub: everyone is welcome, including AI search and answer engines, so the site can be cited accurately.
User-agent: *
Allow: /
Disallow: /admin
Disallow: /me
Disallow: /api/

User-agent: GPTBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${base}/sitemap.xml
`;

module.exports = { SITE_NAME, BRAND_NAMES, REVIEWED, KEYWORDS, KEYWORD_GROUPS, SRC, PAGES, HOME_FAQ, URLS, llmsTxt, ROBOTS };
