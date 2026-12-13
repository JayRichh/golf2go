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

test("the origin lines appear only when known, and are escaped", () => {
  const base = {
    contactPerson: "A B",
    mobilePhone: "0210000000",
    email: "a@b.test",
    eventDate: "2027-01-02",
    eventLocation: "Hall",
    numberOfHoles: "9",
  };
  assert.ok(!bookingEmailHtml(base).includes("Where this enquiry came from"));
  const html = bookingEmailHtml({ ...base, foundVia: "<b>google.com</b>", firstPage: "/courses", approxLocation: "Napier, HKB, NZ" });
  assert.ok(html.includes("Where this enquiry came from"));
  assert.ok(html.includes("&#60;b&#62;google.com&#60;/b&#62;") && !html.includes("<b>google.com"));
  assert.ok(html.includes("Napier, HKB, NZ") && html.includes("/courses"));
});
