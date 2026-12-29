import { item } from "./author.ts";
export const placement = [
  item(
    "reading",
    "survey",
    "practice",
    "Of 80 trainees, 20 answered a poll. Twelve respondents preferred video lessons. Which headline is supported?",
    "Identify the people whose preference is known.",
    "Twelve out of 20 is 60%. There is no preference data for the other 60 trainees.",
    [
      [
        "60% of trainees prefer video",
        "The denominator for the poll is 20, not 80.",
      ],
      ["Most respondents prefer video", null],
      [
        "Only 12 trainees prefer video",
        "Some nonrespondents may also prefer it.",
      ],
      [
        "Video improves exam marks",
        "The poll measures preference, not achievement.",
      ],
    ],
  ),
  item(
    "reading",
    "exception",
    "practice",
    "A notice says, ‘The lab closes at six on weekdays, except Friday when it closes at four.’ Which revision preserves the notice exactly?",
    "Check the general rule and its exception.",
    "Monday through Thursday retain the six o’clock closing. Friday alone moves to four. Weekends are unspecified.",
    [
      ["The lab always closes at six.", "Friday breaks that rule."],
      [
        "The lab closes at four every weekday.",
        "The exception applies to one day.",
      ],
      [
        "The lab closes at six every day except Friday, when it closes at four.",
        "This adds a weekend schedule.",
      ],
      ["Closing time is six Monday to Thursday and four on Friday.", null],
    ],
  ),
  item(
    "reading",
    "delay",
    "practice",
    "‘After the team added a cache, the median wait fell. The same week, traffic halved.’ What most limits the claim that caching caused the entire drop?",
    "Look for another change affecting the same outcome.",
    "Lighter traffic could reduce queueing even without a cache. Compare similar traffic levels to isolate the effect.",
    [
      ["The traffic change offers another explanation.", null],
      ["A median can never decrease.", "The middle observation can fall."],
      ["A cache must slow every request.", "A hit can avoid work."],
      [
        "The team measured no wait times.",
        "The median comes from measured waits.",
      ],
    ],
  ),
  item(
    "reading",
    "contrast",
    "practice",
    "‘The prototype met the speed target. However, reviewers postponed release because the labels were unreadable.’ What does ‘However’ signal?",
    "Contrast a successful test with the decision that followed.",
    "The speed result favours release. Readability still blocks it, so the decision runs against that expectation.",
    [
      ["A second speed measurement", "The next sentence concerns readability."],
      [
        "A cause of faster performance",
        "The stated cause explains postponement.",
      ],
      ["An unexpected decision despite the speed result", null],
      [
        "Cancellation of the speed target",
        "A delay does not revoke the target.",
      ],
    ],
  ),
  item(
    "reading",
    "scope",
    "practice",
    "‘At least six of our ten branches now open on Sundays.’ Which statement must be true?",
    "Find the largest group that could remain closed.",
    "Ten minus the minimum six open leaves at most four closed. It is possible all ten open.",
    [
      ["Exactly six open.", "At least permits seven or more."],
      ["At most four are closed.", null],
      ["At least one is closed.", "All ten could open."],
      [
        "Four have just changed their hours.",
        "The statement gives no previous schedule.",
      ],
    ],
  ),
  item(
    "reading",
    "forecast",
    "followup",
    "‘The council expects the new route to shorten journeys by up to ten minutes.’ Which summary preserves both qualifications?",
    "Distinguish a prediction from an observation, and a ceiling from a guarantee.",
    "An expectation is a forecast. Up to ten sets an upper limit on the forecast saving.",
    [
      [
        "Every journey is ten minutes shorter.",
        "This turns an estimate into a universal observation.",
      ],
      [
        "The council measured an average saving of ten minutes.",
        "No observed average is supplied.",
      ],
      [
        "Savings of at least ten minutes are guaranteed.",
        "This reverses the bound and removes uncertainty.",
      ],
      ["The council predicts possible savings of ten minutes or less.", null],
    ],
  ),
  item(
    "reading",
    "comparison",
    "followup",
    "‘The east office resolved more tickets than the west office, but also received more.’ What additional figures would let you compare the fraction of incoming tickets resolved that month?",
    "Use the same group of tickets above and below the fraction bar.",
    "For each office, divide the number of that month’s incoming tickets resolved by month end by the number received that month.",
    [
      [
        "For each office, that month’s receipts and how many of those were resolved by month end",
        null,
      ],
      [
        "Only the number of employees",
        "Staff count measures capacity, not receipts.",
      ],
      [
        "The total number resolved across both offices",
        "A combined total hides office differences.",
      ],
      [
        "The number of tickets left over from last year",
        "Old tickets fall outside this intake.",
      ],
    ],
  ),
  item(
    "reading",
    "policy",
    "followup",
    "‘The grant covers travel for finalists. It may also cover lodging if funds remain.’ Which expense can a finalist count on under this wording?",
    "Separate a firm promise from a conditional possibility.",
    "Travel is covered outright. Available funds are a condition for possible lodging support, never a promise.",
    [
      ["Both expenses", "May does not commit the fund to lodging."],
      ["Lodging alone", "This reverses which expense is certain."],
      ["Travel alone", null],
      ["Neither expense", "The first sentence promises travel support."],
    ],
  ),
  item(
    "logic",
    "badge",
    "practice",
    "Every entrant needs a badge. Isha has a badge. What follows about Isha entering?",
    "Try a badge holder who stays home.",
    "Having a badge is necessary but does not force attendance. Both entering and staying away fit.",
    [
      ["She must enter", "This reverses the implication."],
      ["She cannot enter", "Having a badge is compatible with entry."],
      ["Her entry is undetermined", null],
      [
        "Nobody without a badge can stay home",
        "The rule places no condition on staying home.",
      ],
    ],
  ),
  item(
    "logic",
    "review",
    "practice",
    "Every published memo was reviewed. No reviewed memo is anonymous. What must be true?",
    "Follow a published memo through both rules.",
    "Published implies reviewed, and reviewed excludes anonymous. Publication therefore excludes anonymity.",
    [
      ["No published memo is anonymous", null],
      [
        "Every reviewed memo is published",
        "A review may be followed by rejection.",
      ],
      [
        "Every named memo is published",
        "A name alone does not establish publication.",
      ],
      [
        "At least one anonymous memo exists",
        "Neither rule requires any anonymous memo.",
      ],
    ],
  ),
  item(
    "logic",
    "shift",
    "practice",
    "Exactly one of Jai and Kim works tonight. If Kim works, Lee works. Lee is off. Who must work?",
    "Eliminate the person who would require Lee.",
    "Lee being off rules out Kim. Exactly one of the pair must work, so Jai works.",
    [
      ["Kim alone", "Kim would require Lee."],
      ["Both Jai and Kim", "Exactly one excludes both."],
      ["Neither", "Exactly one excludes neither."],
      ["Jai alone among the three", null],
    ],
  ),
  item(
    "logic",
    "order",
    "practice",
    "Tasks A, B and C run once each, one at a time. A must precede C. If B is first, C must be second. Which order works?",
    "Test the unconditional constraint before the conditional one.",
    "A C B places A before C. B is last, so the special condition is inactive.",
    [
      ["B A C", "B first requires C second."],
      ["A C B", null],
      ["B C A", "C comes before A."],
      ["C A B", "The unconditional precedence fails."],
    ],
  ),
  item(
    "logic",
    "audit",
    "practice",
    "A rule says every urgent ticket is marked red. Which single ticket would disprove it?",
    "Look for the trigger without the required outcome.",
    "The rule fails exactly when a ticket is urgent and lacks the red mark.",
    [
      ["Red and routine", "Red is allowed for nonurgent work."],
      ["Urgent and red", "This is a confirming example."],
      ["Urgent without red", null],
      ["Routine without red", "The rule is silent on routine tickets."],
    ],
  ),
  item(
    "logic",
    "backup",
    "followup",
    "If either backup succeeds, a receipt is sent. No receipt was sent. What follows?",
    "Consider whether even one success fits the observation.",
    "Any success would force a receipt. Without one, both successes are ruled out.",
    [
      ["Neither succeeded", null],
      ["Only the first succeeded", "The first alone triggers a receipt."],
      ["Exactly one succeeded", "Even a single success would be enough."],
      ["Both succeeded", "Two successes also satisfy the trigger."],
    ],
  ),
  item(
    "logic",
    "mentor",
    "followup",
    "Some mentors are designers. Every designer has a portfolio. Which conclusion is forced?",
    "Track one person who belongs to both groups.",
    "At least one mentor is a designer, so that person has a portfolio. Other mentors need not be designers.",
    [
      [
        "All mentors have portfolios",
        "The overlap may include just one mentor.",
      ],
      ["All designers are mentors", "An overlap does not establish inclusion."],
      [
        "Everyone with a portfolio is a designer",
        "Other people could also keep portfolios.",
      ],
      ["Some mentors have portfolios", null],
    ],
  ),
  item(
    "logic",
    "keys",
    "followup",
    "A door opens exactly when both keys are turned. The first key was turned but the door stayed shut. What follows?",
    "Test what would happen if the second key also turned.",
    "Both keys would open the door. As the first turned and the door stayed shut, the second did not turn.",
    [
      [
        "The second key turned",
        "Both keys would satisfy the opening condition.",
      ],
      ["The second key did not turn", null],
      ["The first key was not turned", "That contradicts an observation."],
      [
        "Either state of the second key fits",
        "Turning it would contradict the closed door.",
      ],
    ],
  ),
] as const;
