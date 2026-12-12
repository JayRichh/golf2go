import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingEmailHtml } from "../src/lib/email.ts";

test("every form value is HTML-escaped in the booking email", () => {
  const bad = `<a href="https://x.test">'hi'</a>&`;
  const html = bookingEmailHtml({
    contactPerson: bad,
    mobilePhone: bad,
    email: bad,
    companyName: bad,
    eventDate: "2027-01-02",
    eventLocation: bad,
    numberOfParticipants: bad,
    numberOfHoles: bad,
    numberOfDays: bad,
    additionalRequirements: bad,
  });
  assert.ok(!html.includes("<a "), "raw tag reached the email");
  assert.equal(
    html.split("&#60;a href=&#34;https://x.test&#34;&#62;&#39;hi&#39;&#60;/a&#62;&#38;").length - 1,
    9
  );
});
