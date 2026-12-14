// Conexión a Firebase y turnos de compra, compartidos por registro.html y reglas.html

// URL de la Realtime Database de Firebase. Vacía = modo de prueba local en el registro.
const DATABASE_URL = "https://locke-teselia-default-rtdb.firebaseio.com";
const FIREBASE_SDK = "https://www.gstatic.com/firebasejs/10.12.2/";

const PLAYERS = ["j1", "j2", "j3", "j4", "j5", "j6", "j7", "j8"];
const MEDAL_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8];

async function openDatabase() {
  const { initializeApp } = await import(`${FIREBASE_SDK}firebase-app.js`);
  const db = await import(`${FIREBASE_SDK}firebase-database.js`);
  const database = db.getDatabase(initializeApp({ databaseURL: DATABASE_URL }));
  return { db, database, root: db.ref(database, "copa") };
}

const nameOf = (data, player) => data.jugadores?.[player]?.nombre || `Jugador ${player.slice(1)}`;
const hasBought = (data, player, medal) => Boolean(data.compras?.[`${player}_m${medal}`]);

// En cada medalla, quien eligió primero pasa al final.
const turnOrder = medal => PLAYERS.map((_, i) => PLAYERS[(i + medal - 1) % PLAYERS.length]);

// Primer turno sin compra registrada, o null si ya están todas.
function currentTurn(data) {
  for (const medal of MEDAL_NUMBERS) {
    const player = turnOrder(medal).find(p => !hasBought(data, p, medal));
    if (player) return { medal, player };
  }
  return null;
}

function turnText(data) {
  const turn = currentTurn(data);
  return turn
    ? `Le toca a ${nameOf(data, turn.player)} en la ${turn.medal}.ª medalla.`
    : "Ya se registraron todas las compras.";
}
