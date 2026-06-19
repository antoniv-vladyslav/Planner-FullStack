import { getEvents } from "@/lib/queries/events";
import EventsView from "@/components/events/EventsView";

export default async function CalendarPage() {
  const events = await getEvents();

  return <EventsView events={events} />;
}
