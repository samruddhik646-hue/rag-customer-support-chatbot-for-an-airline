
import { Document } from './types';

export const KNOWLEDGE_BASE: Document[] = [
  {
    id: 'baggage-allowance',
    title: 'Baggage Allowance',
    content: `
      Economy Class: 1 checked bag up to 50 lbs (23 kg) and 1 carry-on bag.
      Business Class: 2 checked bags up to 70 lbs (32 kg) each and 1 carry-on bag.
      First Class: 3 checked bags up to 70 lbs (32 kg) each and 2 carry-on items.
      Excess baggage fees are $100 for a second bag in Economy, and $200 for overweight bags (51-70 lbs).
    `,
    keywords: ['baggage', 'luggage', 'bag', 'checked', 'carry-on', 'weight', 'allowance', 'fee'],
  },
  {
    id: 'check-in-policy',
    title: 'Check-in Policy',
    content: `
      Online check-in is available 24 hours before departure and closes 60 minutes before takeoff.
      Airport check-in counters open 3 hours before international flights and 2 hours before domestic flights.
      You need a government-issued photo ID for domestic flights and a passport for international travel.
    `,
    keywords: ['check-in', 'online', 'airport', 'when', 'time', 'document', 'id', 'passport'],
  },
  {
    id: 'flight-changes',
    title: 'Flight Changes & Cancellations',
    content: `
      Changes can be made up to 2 hours before departure.
      No change fees for Business and First Class tickets. A $75 fee applies to Economy tickets if changed more than 24 hours after booking.
      Cancellations made within 24 hours of booking are fully refundable.
      After 24 hours, Economy tickets are non-refundable but can be converted to a travel credit valid for 1 year.
    `,
    keywords: ['change', 'cancel', 'flight', 'cancellation', 'refund', 'fee', 'credit', 'policy'],
  },
  {
    id: 'pet-policy',
    title: 'Pet Travel Policy',
    content: `
      Small dogs and cats can travel in the cabin for a fee of $125 each way, provided they fit in a carrier under the seat in front of you.
      The carrier counts as your carry-on item.
      Larger animals must be transported in the cargo hold.
      Service animals are welcome on all flights at no additional charge.
    `,
    keywords: ['pet', 'animal', 'dog', 'cat', 'travel', 'cabin', 'cargo', 'fee', 'service animal'],
  },
];
