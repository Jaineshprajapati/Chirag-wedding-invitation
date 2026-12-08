/**
 * ALL the text, dates, names, events and photos of the invitation live here.
 * Edit this one file to make the invitation yours – no component changes needed.
 */

// "Son of Mr. A & Mrs. B" helper -> structured so the layout can wrap neatly
const withNames = (lead, a, b) => ({
  text: `${lead} ${a} & ${b}`,
  line: { lead, names: [a, b] },
  joiner: "&",
});

const PLACE = "Shreenath Nagar, Junagadh";
const Vidhi_Map = "https://maps.app.goo.gl/c3R8sCieRgfgTURm8?g_st=aw";
const HAVELI = "Rang Mahal Haveli";
const Marriage_Map = "https://maps.app.goo.gl/NFT6oXY9nRjco1XGA?g_st=aw";

const event = (id, o) => ({
  id,
  illustration: "",
  name: "",
  date: "",
  time: "",
  venue: "",
  address: "",
  mapUrl: "",
  ...o,
});

export const inviteData = {
  intro: { enabled: true, unlockLabel: "Tap to open" },
  music: {
    src: "/music/background_music.mp3",
    label: "Background Music",
    credit: "Background Music by Chirag Bajaniya",
    volume: 0.5,
  },

  hero: {
    showDeity: true,
    blessing: "|| Shree Ganeshaya Namah ||",
    introLine: "Together with our families, we invite you to the wedding of",
    partnerOne: "Chirag",
    partnerJoiner: "&",
    partnerTwo: "Bhakti",
    weddingDateISO: "2027-02-12T07:00:00+05:30",
    scrollHint: "Scroll down",
    saveHeading: "Save the Date",
    scratchKicker: "SCRATCH TO UNLOCK",
    scratchTitle: "THE DATE",
    scratchHint: "Rub the gold with your finger",
  },

  families: {
    heading: "The Families",
    one: {
      name: "Chirag Bajaniya",
      parents: withNames(
        "Son of",
        "Mr. Jayantibhai Bajaniya",
        "Mrs. Manishaben Bajaniya",
      ),
    },
    two: {
      name: "Bhakti Tank",
      parents: withNames(
        "Daughter of",
        "Mr. Kishorbhai Tank",
        "Mrs. Bhavnaben Tank",
      ),
    },
  },

  events: {
    heading: "Wedding Festivities",
    question: "Whose side are you on?",
    sideHint: "Tap a window to see its events",
    directionsLabel: "Get Directions",
    calendarLabel: "Add to Calendar",
    split: false, // true = groom / bride picker, false = one combined schedule
    one: {
      label: "Chirag",
      team: "Groom",
      photo: "/assets/templates/rajasthan-palace/v1/side-groom.webp",
      items: [
        event("g1", {
          illustration: "grahshanti",
          name: "Grahshanti",
          date: "2027-02-11",
          time: "13:30",
          venue: `Shyam Vadi`,
          address: PLACE,
          mapUrl: Vidhi_Map,
        }),
        event("g2", {
          illustration: "Mameru",
          name: "Mameru",
          date: "2027-02-11",
          time: "14:00",
          venue: `Shyam Vadi`,
          address: PLACE,
          mapUrl: Vidhi_Map,
        }),
        event("g3", {
          illustration: "haldi-1",
          name: "Haldi Ceremony",
          date: "2027-02-11",
          time: "16:00",
          venue: `Shyam Vadi`,
          address: PLACE,
          mapUrl: Vidhi_Map,
        }),
        event("g4", {
          illustration: "sangeet-1",
          name: "Garba Night",
          date: "2027-02-11",
          time: "20:30",
          venue: `Shyam Vadi`,
          address: PLACE,
          mapUrl: Vidhi_Map,
        }),
        event("g5", {
          illustration: "wedding-1",
          name: "Baraat & Wedding",
          date: "2027-02-12",
          time: "07:00",
          venue: `Gurjar Kshatriya Kadiya Samaj`,
          address: "Piplana",
          mapUrl: Marriage_Map,
        }),
       
      ],
    },
    two: {
      label: "Bhakti",
      team: "Bride",
      photo: "/assets/templates/rajasthan-palace/v1/side-bride.webp",
      items: [
        event("b1", {
          illustration: "grahshanti",
          name: "Grahshanti",
          date: "2027-02-11",
          time: "07:00",
          venue: `Gurjar Kshatriya Kadiya Samaj`,
          address: "Piplana",
          mapUrl: Marriage_Map,
        }),
        event("b2", {
          illustration: "Mameru",
          name: "Mameru",
          date: "2027-02-11",
          time: "10:00",
          venue: `Gurjar Kshatriya Kadiya Samaj`,
          address: "Piplana",
          mapUrl: Marriage_Map,
        }),
        event("b3", {
          illustration: "haldi-1",
          name: "Haldi",
          date: "2027-02-11",
          time: "15:00",
          venue: `Gurjar Kshatriya Kadiya Samaj`,
          address: "Piplana",
          mapUrl: Marriage_Map,
        }),
        event("b4", {
          illustration: "sangeet-1",
          name: "Garba Night",
          date: "2027-02-11",
          time: "21:00",
          venue: `Gurjar Kshatriya Kadiya Samaj`,
          address: "Piplana",
          mapUrl: Marriage_Map,
        }),
        event("b5", {
          illustration: "wedding-1",
          name: "Wedding",
          date: "2027-02-12",
          time: "07:00",
          venue: `Gurjar Kshatriya Kadiya Samaj`,
          address: "Piplana",
          mapUrl: Marriage_Map,
        }),
        // event("g5", {
        //   illustration: "wedding-reception-1",
        //   name: "Reception",
        //   date: "2027-02-13",
        //   time: "20:00",
        //   venue: `Darbar Hall, ${HAVELI}`,
        //   address: PLACE,
        //   mapUrl: MAP,
        // }),
      ],
    },
  },

  gallery: {
    heading: "Our Moments",
    subtitle: "A few memories before forever",
    photos: [1, 2, 3, 4, 5].map((n) => ({
      id: `p${n}`,
      src: `/assets/demo-photos/gallery-${n}.webp`,
    })),
  },

  rsvp: {
    kicker: "RSVP",
    heading: "Will You Join Us?",
    note: "Please let us know by 25 January if you can come.",
    nameLabel: "Your name",
    phoneLabel: "Phone number",
    attendanceLabel: "Will you be attending?",
    acceptLabel: "Joyfully Accept",
    declineLabel: "Regretfully Decline",
    noteLabel: "A note for the couple",
    submitLabel: "Send Reply",
    thankYouAccept: "Thank you. We cannot wait to celebrate with you.",
    thankYouDecline: "Thank you for letting us know. You will be missed.",
    sentYesHeading: "See You There!",
    sentNoHeading: "You Will Be Missed",
    sentNote: "Your reply has reached the family.",
  },

  footer: {
    heading: "",
    message: "",
    signoff: "With love,",
    signed: "Chirag & Bhakti",
    hashtag: "#ChiragWedsBhakti",
    button: "Send a Wish Lantern",
    wishes: [
      "Happy Married Life! બાકી નોકઝોક તો ચાલતી જ રહેશે! 😂",
      "લગ્નની ખૂબ ખૂબ શુભેચ્છાઓ! હવે એકબીજાને સહન કરવાની આદત પાડજો! 🤣",
      "Made for Each Other! હવે રોજ એકબીજાને યાદ કરાવતા રહેજો! ❤️",
      "સાત ફેરા પૂરા થયા, હવે સાત જન્મ સુધી એકબીજાની વાત માનજો! 😜",
      "Happy Married Life! હવે Shopping અને Arguments બંને સાથે કરજો! 😂",
      "જીવનભર ખુશ રહેજો! અને હા, Sorry કોણ બોલશે એ તમે નક્કી કરજો! 🤭",
      "એકબીજાને પ્રેમ કરતા રહેજો, બાકી રિસામણા તો થતા જ રહેશે!",
      "Congratulations! હવે એકબીજાના Favourite પણ અને Headache પણ તમે જ! 😂",
      "તમારી જોડી સલામત રહે, બાકી નાના મોટા ઝઘડા તો પ્રેમની નિશાની છે!",
      "Happy Forever! હવે કોઈ પણ Plan એકબીજાને પૂછ્યા વગર નહીં! 🤣",
      "પ્રેમ વધતો રહે અને ગુસ્સો ઘટતો રહે, બસ આટલી જ શુભેચ્છા! ❤️",
      "લગ્નજીવનની શરૂઆત મુબારક! હવે એકબીજાના નખરા પણ ઉઠાવજો! 😜",
      "હસતા રહેજો, રમતા રહેજો અને એકબીજાને ચીડવતા રહેજો! ❤️",
      "Happy Married Life! હવે Best Friend જ Life Partner બની ગયા! 🫶",
      "બંનેની જોડી આવી જ જામતી રહે, બાકી ઘરમાં કોનું ચાલે એ રહસ્ય જ રહે! 🤭",
      "ખુશીઓ ભરપૂર રહે અને Sunday ની ઊંઘ ક્યારેય અધૂરી ના રહે! 😴",
    ],
  },
};

/** Which events to show for the picked side (or all, merged and sorted). */
export function getSchedule(events) {
  return { both: false, side: "one", items: events.one.items };
}
