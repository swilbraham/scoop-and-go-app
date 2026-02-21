// Service areas from the website (D:\Websites\Scoop & Go\src\components\About.jsx)
export const SERVICE_AREAS = [
  'Liverpool',
  'Birkenhead',
  'Prenton',
  'Wallasey',
  'Bebington',
  'Heswall',
  'West Kirby',
  'Neston',
  'Ellesmere Port',
  'Chester',
  'Northwich',
  'Warrington',
  'Widnes',
  'Runcorn',
  'St Helens',
  'Bootle',
  'Crosby',
  'Southport',
  'Formby',
  'Maghull',
  'Knowsley',
  'Huyton',
  'Prescot',
  'Kirkby',
] as const;

export const FREQUENCIES = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'fortnightly', label: 'Fortnightly' },
  { value: 'one-off', label: 'One-off Deep Clean' },
] as const;

export const DOG_COUNTS = [
  { value: 1, label: '1 dog' },
  { value: 2, label: '2 dogs' },
  { value: 3, label: '3 dogs' },
  { value: 4, label: '4 or more dogs' },
] as const;

export const TIME_SLOTS = [
  { value: 'morning', label: 'Morning (8am - 12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm - 5pm)' },
  { value: 'flexible', label: 'Flexible / No preference' },
] as const;

export const DOG_SIZES = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
] as const;

export const BOOKING_STATUSES = {
  pending: { label: 'Pending', color: '#ffc107' },
  confirmed: { label: 'Confirmed', color: '#87b7c7' },
  scheduled: { label: 'Scheduled', color: '#7a9e7e' },
  en_route: { label: 'En Route', color: '#c9a96e' },
  arrived: { label: 'Arrived', color: '#a8c5ab' },
  in_progress: { label: 'In Progress', color: '#3d5e40' },
  complete: { label: 'Complete', color: '#28a745' },
  cancelled: { label: 'Cancelled', color: '#dc3545' },
} as const;

export const CONTACT = {
  phone: '0330 043 0508',
  phoneLink: 'tel:03300430508',
  email: 'hello@scoopandgo.uk',
  website: 'www.scoopandgo.uk',
  region: 'Merseyside & Cheshire',
} as const;
