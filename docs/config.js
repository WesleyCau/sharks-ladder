/* Firebase web app config: turns on shared live data.
   Set firebase to null and the site runs in single-device mode (data stays in this browser).
   These values are not secret: access is controlled by the database rules in database.rules.json. */
window.LADDER_CONFIG = {
  /* true: the Organiser tab needs no login (anyone with the link can manage the league).
     To bring the login back: set this to false and publish database.rules.login.json in Firebase. */
  openOrganiser: true,
  /* The front page behind the league name. photo and logo are files in docs/img. champion: the latest finished season's winner.
     winners: a photo with a heading and a caption, shown under the champion.
     finished: true once the season is over. The winners' photo then takes the headline's place, "Top of the ladder now"
     goes, and each other bracket (starting level, male or female) gets a champion banner with second and third.
     Set it back to false when the next season starts. */
  club: {
    finished: true,
    kicker: "Southern Sharks Pickleball Club · Seaford Recreation Centre",
    headline: ["Climb.", "Defend.", "Repeat."],
    pitch: "The Ladder League: a competitive pickleball league.",
    photo: { src: "img/players.webp", alt: "Ladder League players lined up on court at the end of a night, paddles in hand", w: 1324, h: 540 },
    logo: { src: "img/ladder-league.png", alt: "Southern Sharks Pickleball Club Ladder League, a competitive pickleball league, Seaford Recreation Centre" },
    champion: { label: "Season 7 champion", id: "p1", name: "Parth Suri", rating: "4.263", note: "Top of the Season 7 ladder, ahead of Matthew Kwok (4.143) and Mike Doecke (4.054)" },
    winners: { title: "Season 7 winners", src: "img/season7-winners.jpg", w: 1000, h: 1422, caption: "Cath, Parth and Belinda with their Season 7 medals.", alt: "Three Season 7 winners standing on court, each holding up a paddle with a medal hanging from it" },
  },
  firebase: {
    apiKey: "AIzaSyBg_CHvrM8SJk94b6c5gVinSz58ck1fVZU",
    authDomain: "sharks-ladder.firebaseapp.com",
    databaseURL: "https://sharks-ladder-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "sharks-ladder",
    storageBucket: "sharks-ladder.firebasestorage.app",
    messagingSenderId: "436925978343",
    appId: "1:436925978343:web:dd5dbb3d7cde1a81ec3442",
  },
};
