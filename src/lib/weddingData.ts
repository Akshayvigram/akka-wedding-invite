export const wedding = {
  groom: {
    name: "Nirmal Vijay",
    fullName: "Nirmal Vijay R",
    father: "Ravichandran C",
    mother: "Prema R",
    hometown: "Samayapuram",
  },
  bride: {
    name: "Sivadharshini",
    fullName: "Sivadharshini A K",
    father: "Krishnamurthy T C",
    mother: "Punitha A K",
    hometown: "Bhavani",
  },
  coupleShort: "Nirmal & Sivadharshini",
  inviteMessage: "Cordially Invites",
  announceMessage: "Together with their families, request the honour of your presence at their wedding",

  venue: {
    name: "Dhanalakshmi Murthy Mahal",
    address: "No: 25, Nall Road, Samayapuram, Tiruchirappalli, Tamil Nadu 621112",
    mapQuery: "Dhanalakshmi Murthy Mahal, No 25 Nall Road, Samayapuram, Tiruchirappalli, Tamil Nadu 621112",
  },

  events: [
    {
      id: "reception",
      title: "Reception",
      date: "2026-12-13",
      time: "19:00",
      displayDate: "Sunday, December 13, 2026",
      displayTime: "7:00 PM",
      note: "Join us for an evening of celebration, dinner and music.",
    },
    {
      id: "muhurtham",
      title: "Muhurtham",
      subtitle: "Wedding Ceremony",
      date: "2026-12-14",
      time: "05:30",
      displayDate: "Monday, December 14, 2026",
      displayTime: "5:30 AM",
      note: "The sacred wedding ceremony at the auspicious hour.",
    },
  ],

  // the Muhurtham date — used for countdown / calendar highlight / hero date
  heroDate: "December 14, 2026",

  giftMessage: "Your presence is the best gift we could ever ask for.",
};

export type EventItem = (typeof wedding.events)[number];
