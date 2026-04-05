import { NextResponse } from "next/server";

export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const reviews = [
    {
      id: "r1",
      authorName: "Sarah Jenkins",
      rating: 5,
      text: "Absolutely stunning service. The team was highly professional and delivered ahead of schedule. Will definitely be returning!",
      time: "2 days ago",
      profilePhotoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      sentiment: "positive",
      reply: null
    },
    {
      id: "r2",
      authorName: "Michael Rodriguez",
      rating: 2,
      text: "The wait time was unacceptable. I had an appointment at 2 PM and wasn't seen until 2:45. The quality was okay but the delay ruined the experience.",
      time: "1 week ago",
      profilePhotoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      sentiment: "negative",
      reply: null
    },
    {
      id: "r3",
      authorName: "Emily Chen",
      rating: 4,
      text: "Great overall experience, but parking is a bit rough around the area. The product quality is top-notch though.",
      time: "2 weeks ago",
      profilePhotoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      sentiment: "neutral",
      reply: "Hi Emily, thank you for the feedback! We are currently working with local property management to expand parking options. We're glad you loved the product!"
    },
    {
      id: "r4",
      authorName: "David Thompson",
      rating: 1,
      text: "Never coming back. They completely ignored my custom requests and charged me full price anyway. Avoid.",
      time: "3 weeks ago",
      profilePhotoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      sentiment: "negative",
      reply: null
    },
    {
      id: "r5",
      authorName: "Jessica Alba",
      rating: 5,
      text: "Exceptional from start to finish. If you want a premium experience, look no further.",
      time: "1 month ago",
      profilePhotoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
      sentiment: "positive",
      reply: null
    }
  ];

  return NextResponse.json({ reviews });
}
