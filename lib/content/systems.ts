import { item } from "./author.ts";
export const systems = [
  item(
    "atomicity",
    "booking",
    "practice",
    "A booking inserts a seat reservation and then a payment row. Both are in one transaction. The program issues a full ROLLBACK after the second insert fails. What remains from this transaction?",
    "Identify the transaction boundary before counting successful statements.",
    "The reservation was never committed. A full rollback undoes it, and the payment insert never succeeded.",
    [
      ["Neither row", null],
      [
        "Only the reservation",
        "An insert that succeeded can still be rolled back.",
      ],
      ["Only the payment", "The payment insert failed."],
      ["Both rows", "Rollback does not save the successful statements."],
    ],
  ),
  item(
    "atomicity",
    "credits",
    "practice",
    "A transfer subtracts ten credits from Mira and adds ten to Dev. The two updates currently commit separately. What change makes the pair atomic?",
    "Imagine a failure between the two updates.",
    "Put both updates inside one transaction. Commit only after both succeed and roll back on failure.",
    [
      [
        "Use the same connection",
        "One connection can still commit each statement separately.",
      ],
      [
        "Add an index",
        "An index changes access cost, not transaction boundaries.",
      ],
      [
        "Run the updates in reverse",
        "That changes which partial result a failure leaves.",
      ],
      ["Use one transaction for both", null],
    ],
  ),
  item(
    "atomicity",
    "savepoint",
    "followup",
    "Two inventory counts start at 10 and 20. What are the committed counts after this sequence?",
    "Separate changes before the savepoint from changes after it.",
    "Rolling back to the savepoint undoes only the second change. The first count becomes 13 and the other stays at 20.",
    [
      ["13 and 16", "The subtraction was undone."],
      ["10 and 20", "Only a full rollback would undo the first change too."],
      ["13 and 20", null],
      [
        "10 and 16",
        "The savepoint preserves earlier work and removes later work.",
      ],
    ],
    "BEGIN;\nUPDATE stock SET n=n+3 WHERE id=1;\nSAVEPOINT before_sale;\nUPDATE stock SET n=n-4 WHERE id=2;\nROLLBACK TO before_sale;\nCOMMIT;",
  ),
  item(
    "atomicity",
    "outbox",
    "followup",
    "An app must save a new order and a durable request to notify a courier. Either both records should commit or neither should. Which design meets this goal?",
    "Look for a pair of writes covered by the same database commit.",
    "An outbox row records the request alongside the order in one transaction. A worker can later deliver it with retries. Delivery itself remains separate.",
    [
      [
        "Send a message before inserting",
        "Sending can succeed even if the order later fails.",
      ],
      ["Insert order and outbox rows together in one transaction", null],
      [
        "Keep a task in process memory",
        "A process crash can lose that request.",
      ],
      [
        "Commit the order, then insert a task",
        "A crash between commits leaves the order alone.",
      ],
    ],
  ),
  item(
    "tcp",
    "split",
    "practice",
    "A sender writes the four ASCII bytes MINT once to a TCP stream. A normal blocking read asks for up to four bytes. Which first result is allowed?",
    "A requested byte count is an upper bound.",
    "A successful read can return just MI. The reader needs to collect the remaining bytes if it expects four.",
    [
      ["Only MINT", "One write need not correspond to a full read."],
      ["NT before MI", "TCP preserves byte order."],
      ["MI, with NT still to come", null],
      [
        "MINT plus a terminator added by TCP",
        "TCP does not append an application delimiter.",
      ],
    ],
  ),
  item(
    "tcp",
    "combine",
    "practice",
    "Two writes send AB and then CD over one TCP connection. All four bytes are waiting. A reader gets ABCD in one read. What happened?",
    "Decide whether the stream exposes write boundaries.",
    "One read may consume bytes from several writes. The application must define its own message boundaries.",
    [
      ["A normal stream read spanned both writes", null],
      ["The sender must have retried", "No bytes are duplicated in ABCD."],
      ["The reader used UDP", "This result is valid with TCP."],
      ["TCP lost a separator", "TCP never inserts a separator between writes."],
    ],
  ),
  item(
    "tcp",
    "frames",
    "followup",
    "Each frame starts with one decimal digit giving its ASCII payload length. The buffer contains 3CAT2O. After consuming every complete frame, what stays buffered?",
    "Mark the first header and count only its payload.",
    "3CAT is complete. The next header promises two payload bytes and only O has arrived. Keep 2O until another byte arrives.",
    [
      [
        "O",
        "Discarding the header loses the declared size unless parser state stores it separately. Here only complete frames are consumed.",
      ],
      ["2O", null],
      ["Nothing", "The second payload is incomplete."],
      ["T2O", "T belongs to the three-byte payload CAT."],
    ],
  ),
  item(
    "tcp",
    "eof",
    "followup",
    "A request declares a six-byte body. Four body bytes arrive, then a blocking receive for more bytes returns zero on an orderly TCP close. What should a length-based parser do?",
    "Distinguish the end of a stream from a brief lack of available data.",
    "The peer finished sending before all six bytes arrived. Reject or report the truncated request.",
    [
      [
        "Accept the four bytes",
        "The declared length still requires two bytes.",
      ],
      [
        "Wait for the last two bytes on this stream",
        "An orderly end means no more bytes will arrive in this direction.",
      ],
      [
        "Pad the body with zeros",
        "Padding invents data the peer did not send.",
      ],
      ["Report an incomplete request", null],
    ],
  ),
] as const;
