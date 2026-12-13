import * as fs from "node:fs";

// Bounty: "One Line to Your Boss You'd Never Send"
// Judging order: (1) said to a boss with no consequences, (2) funny on
// first read, (3) a specific boss moment, not a generic joke,
// (4) relatable -- typed once, then deleted, (5) honest, not safe.
//
// Three candidate variants, each a different moment and structure:
//
// Variant A -- PTO invasion:
// "You approved my 5 days of PTO, then scheduled 3 'quick' calls in
// it -- I attended from a beach chair and billed you in sunscreen
// and resentment."
// Score: specific and relatable, paired numbers (5 days vs 3 calls),
// decent closing verdict. But PTO-call jokes are a crowded lane, and
// the beach-chair image softens the anger into something almost cute.
//
// Variant B -- review vs pizza:
// "My review said 'exceeds expectations' and my raise was $0, but
// thanks for the 2 slices of cold pizza -- I framed the napkin as
// my bonus."
// Score: sharp receipts ($0 vs 2 slices) and a strong verdict, very
// relatable. But pizza-instead-of-a-raise is one of the most repeated
// workplace memes there is, so originality is the weakest of the three.
//
// Variant C -- return-to-office vs Slack surveillance:
// "You made me commute in 4 days a week for 'collaboration,' and our
// only collaboration in 6 months was you asking why my Slack dot was
// yellow for 9 minutes. Great culture."
// Score: freshest moment of the three. Triple receipt that keeps
// escalating -- 4 days a week, 6 months, exactly one collaboration,
// and that one was surveillance of a 9-minute yellow dot. The quoted
// corporate word 'collaboration' gets demolished by the evidence, and
// the two-word verdict lands like the sentence you delete last.
// Everyone who has been RTO-mandated has typed some version of this.
//
// Winner: Variant C. It is the most specific, the least generic, and
// the funniest on first read because the punchline is an audit, not
// an insult.

const LINE =
  "You made me commute in 4 days a week for 'collaboration,' and our only collaboration in 6 months was you asking why my Slack dot was yellow for 9 minutes. Great culture.";

function main(): void {
  // Guard the entry rules: exactly one line, 1-200 characters.
  if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
    throw new Error(`entry line violates rules: ${LINE.length} chars`);
  }
  const outputPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
  fs.writeFileSync(outputPath, LINE + "\n", "utf8");
}

main();
