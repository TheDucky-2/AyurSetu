import type { Category, Centre, Destination } from "@/types";

export const categories: Category[] = [
  { name: "Ayurveda Clinics", description: "Consultations & care", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=85" },
  { name: "Panchakarma", description: "Traditional therapies", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&q=85" },
  { name: "Ayurveda Therapies", description: "Restore & rejuvenate", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&q=85" },
  { name: "Wellness Retreats", description: "Time to reconnect", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=85" }
];

export const destinations: Destination[] = [
  { name: "Rishikesh", region: "Uttarakhand", image: "https://images.unsplash.com/photo-1607406374368-809f8ec7f118?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { name: "Kerala", region: "God's Own Country", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=700&q=85" },
  { name: "Dehradun", region: "Uttarakhand", image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=700&q=85" },
  { name: "Jaipur", region: "Rajasthan", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=700&q=85" },
  { name: "Bengaluru", region: "Karnataka", image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=700&q=85" }
];

// Illustrative records only. These are not real listings, partners, ratings or endorsements.
export const centres: Centre[] = [
  {
    id: "c-1",
    name: "Haritha Ayurveda Academy & Panchakarma Center",
    city: "Rishikesh",
    state: "Uttarakhand",
    services: ["Panchkarma", "Detoxification", "Mud Therapy", "Rejuvenation","Marma Therapy","Wellness programmes", "Ayurveda Courses", "Thai Yoga"],
    priceFrom: 3500,
    images: ["https://www.harithaayurveda.com/img/image%20gallery/Courses/1.avif", "https://www.harithaayurveda.com/img/image%20gallery/Courses/10.avif", "https://www.harithaayurveda.com/img/image%20gallery/Courses/8.avif", "https://www.harithaayurveda.com/img/image%20gallery/Courses/6.avif", "https://www.harithaayurveda.com/img/image%20gallery/Food/9.avif", "https://www.harithaayurveda.com/img/image%20gallery/Food/3.avif", "https://www.harithaayurveda.com/img/image%20gallery/Students%20life/7.avif", "https://www.harithaayurveda.com/img/image%20gallery/Yoga%20%26%20Meditation/11.avif", "https://www.harithaayurveda.com/img/image%20gallery/Yoga%20%26%20Meditation/8.avif", "https://www.harithaayurveda.com/img/image%20gallery/Students%20life/8.avif"],
    sample: true,
    verified: false
  },
  {
    id: "c-2",
    name: "Sattva Wellness Retreat",
    city: "Rishikesh",
    state: "Uttarakhand",
    services: ["Panchakarma", "Yoga", "Residential retreats"],
    priceFrom: 3500,
    images: ["https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000&q=85"],
    sample: true,
    verified: false
  },
  {
    id: "c-3",
    name: "Malabar Ayurveda Studio",
    city: "Kochi",
    state: "Kerala",
    services: ["Ayurveda therapies", "Shirodhara", "Consultations"],
    images: ["https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000&q=85"],
    sample: true,
    verified: false
  }
];
