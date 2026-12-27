// Lesson, puzzle, and opening data.
// Add or edit entries here; app.js contains the page behavior.

const LESSONS = [
  {
    group: "Basics",
    title: "The board",
    text: "64 squares, with files a–h and ranks 1–8. A light square sits at each player’s right. The queen starts on her own colour. What colour is h1?",
    position: "start",
    goal: ["Light", "Dark"],
  },
  {
    group: "Basics",
    title: "Reading moves",
    text: "Squares are named file then rank. K, Q, R, B, N name pieces; pawns have no letter. x means capture, + check, # mate, O-O castling. Play e4.",
    position: "start",
    goal: "e2e4",
  },
  {
    group: "Pieces",
    title: "Rook",
    text: "Straight lines, any distance. Capture the pawn.",
    position: "4k3/8/8/3p4/8/8/8/3RK3",
    goal: "d1d5",
  },
  {
    group: "Pieces",
    title: "Bishop",
    text: "Diagonals only, always the same colour. Capture the pawn.",
    position: "4k3/8/7p/8/8/8/8/2B1K3",
    goal: "c1h6",
  },
  {
    group: "Pieces",
    title: "Queen",
    text: "Rook and bishop combined. Capture the pawn.",
    position: "4k3/8/8/7p/8/8/8/3QK3",
    goal: "d1h5",
  },
  {
    group: "Pieces",
    title: "Knight",
    text: "An L shape, and it jumps over pieces. Capture the pawn.",
    position: "4k3/8/8/8/8/5p2/8/4K1N1",
    goal: "g1f3",
  },
  {
    group: "Pieces",
    title: "King",
    text: "One square any way, never into check. Capture the pawn giving check.",
    position: "4k3/8/8/8/8/8/3p4/4K3",
    goal: "e1d2",
  },
  {
    group: "Pieces",
    title: "Pawn",
    text: "Moves forward, captures diagonally. From its start it may go two. Move two squares.",
    position: "4k3/8/8/8/8/8/4P3/4K3",
    goal: "e2e4",
  },
  {
    group: "Rules",
    title: "Check",
    text: "An attacked king must escape: move, block or capture. Capture the attacker.",
    position: "R3r3/6k1/8/8/8/8/8/4K3",
    goal: "a8e8",
  },
  {
    group: "Rules",
    title: "Checkmate",
    text: "Check with no escape wins the game. Give checkmate.",
    position: "6k1/5ppp/8/8/8/8/8/4R1K1",
    goal: "#",
  },
  {
    group: "Rules",
    title: "Castling",
    text: "King moves two toward a rook, which jumps over. Neither has moved, the path is empty, and the king is not in, through or into check. Castle.",
    position: "4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1",
    goal: "e1g1",
  },
  {
    group: "Rules",
    title: "En passant",
    text: "A pawn that just advanced two squares beside yours can be taken as if it moved one, on that turn only. Black played d7–d5.",
    position: "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
    goal: "e5d6",
  },
  {
    group: "Rules",
    title: "Promotion",
    text: "A pawn on the last rank becomes a queen, rook, bishop or knight (here, a queen). Promote.",
    position: "8/P5k1/8/8/8/8/8/4K3",
    goal: "a7a8",
  },
  {
    group: "Rules",
    title: "Draws",
    text: "Draws: stalemate, repeating a position three times, 50 moves each without a capture or pawn move, too little material, or agreement. No legal move and not in check is…",
    goal: ["Stalemate", "Checkmate"],
  },
  {
    group: "Rules",
    title: "Fair play",
    text: "In serious games, if you deliberately touch a piece that can move, you must move it. No outside help, ever. You touch your knight. You must…",
    goal: ["Move the knight", "Move any piece"],
  },
  {
    group: "Tactics",
    title: "Fork",
    text: "One piece attacks two at once. Fork king and queen.",
    position: "q3k3/8/8/3N4/8/8/8/4K3",
    goal: "d5c7",
  },
  {
    group: "Tactics",
    title: "Pin",
    text: "A pinned piece can’t move without exposing something bigger. Pin the queen with your rook.",
    position: "4k3/4q3/8/8/8/8/5K2/R7",
    goal: "a1e1",
  },
  {
    group: "Tactics",
    title: "Skewer",
    text: "Attack a big piece so it moves and reveals another. Skewer the king.",
    position: "8/3k3q/8/8/8/8/8/R5K1",
    goal: "a1a7",
  },
  {
    group: "Strategy",
    title: "Opening plan",
    text: "Control the centre, develop knights and bishops, castle early, and connect your rooks. Don’t chase pawns with your queen.",
  },
  {
    group: "Strategy",
    title: "Middlegame plan",
    text: "Before every move, check all checks, captures and threats, yours and your opponent’s. Values: pawn 1, knight 3, bishop 3, rook 5, queen 9. Put rooks on open files and improve your worst piece.",
  },
  {
    group: "Endgames",
    title: "Queen mate",
    text: "Your king helps the queen. Give checkmate.",
    position: "6k1/8/6K1/8/8/8/Q7/8",
    goal: "#",
  },
  {
    group: "Endgames",
    title: "Rook mate",
    text: "Kings face each other, then the rook checks. Give checkmate.",
    position: "6k1/8/6K1/8/8/8/8/R7",
    goal: "#",
  },
  {
    group: "Endgames",
    title: "Opposition",
    text: "Face the enemy king with one square between and make it give way. Take the opposition.",
    position: "8/4k3/8/8/4K3/8/4P3/8",
    goal: "e4e5",
  },
  {
    group: "Improve",
    title: "Your routine",
    text: "Solve puzzles daily, play slower games, review every loss for the first mistake, and learn endgames before long opening lines.",
  },
];

const PUZZLES = [
  {
    title: "Back-rank mate",
    position: "6k1/5ppp/8/8/8/8/8/4R1K1",
    goal: "#",
  },
  {
    title: "Attack on f7",
    position: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR",
    goal: "#",
  },
  {
    title: "Smothered mate",
    position: "6rk/6pp/7N/8/8/8/8/6K1",
    goal: "#",
  },
  {
    title: "Rook ladder",
    position: "7k/R7/1R6/8/8/8/8/6K1",
    goal: "#",
  },
  {
    title: "Win the queen with a fork",
    position: "q3k3/8/8/3N4/8/8/8/4K3",
    goal: "d5c7",
  },
  {
    title: "Win the queen with a skewer",
    position: "8/3k3q/8/8/8/8/8/R5K1",
    goal: "a1a7",
  },
];

const OPENINGS = [
  {
    name: "Italian",
    idea: "Aim the bishop at f7, then castle.",
    moves: "e4 e5 Nf3 Nc6 Bc4 Bc5",
  },
  {
    name: "Ruy Lopez",
    idea: "Pressure the knight that guards e5.",
    moves: "e4 e5 Nf3 Nc6 Bb5 a6",
  },
  {
    name: "Sicilian",
    idea: "Black fights for the centre from the side.",
    moves: "e4 c5 Nf3 d6 d4 cxd4 Nxd4",
  },
  {
    name: "French",
    idea: "Black builds a solid chain and hits back at the centre.",
    moves: "e4 e6 d4 d5",
  },
  {
    name: "Queen’s Gambit",
    idea: "White offers a wing pawn to win the centre.",
    moves: "d4 d5 c4 e6",
  },
  {
    name: "London",
    idea: "A simple, solid setup for White.",
    moves: "d4 d5 Nf3 Nf6 Bf4",
  },
];
