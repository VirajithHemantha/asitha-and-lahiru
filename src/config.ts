// Single source of truth for the wedding details, shared by the invitation (App) and the admin page.

export const WEDDING = {
  couple: {
    bride: "Asitha",
    groom: "Lahiru",
    brideFull: "Asitha Jayasinghe",
    groomFull: "Lahiru Weerakoon",
  },
  family: {
    brideParents: "Mr. & Mrs. Jayasinghe",
    groomParents: "Mr. & Mrs. Weerakoon",
  },
  date: {
    displayNumeric: "12 . 05 . 2027",
    displayLong: "Wednesday, 12th May 2027",
    countdownTarget: "2027-05-12T08:44:00+05:30",
  },
  time: {
    ceremony: "8:44 AM",
  },
  venue: {
    name: "Green Valley Resort",
    address: "Green Valley Resort, Kurunegala",
    mapQuery: "Green Valley Resort, Kurunegala",
    googleMapsLink: "https://maps.app.goo.gl/m9wbgUSpKd9RJ9BRA",
  },
  rsvpContacts: ["0712199430", "0772685831"],
} as const;

// Google Apps Script Web App that saves RSVPs and wishes (source: google-apps-script/Code.gs).
export const GOOGLE_SCRIPT_URL: string =
  "https://script.google.com/macros/s/AKfycbyNNGYHKp8pd9aBHiN2SpoyWYsWmXQermgfBOp8D0oPhGklJv6_enPPd4cgcDFF7KEw/exec";
