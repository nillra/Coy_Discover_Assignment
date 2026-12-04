import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../data");
const dataFile = path.join(dataDir, "store.json");

const seedProfiles = [
  ["Aarav",24,"Coffee, conversations and weekend treks.","Bengaluru",["Travel","Music","Hiking"]],
  ["Ananya",23,"Finding new cafés and collecting little moments.","Hyderabad",["Food","Photography","Books"]],
  ["Rohan",25,"Software developer by day, badminton player by evening.","Pune",["Technology","Badminton","Movies"]],
  ["Meera",22,"Always up for a spontaneous road trip.","Chennai",["Travel","Art","Music"]],
  ["Ishaan",26,"Fitness, good food and better playlists.","Mumbai",["Fitness","Food","Music"]],
  ["Diya",24,"Bookstores, sunsets and long walks.","Bengaluru",["Books","Nature","Coffee"]],
  ["Kabir",23,"Learning guitar. Open to music recommendations.","Delhi",["Music","Gaming","Travel"]],
  ["Sana",25,"A curious mind with a love for design.","Kochi",["Design","Art","Reading"]],
  ["Aditya",27,"Weekend cyclist and amateur chef.","Hyderabad",["Cycling","Cooking","Fitness"]],
  ["Nisha",22,"Here for meaningful conversations.","Jaipur",["Movies","Food","Dance"]],
  ["Vihaan",24,"Mountains over beaches, most days.","Dehradun",["Hiking","Photography","Travel"]],
  ["Tara",23,"Dancing through life, one playlist at a time.","Mumbai",["Dance","Music","Fashion"]],
  ["Arjun",26,"Cricket, coding and chai.","Chennai",["Cricket","Technology","Food"]],
  ["Ira",24,"I paint when words aren't enough.","Pune",["Art","Museums","Coffee"]],
  ["Dev",25,"Trying every street-food spot in town.","Delhi",["Food","Travel","Movies"]],
  ["Riya",22,"Nature lover and plant parent.","Bengaluru",["Nature","Gardening","Books"]],
  ["Neil",27,"A little introverted, very curious.","Kochi",["Reading","Technology","Hiking"]],
  ["Aisha",24,"Ocean air and live music, please.","Goa",["Music","Beach","Photography"]],
  ["Karan",23,"Badminton enthusiast and movie buff.","Jaipur",["Badminton","Movies","Fitness"]],
  ["Pooja",26,"Making ordinary days memorable.","Hyderabad",["Cooking","Travel","Art"]],
  ["Manav",24,"I like building things and exploring places.","Mumbai",["Technology","Travel","Cycling"]],
  ["Zoya",25,"Dessert first. Questions later.","Bengaluru",["Baking","Food","Fashion"]],
  ["Siddharth",22,"Football, friends and fresh air.","Pune",["Football","Fitness","Gaming"]],
  ["Kavya",24,"A storyteller who loves discovering new places.","Chennai",["Writing","Travel","Books"]],
  ["Reyansh",26,"Learning something new every day.","Delhi",["Technology","Photography","Music"]],
  ["Mira",23,"Concerts are my happy place.","Kochi",["Music","Dance","Travel"]],
  ["Atharv",25,"Early morning runs and late-night films.","Mumbai",["Running","Movies","Coffee"]],
  ["Lavanya",22,"Creative soul, practical mind.","Hyderabad",["Design","Art","Reading"]],
  ["Pranav",27,"Let's talk about food and football.","Bengaluru",["Football","Food","Travel"]],
  ["Sia",24,"Chasing sunsets and good stories.","Goa",["Beach","Photography","Books"]]
];

const photoIds = [
  "photo-1500648767791-00dcc994a43e",
  "photo-1534528741775-53994a69daeb",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1531123897727-8f129e1688ce",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1524504388940-b1c1722653e1"
];

function createInitialData() {
  return {
    profiles: seedProfiles.map((p, index) => ({
      id: index + 1,
      name: p[0],
      age: p[1],
      photo: `https://images.unsplash.com/${photoIds[index % photoIds.length]}?auto=format&fit=crop&w=900&q=85`,
      bio: p[2],
      city: p[3],
      interests: p[4]
    })),
    // Private demo data: never send this collection to the frontend.
    incomingLikes: [1,4,6,9,12,15,18,22,27,30],
    swipes: [],
    matches: []
  };
}

fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify(createInitialData(), null, 2), "utf8");
}

export function readData() {
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

export function writeData(data) {
  const tempFile = `${dataFile}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tempFile, dataFile);
}
