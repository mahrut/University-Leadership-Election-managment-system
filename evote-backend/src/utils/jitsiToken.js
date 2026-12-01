// // utils/jitsiToken.js
// // Generates a signed JWT for Jitsi as a Service (JaaS / 8x8.vc)
// //
// // How to fill these values:
// //   1. Log in to https://jaas.8x8.vc
// //   2. Go to  API Keys  →  Generate New Key
// //   3. Copy:
// //      - APP_ID  → shown as "App ID" at the top of your JaaS dashboard (e.g. "vpaas-magic-cookie-abc123")
// //      - KID     → shown as "Key ID" next to your API key  (e.g. "vpaas-magic-cookie-abc123/1a2b3c")
// //      - PRIVATE_KEY → the full PEM block you download when you generate the key

// // const jwt = require("jsonwebtoken");

// // const APP_ID     = process.env.JAAS_APP_ID;      // e.g. "vpaas-magic-cookie-abc123"
// // const KID        = process.env.JAAS_KID;          // e.g. "vpaas-magic-cookie-abc123/1a2b3c"
// // const PRIVATE_KEY = process.env.JAAS_PRIVATE_KEY; // Full PEM string (with newlines kept)

// // /**
// //  * Generate a JaaS JWT for one user joining one room.
// //  *
// //  * @param {{ id: number|string, full_name: string, email: string }} user
// //  * @param {string} roomName  - the bare room name WITHOUT the app-id prefix,
// //  *                             e.g. "unielect-election-42-abc123"
// //  * @param {boolean} isModerator - true for candidates/managers, false for voters
// //  * @returns {string} signed JWT
// //  */
// // const generateJitsiToken = (user, roomName, isModerator = false) => {
// //   if (!APP_ID || !KID || !PRIVATE_KEY) {
// //     throw new Error(
// //       "JaaS credentials are missing. Set JAAS_APP_ID, JAAS_KID, and JAAS_PRIVATE_KEY in your .env"
// //     );
// //   }

// //   const now = Math.floor(Date.now() / 1000);

// //   const payload = {
// //     // Standard JWT claims
// //     iss: "chat",          // Must be "chat" for JaaS
// //     aud: "jitsi",
// //     sub: "vpaas-magic-cookie-e7dbfd6105384879b1bba30456b95ac1",          // Your JaaS App ID
// //     room: roomName,       // Room name (without app-id prefix)
// //     iat: now,
// //     exp: now + 60 * 60 * 2, // Token valid for 2 hours

// //     // JaaS user context
// //     context: {
// //       user: {
// //         id:          String(user.id),
// //         name:        user.full_name || user.name || "kidist",
// //         email:       user.email    || "ktilahun706@gmail.com",
// //         moderator:   isModerator   // candidates/managers can moderate; voters cannot
// //       },
// //       features: {
// //         livestreaming: false,
// //         recording:     false,
// //         // Candidates get transcription; voters don't need it
// //         transcription: isModerator,
// //         "outbound-call": false
// //       }
// //     }
// //   };

// //   // The key ID must be included in the JWT header so JaaS knows which public key to verify with
// //   return jwt.sign(payload, PRIVATE_KEY, {
// //     algorithm: "RS256",
// //     header: { alg: "RS256", kid: KID, typ: "JWT" }
// //   });
// // };

// // module.exports = generateJitsiToken;
// const jwt = require("jsonwebtoken");

// const APP_ID = process.env.JAAS_APP_ID;
// const KID = process.env.JAAS_KID;
// const PRIVATE_KEY = process.env.JAAS_PRIVATE_KEY.replace(/\\n/g, '\n');

// const generateJitsiToken = (user, roomName, isModerator = false) => {
//   if (!APP_ID || !KID || !PRIVATE_KEY) {
//     throw new Error("Missing JaaS env variables");
//   }

//   const now = Math.floor(Date.now() / 1000);

//   const payload = {
//     iss: "chat",
//     aud: "jitsi",
//     sub: APP_ID,
//     room: roomName,
//     iat: now,
//     exp: now + 60 * 60 * 2,

//     context: {
//       user: {
//         id: String(user.id),
//         name: user.full_name,
//         email: user.email,
//         moderator: isModerator
//       }
//     }
//   };

//   return jwt.sign(payload, PRIVATE_KEY, {
//     algorithm: "RS256",
//     header: {
//       kid: KID,
//       alg: "RS256"
//     }
//   });
// };

// module.exports = generateJitsiToken;

// utils/jitsiToken.js
// utils/jitsiToken.js
const jwt = require("jsonwebtoken");
const fs  = require("fs");

const APP_ID = process.env.JAAS_APP_ID; // e.g. "vpaas-magic-cookie-abc123"
const KID    = process.env.JAAS_KID;    // e.g. "vpaas-magic-cookie-abc123/1a2b3c"

const resolvePrivateKey = () => {
  if (process.env.JAAS_PRIVATE_KEY_PATH) {
    return fs.readFileSync(process.env.JAAS_PRIVATE_KEY_PATH, "utf8");
  }
  // Inline env var — replace literal \n with real newlines
  return (process.env.JAAS_PRIVATE_KEY || "").replace(/\\n/g, "\n");
};

/**
 * @param {{ id: number|string, full_name: string, email: string }} user
 * @param {string}  roomName    - BARE room name only, NO app-id prefix, NO URL
 *                                e.g. "unielect-election-42-abc123"
 * @param {boolean} isModerator - true  → election manager or candidate speaking turn
 *                                false → voter or waiting candidate
 */
const generateJitsiToken = (user, roomName, isModerator = false) => {
  if (!APP_ID || !KID) {
    throw new Error("JAAS_APP_ID and JAAS_KID must be set in .env");
  }

  const PRIVATE_KEY = resolvePrivateKey();
  if (!PRIVATE_KEY || PRIVATE_KEY.length < 100) {
    throw new Error("JAAS_PRIVATE_KEY is missing or too short — check your .env");
  }

  const now = Math.floor(Date.now() / 1000);

  const payload = {
    iss:  "chat",    // ← must be exactly "chat" (not your APP_ID)
    aud:  "jitsi",   // ← must be exactly "jitsi"
    sub:  APP_ID,    // ← your JaaS App ID
    room: roomName,  // ← BARE room name only — no APP_ID prefix, no URL
    iat:  now,
    exp:  now + 60 * 60 * 4, // 4 hours

    context: {
      user: {
        id:        String(user.id),
        name:      user.full_name || user.email || "Participant",
        email:     user.email     || "",
        // ⚠️  MUST be the STRING "true"/"false" — not a JS boolean.
        // JaaS parses context fields as strings; boolean true is silently ignored.
        moderator: isModerator ? "true" : "false"
      },
      features: {
        // ⚠️  All feature values must also be strings, not booleans.
        recording:       isModerator ? "true" : "false",
        transcription:   isModerator ? "true" : "false",
        livestreaming:   "false",
        "outbound-call": "false"
      }
    }
  };

  return jwt.sign(payload, PRIVATE_KEY, {
    algorithm: "RS256",
    header: {
      alg: "RS256",
      kid: KID,  // ← tells JaaS which public key to verify against
      typ: "JWT"
    }
  });
};

module.exports = generateJitsiToken;