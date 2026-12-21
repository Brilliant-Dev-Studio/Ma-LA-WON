export const courses = [
  {
    id: "candles",
    milestone: "Read a candle",
    goal: "Trace the open, close, high and low in a single candle.",
    title: "Reading Candlesticks",
    level: "Beginner",
    position: "0% 100%",
    lessons: [
      [
        "The body of a candle",
        "Each candle covers one period of time. Its body connects the opening price to the closing price. In the practice chart, green means the close was higher than the open. Red means it was lower.",
        "A candle opens at 100 and closes at 97. Sketch the body and mark which end represents the open.",
      ],
      [
        "What the wicks show",
        "The thin lines above and below the body reach the highest and lowest prices of that period. A candle alone cannot tell you which extreme came first.",
        "Add a high of 104 and a low of 95 to your sketch. Trace two possible paths between the same open and close.",
      ],
    ],
  },
  {
    id: "journal",
    milestone: "Keep a journal",
    goal: "Write down your reasoning before you see the outcome.",
    title: "The Trading Journal",
    level: "Beginner",
    position: "100% 100%",
    lessons: [
      [
        "Before the outcome",
        "Cover the right side of a chart. Write one sentence about what you can see and a second sentence about what you expect. Keep the two separate so you can revisit your reasoning later.",
        "Compare “the last two highs are higher” with “the next high will be higher.” Which one can you verify now?",
      ],
      [
        "Reviewing a decision",
        "Reveal the rest of the chart. Read your original note before describing the outcome. Circle any details that seem obvious now but were missing from your note.",
        "Write a single question you wish you had asked before uncovering the chart.",
      ],
    ],
  },
  {
    id: "patterns",
    milestone: "Spot the swings",
    goal: "Compare turning points across two time frames.",
    title: "Market Structure",
    level: "Intermediate",
    position: "0% 0%",
    lessons: [
      [
        "Finding turning points",
        "Choose a short stretch of a chart and mark the places where price changed direction. Compare peaks with earlier peaks and lows with earlier lows. Keep the time interval the same.",
        "Mark two peaks and the low between them. Which peak is higher?",
      ],
      [
        "Changing the time frame",
        "Several small swings can sit inside a single candle on a longer time frame. A description of a trend needs a time frame to give it context.",
        "Sketch a rising line with three small dips. Describe one dip, then describe the entire sketch.",
      ],
    ],
  },
  {
    id: "review",
    milestone: "Review the week",
    goal: "Revisit your notes and find where your view changed.",
    title: "A Weekly Review",
    level: "Intermediate",
    position: "50% 0%",
    lessons: [
      [
        "Building a weekly record",
        "Choose one chart and mark the start and end of the week. Record the highest and lowest points and where the final candle closed within that range.",
        "Describe the week in one sentence without predicting the next one.",
      ],
      [
        "Comparing your notes",
        "Read the observations you made during the week alongside your closing summary. Look for a moment when new information changed your view.",
        "Pick one observation to check again next week. Decide what evidence would change your mind.",
      ],
    ],
  },
];
