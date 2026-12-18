
export const wedding = {
  couple: {
    firstNameOne: "Anjo",
    firstNameTwo: "Leanda",
    displayNames: "Anjo & Leanda",
    monogram: "A L",
  },

  date: {
    iso: "2027-01-17T16:00:00+05:30",
    display: "January 17, 2027",
    weekday: "SUNDAY",
    time: "4:00 PM",
  },

  venue: {
    ceremony: {
      name: "The Garden Estate",
      city: "BROOKLYN, NEW YORK",
      address: "123 Garden Lane, Brooklyn, NY",
      time: "4:00 PM",
      mapUrl: "https://maps.google.com/",
    },

    reception: {
      name: "Reception Venue Name",
      city: "CITY, LOCATION",
      address: "Reception venue address",
      time: "Reception time",
      mapUrl: "https://maps.google.com/",
    },
  },

  cover: {
    eyebrow: "TOGETHER WITH THEIR FAMILIES",
    invitationLine: "JOYFULLY INVITE YOU TO CELEBRATE",
    buttonLabel: "OPEN INVITATION",
    image: "/images/save-the-date-cover.jpeg",
  },

  images: {
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85",
    story: "/images/story.webp",
    couple: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "/images/gallery/gallery-4.webp",
      "/images/gallery/gallery-6.webp",
      "/images/gallery/gallery-7.webp",
      "/images/gallery/gallery-2.webp",
      "/images/gallery/gallery-3.webp",
      "/images/gallery/gallery-5.webp",
    ],
  },

  story: {
    eyebrow: "A LITTLE ABOUT US",
    title: "The beginning of forever",
    paragraphs: [
      "Somewhere between ordinary days and unexpected moments, our paths found their way to each other. What began as a simple hello slowly became our favourite story.",
      "Now, surrounded by the people who have made our lives beautiful, we cannot wait to begin this next chapter with you by our side.",
    ],
  },

  rsvp: {
    deadline: "PLEASE RESPOND BY JUNE 25, 2027",
    email: "hello@example.com",
  },

  media: {
    heroVideo: "https://media.wyvernstack.com/wedding_video_30s_2k.mp4",
  },
} as const;
