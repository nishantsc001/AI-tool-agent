import { NextRequest, NextResponse } from 'next/server';
import { TicketAvailabilityItem } from '@/types/taskAgents';
import { INITIAL_TICKET_AVAILABILITY } from '@/data/taskAgentsInitialData';

// In-memory store for interactive ticket state
let ticketInventory: TicketAvailabilityItem[] = [...INITIAL_TICKET_AVAILABILITY];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const category = searchParams.get('category');
  const query = searchParams.get('q')?.toLowerCase();

  let results = [...ticketInventory];

  if (id) {
    const item = results.find((t) => t.id === id);
    if (!item) {
      return NextResponse.json({ error: 'Ticket item not found', id }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      ticket: item,
      timestamp: new Date().toISOString()
    });
  }

  if (category && category !== 'all') {
    results = results.filter((t) => t.category.toLowerCase() === category.toLowerCase());
  }

  if (query) {
    results = results.filter(
      (t) =>
        t.eventName.toLowerCase().includes(query) ||
        t.venue.toLowerCase().includes(query) ||
        t.city.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    tickets: results,
    timestamp: new Date().toISOString(),
    apiStatus: 'ONLINE_ACTIVE',
    refreshIntervalSeconds: 30
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventId, action, seats, price } = body;

    const itemIndex = ticketInventory.findIndex((t) => t.id === eventId);
    if (itemIndex === -1 && eventId) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    const now = 'Just now';

    // If no eventId is passed, toggle or trigger a simulated surprise ticket drop on the first sold out event!
    if (!eventId || action === 'simulate-random-drop') {
      const soldOutIndex = ticketInventory.findIndex((t) => t.status === 'SOLD_OUT' || t.status === 'WAITLIST');
      const targetIndex = soldOutIndex !== -1 ? soldOutIndex : 0;
      const target = ticketInventory[targetIndex];

      const newSeats = 6;
      target.availableSeats = newSeats;
      target.status = 'FEW_LEFT';
      target.lastChecked = now;
      target.notes = `⚡ LIVE FLASH DROP: ${newSeats} tickets just released onto the portal!`;

      return NextResponse.json({
        success: true,
        message: `Flash ticket drop triggered for ${target.eventName}!`,
        event: target,
        allTickets: ticketInventory
      });
    }

    const currentItem = ticketInventory[itemIndex];

    if (action === 'drop') {
      currentItem.availableSeats = seats ?? 8;
      currentItem.status = 'FEW_LEFT';
      currentItem.lastChecked = now;
      currentItem.notes = `New batch released! ${currentItem.availableSeats} seats ready for booking.`;
    } else if (action === 'sold_out') {
      currentItem.availableSeats = 0;
      currentItem.status = 'SOLD_OUT';
      currentItem.lastChecked = now;
      currentItem.notes = 'Sold out in current release wave.';
    } else if (action === 'reset') {
      ticketInventory = [...INITIAL_TICKET_AVAILABILITY];
      return NextResponse.json({
        success: true,
        message: 'Ticket inventory reset to initial state.',
        allTickets: ticketInventory
      });
    } else if (seats !== undefined) {
      currentItem.availableSeats = Number(seats);
      currentItem.status = currentItem.availableSeats > 10 ? 'AVAILABLE' : currentItem.availableSeats > 0 ? 'FEW_LEFT' : 'SOLD_OUT';
      if (price !== undefined) currentItem.startingPrice = Number(price);
      currentItem.lastChecked = now;
    }

    return NextResponse.json({
      success: true,
      message: `Updated availability for ${currentItem.eventName}`,
      event: currentItem,
      allTickets: ticketInventory
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: 'Failed to update ticket state', details: message }, { status: 400 });
  }
}
