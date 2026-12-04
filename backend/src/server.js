import express from "express";
import cors from "cors";
import { readData, writeData } from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;
const DEMO_USER_ID = 1;

app.use(cors({ origin: true }));
app.use(express.json({ limit: "100kb" }));

function publicProfile(profile) {
  // Deliberately whitelist public fields. Never return incomingLikes.
  return {
    id: profile.id,
    name: profile.name,
    age: profile.age,
    photo: profile.photo,
    bio: profile.bio,
    city: profile.city,
    interests: profile.interests
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "coy-discover-api" });
});

app.get("/api/feed", (_req, res) => {
  try {
    const data = readData();
    const swipedIds = new Set(
      data.swipes
        .filter(swipe => swipe.userId === DEMO_USER_ID)
        .map(swipe => swipe.profileId)
    );

    const feed = data.profiles
      .filter(profile => !swipedIds.has(profile.id))
      .map(publicProfile);

    res.json(feed);
  } catch (error) {
    console.error("GET /api/feed:", error);
    res.status(500).json({ error: "Unable to load discovery feed." });
  }
});

app.post("/api/swipe", (req, res) => {
  const profileId = Number(req.body?.profileId);
  const action = req.body?.action;

  if (!Number.isInteger(profileId) || profileId <= 0) {
    return res.status(400).json({ error: "profileId must be a positive integer." });
  }
  if (!["like", "pass"].includes(action)) {
    return res.status(400).json({ error: 'action must be "like" or "pass".' });
  }

  try {
    const data = readData();
    const profile = data.profiles.find(item => item.id === profileId);
    if (!profile) {
      return res.status(404).json({ error: "Profile not found." });
    }

    const alreadySwiped = data.swipes.some(
      swipe => swipe.userId === DEMO_USER_ID && swipe.profileId === profileId
    );
    if (alreadySwiped) {
      return res.status(409).json({ error: "You have already swiped on this profile." });
    }

    data.swipes.push({
      userId: DEMO_USER_ID,
      profileId,
      action,
      createdAt: new Date().toISOString()
    });

    const isMatch = action === "like" && data.incomingLikes.includes(profileId);
    if (isMatch) {
      const alreadyMatched = data.matches.some(
        match => match.userId === DEMO_USER_ID && match.profileId === profileId
      );
      if (!alreadyMatched) {
        data.matches.push({
          userId: DEMO_USER_ID,
          profileId,
          createdAt: new Date().toISOString()
        });
      }
    }

    writeData(data);

    return res.json({
      success: true,
      match: isMatch,
      ...(isMatch ? { matchedProfile: publicProfile(profile) } : {})
    });
  } catch (error) {
    console.error("POST /api/swipe:", error);
    return res.status(500).json({ error: "Unable to record swipe." });
  }
});

app.get("/api/matches", (_req, res) => {
  try {
    const data = readData();
    const matches = data.matches
      .filter(match => match.userId === DEMO_USER_ID)
      .map(match => data.profiles.find(profile => profile.id === match.profileId))
      .filter(Boolean)
      .map(publicProfile);

    res.json(matches);
  } catch (error) {
    console.error("GET /api/matches:", error);
    res.status(500).json({ error: "Unable to load matches." });
  }
});

app.use((req, res) => res.status(404).json({ error: "Route not found." }));

app.listen(PORT, () => {
  console.log(`Coy Discover API running at http://localhost:${PORT}`);
});
