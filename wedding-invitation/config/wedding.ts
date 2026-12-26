// Edit everything here. Put your photos in /public and change the paths.
const art = "/art/chateau.svg";
export const wedding = {
  couple: ["Meryem", "Jalal"], initials: "M & J",
  date: "Saturday 19 Mai 2027", time: "3:00 pm",
  hero: art, music: "", // e.g. "/music.mp3"
  intro: "We met on a rainy evening and have been sharing one umbrella ever since. Come and celebrate with us.",
  story: [
    { title: "The first meeting", text: "A borrowed umbrella, a long walk home.", image: art },
    { title: "The proposal", text: "Among the roses, the summer before.", image: art },
  ],
  venues: [
    { name: "Ceremony", place: "Château des Tilleuls, rose garden", time: "3:00 pm", query: "Lille, France" },
    { name: "Reception", place: "Château des Tilleuls, orangery", time: "7:00 pm", query: "Lille, France" },
  ],
  programme: [["2:30 pm","Guests arrive"],["3:00 pm","Ceremony"],["4:30 pm","Champagne in the garden"],["7:00 pm","Dinner"],["10:00 pm","Dancing"]],
  gallery: [art, art, art, art],
  info: [
    ["Getting there", "Free parking on site. Add your train and airport details here."],
    ["Where to stay", "Add two or three nearby hotels and any booking code."],
    ["Dress code", "Garden formal, in soft colours."],
    ["Contact", "hello@example.com"],
  ],
};
