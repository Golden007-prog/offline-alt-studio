globalThis.EXAMPLES = [
  {
    "id": "bicycle-count",
    "title": "The riverside bike counter",
    "visual": {
      "kind": "bars",
      "title": "Riverside cycle counts",
      "description": "Three vertical bars share a zero baseline. Their labels show crossings per morning.",
      "items": [
        {
          "label": "Tuesday",
          "value": 24
        },
        {
          "label": "Wednesday",
          "value": 48
        },
        {
          "label": "Thursday",
          "value": 36
        }
      ]
    },
    "contexts": [
      {
        "id": "brief",
        "name": "Morning traffic brief",
        "purpose": "informative",
        "placement": "The chart is evidence for the short news item. Readers need to know when the busiest morning occurred and how it compares with Tuesday.",
        "nearby": "“We counted bikes on three mornings this week.”",
        "reference": "Wednesday had the most crossings, 48, double Tuesday’s 24. Thursday had 36.",
        "reason": "The Wednesday peak and Tuesday comparison answer the question raised by the story. The values also let readers recover this small dataset."
      },
      {
        "id": "transcript",
        "name": "Chart beside a transcript",
        "purpose": "decorative",
        "placement": "The same chart immediately follows this complete text summary. It adds no extra information and has no interaction.",
        "nearby": "“Riverside recorded 24 crossings Tuesday, 48 Wednesday and 36 Thursday. Wednesday was the busiest morning.”",
        "reference": "",
        "reason": "The surrounding paragraph already gives the values and conclusion. An empty alt attribute lets many screen readers skip the repeated visual."
      },
      {
        "id": "archive",
        "name": "Image-only archive link",
        "purpose": "functional",
        "placement": "The chart is the only content of a link to the full morning-count archive. The link has no other accessible name.",
        "nearby": "“Browse the project archives.”",
        "reference": "Open the Riverside morning cycle-count archive",
        "reason": "The visitor needs the link destination. Listing the three counts would leave that destination unclear."
      }
    ]
  },
  {
    "id": "gallery-route",
    "title": "The gallery route card",
    "visual": {
      "kind": "route",
      "title": "To the print studio",
      "description": "The three stops below are connected in left-to-right order.",
      "items": [
        {
          "label": "1",
          "value": "West door"
        },
        {
          "label": "2",
          "value": "Atrium lift"
        },
        {
          "label": "3",
          "value": "Print studio"
        }
      ]
    },
    "contexts": [
      {
        "id": "visitor",
        "name": "First-time visitor guide",
        "purpose": "informative",
        "placement": "The route card is the guide’s only explanation of the stop sequence. Convey the starting point, the intermediate stop and the destination.",
        "nearby": "“Use this route for the print workshop.”",
        "reference": "From the west door, go via the atrium lift to the print studio.",
        "reason": "The reader can follow the order of the stops. Directions or floor numbers would add details the map does not show."
      },
      {
        "id": "written",
        "name": "Written itinerary",
        "purpose": "decorative",
        "placement": "The route card decorates the written directions. It has no link or additional markings.",
        "nearby": "“Start at the west door. Go to the atrium lift, then continue to the print studio.”",
        "reference": "",
        "reason": "The written itinerary supplies every stop in order. Repeating the list would add no new direction."
      },
      {
        "id": "maplink",
        "name": "Image-only map link",
        "purpose": "functional",
        "placement": "The route card is the only content and accessible name of a link that opens the museum’s full visitor map.",
        "nearby": "“Plan your visit.”",
        "reference": "Open the museum visitor map",
        "reason": "Describe where this link takes a visitor. A description of this particular route would make the link sound narrower than its destination."
      }
    ]
  },
  {
    "id": "screening-pass",
    "title": "The screening ticket",
    "visual": {
      "kind": "ticket",
      "title": "Harbour Film Club",
      "description": "A paper admission ticket with three printed fields.",
      "items": [
        {
          "label": "Screening",
          "value": "Night Ferry"
        },
        {
          "label": "Date and time",
          "value": "12 June · 19:30"
        },
        {
          "label": "Seat",
          "value": "B12"
        }
      ]
    },
    "contexts": [
      {
        "id": "message",
        "name": "A guest’s booking message",
        "purpose": "informative",
        "placement": "The image holds the guest’s only copy of the screening and booking details. Write an equivalent that the guest can use at the venue.",
        "nearby": "“Here is your confirmed booking.”",
        "reference": "Harbour Film Club: Night Ferry, 12 June at 19:30, seat B12.",
        "reason": "The film, date, time, venue and seat are the information the guest needs. A description of the paper texture does not convey the booking."
      },
      {
        "id": "receipt",
        "name": "Illustrated receipt",
        "purpose": "decorative",
        "placement": "The same ticket follows an accessible HTML booking summary containing every printed field. The illustration is static.",
        "nearby": "“Harbour Film Club — Night Ferry. 12 June, 19:30. Your seat is B12.”",
        "reference": "",
        "reason": "Repeating the ticket after its text equivalent would make the guest listen to the booking twice."
      },
      {
        "id": "download",
        "name": "Image-only ticket download",
        "purpose": "functional",
        "placement": "The ticket thumbnail is the only content of a link that downloads the booking as a PDF. The link has no separate accessible name.",
        "nearby": "“Your booking is ready.”",
        "reference": "Download the Night Ferry ticket (PDF)",
        "reason": "The action and file type describe what activating the link does. Seat B12 belongs in the booking details."
      }
    ]
  }
];
