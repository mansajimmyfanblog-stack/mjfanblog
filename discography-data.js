// MJ discography: one entry per song, newest first.
// kind: "o" = MJ Original, "c" = Collaboration, "f" = Film
// roles: only the roles she did (Lyrics, Music, Vocals, Production, Video)
// links: Listen buttons; review: the blog post's slug (leave "" if none)
export var SONGS = [
  { year: "2026", date: "14 Feb 2026", title: "Barf", kind: "o",
    roles: ["Lyrics", "Music", "Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=BfrFfgQ9ToM"]],
    review: "barf", others: "Producer: Elroy Vincent. Mixing and mastering: K.J. Singh" },
  { year: "2025", date: "21 Nov 2025", title: "Aavenga Kade O Maahi?", kind: "c",
    roles: ["Vocals", "Production", "Video"],
    links: [["Listen", "https://www.youtube.com/watch?v=f5xeI-GlEew"]],
    review: "", others: "Composer, lyrics, vocals: Ramneek Singh" },
  { year: "2025", date: "10 Jul 2025", title: "Kaisi Ye Aandhi Thee", kind: "o",
    roles: ["Lyrics", "Music", "Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=AglVK6GtKmY"]],
    review: "kaisi-ye-aandhi-thee", others: "Producer: Elroy Vincent. Mastering: Raag Sethi" },
  { year: "2025", date: "15 May 2025", title: "Seelan Ki Khushboo", kind: "o",
    roles: ["Lyrics", "Music", "Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=1Nf0GMFKEGo"]],
    review: "seelan-ki-khushboo", others: "Producer, guitar, bass: Raag Sethi" },
  { year: "2025", date: "3 Jan 2025", title: "Majdhare · Kaashi Raaghav (Gujarati)", kind: "f",
    roles: ["Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=jOCg8KXQ6uk"]],
    review: "", others: "Singers: Keerthi Sagathia & Mansa Jimmy. Music: Vatsal Goswami & Kavan Bhatt. Lyrics: Jatan Pandya. Arranged by: Vatsal-Kavan" },
  { year: "2024", date: "Oct 2024", title: "Chumma · Vicky Vidya Ka Woh Wala Video", kind: "f",
    roles: ["Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=Cf67EL0FkOE"]],
    review: "", others: "Composers: Sachin-Jigar. Lyrics: Vayu" },
  { year: "2024", date: "10 Sep 2024", title: "Mera Yaar Purana", kind: "o",
    roles: ["Lyrics", "Music", "Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=jccvobr4lU4"]],
    review: "mera-yaar-purana", others: "Co-performer and producer: Vaibhav Pani. Keys: Elroy Vincent. Flute: Shikhar Aggarwal. Tabla: Fareed Hussain. Harmonium: Mohd Iqbaal. Backing vocals: Kushagra, Kanika Pandey, Elna Maria. Mixed and mastered by: Tejus Srivastava. Soundchk Season 2." },
  { year: "2024", date: "21 Jan 2024", title: "Kuch Baat Karni Thi", kind: "o",
    roles: ["Lyrics", "Vocals"],
    links: [["Listen", "https://open.spotify.com/track/6hy6uXJ27eYiqI93s6ic7x"]],
    review: "kuch-baat-karni-thi-kbkt", others: "Arranged by: Elroy Vincent" },
  { year: "2023", date: "9 Oct 2023", title: "Maria · Coke Studio Bharat", kind: "c",
    roles: ["Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=HZkkw7Qf2wA"]],
    review: "mj-on-coke-studio-bharat", others: "Composers: Arijit Datta, Rhys Sebastian" },
  { year: "2023", date: "16 Feb 2023", title: "Naye Armaan · Minus One (New Chapter)", kind: "c",
    roles: ["Lyrics", "Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=VkzYFgBq_rE"], ["Instagram", "https://www.instagram.com/reel/Co4z-uLof7w/"]],
    review: "naye-armaan", others: "Composed and produced by: Tajdar Junaid" },
  { year: "2022", date: "30 Nov 2022", title: "Taa'biir", kind: "o",
    roles: ["Lyrics", "Music", "Vocals", "Production"],
    links: [["Listen", "https://www.youtube.com/watch?v=UUxaMbsWdJc"]],
        review: "taabiir", others: "Composer, producer: Elroy" },
  { year: "2022", date: "14 Jul 2022", title: "The Hymn Of Dharma · 777 Charlie (Hindi)", kind: "f",
    roles: ["Lyrics"],
    links: [["Lyric video", "https://www.youtube.com/watch?v=WFmM4L44q28"], ["Film version", "https://www.youtube.com/watch?v=ybCEip-_cJY"]],
    review: "the-hymn-of-dharma", others: "Music: Nobin Paul. Singer: Shubham Roy" },
  { year: "2022", date: "6 Jun 2022", title: "Mera Mann · James (Hindi)", kind: "f",
    roles: ["Lyrics"],
    links: [["Her version", "https://www.youtube.com/watch?v=UzsE_qNIPYc"], ["Film version", "https://www.youtube.com/watch?v=39Wskv8T-p8"]],
    review: "mera-mann", others: "Composer: Charan Raj" },
  { year: "2021", date: "24 Jul 2021", title: "Tu Na Aaya", kind: "o",
    roles: ["Lyrics", "Vocals"],
    links: [["Listen", "https://www.youtube.com/watch?v=eNU4CqLtbpo"]],
    review: "tu-na-aaya", others: "Music: Elroy Vincent. Arranged by: Elroy Vincent" },
  { year: "2020", date: "3 Jun 2020", title: "Goodbye Dylan", sub: "(Unofficial release)", kind: "o",
    roles: ["Lyrics", "Music", "Vocals", "Production", "Video"],
    links: [["Listen", "https://www.instagram.com/reels/CA-UzazjK0K/"]],
    review: "goodbye-dylan", others: "MJ recorded the song and the movie clip on her phone by herself." }
];

export var KINDS = {
  o: { label: "MJ Original", cls: "k-o" },
  c: { label: "Collaboration", cls: "k-c" },
  f: { label: "Film", cls: "k-f" }
};

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
export { esc };

var PLAY = '<svg width="10" height="12" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l10 6-10 6z" fill="currentColor"/></svg>';

// Listen buttons; a link left empty is skipped.
export function listenLinks(s) {
  return s.links.filter(function (l) { return l[1]; }).map(function (l) {
    return '<a class="listen" href="' + esc(l[1]) + '" target="_blank" rel="noopener" aria-label="' + esc(l[0] + ": " + s.title) + '">' + PLAY + esc(l[0]) + "</a>";
  }).join("");
}

export function roleChips(s) {
  return s.roles.map(function (r) { return '<span class="role">✓ ' + esc(r) + "</span>"; }).join("");
}

export function reviewLink(s, text) {
  return s.review ? '<a class="review" href="post.html?slug=' + esc(s.review) + '">' + esc(text) + "</a>" : "";
}
