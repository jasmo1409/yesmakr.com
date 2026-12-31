import { TEMPLATES } from './templates';
import type { TemplateConfig, TemplateId } from './templates';

/** An occasion moves to the top this many days before it. */
const LEAD_DAYS = 60;

type LastDay = (year: number) => Date;
const yearly = (month: number, day: number): LastDay => (year) => new Date(year, month - 1, day);
/** US Thanksgiving is the fourth Thursday of November. */
const thanksgiving = (year: number, plusDays = 0) =>
  new Date(year, 10, 22 + ((11 - new Date(year, 10, 1).getDay()) % 7) + plusDays);
const once = (year: number, month: number, day: number): LastDay => () => new Date(year, month - 1, day);

/** The last day each template is useful. null means any time of year. Listed order breaks ties. */
const LAST_DAY: Record<TemplateId, LastDay | null> = {
  halloween: yearly(10, 31),
  friendsgiving: (year) => thanksgiving(year),
  thanksgiving: (year) => thanksgiving(year),
  blackfriday: (year) => thanksgiving(year, 1),
  christmasmarket: yearly(12, 24),
  secretsanta: yearly(12, 24),
  christmas: yearly(12, 25),
  newyearseve: yearly(12, 31),
  valentines: yearly(2, 14),
  // Films in cinemas from 18 December 2026. The end date is an estimate.
  dune: once(2027, 1, 31),
  doomsday: once(2027, 1, 31),
  love: null,
  gym: null,
  movie: null,
  food: null,
  friendship: null,
  custom: null,
};

/** Templates that fit any day, in the order to show them. */
const ALL_YEAR: TemplateId[] = ['love', 'gym', 'movie', 'food', 'friendship', 'custom'];

/** Valentine's Day is the main campaign, so it leads from 1 January until the day itself. */
const isPinned = (id: TemplateId, now: Date) =>
  id === 'valentines' && (now.getMonth() === 0 || (now.getMonth() === 1 && now.getDate() <= 14));

function daysUntil(id: TemplateId, now: Date): number {
  const lastDay = LAST_DAY[id];
  if (!lastDay) return Infinity;
  const days = (d: Date) => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
  const thisYear = days(lastDay(now.getFullYear()));
  if (thisYear >= 0) return thisYear;
  const nextYear = days(lastDay(now.getFullYear() + 1));
  return nextYear >= 0 ? nextYear : Infinity; // a one-off that is over
}

/** Occasions coming up first (soonest at the top), then all-year templates, then the rest by next date. */
export function sortByDate(now: Date): TemplateConfig[] {
  const rank = (id: TemplateId): [number, number] => {
    if (isPinned(id, now)) return [-1, 0];
    const days = daysUntil(id, now);
    if (days <= LEAD_DAYS) return [0, days];
    const allYear = ALL_YEAR.indexOf(id);
    return allYear >= 0 ? [1, allYear] : [2, days];
  };
  const listed = Object.keys(LAST_DAY) as TemplateId[];
  return listed
    .map((id) => ({ id, rank: rank(id) }))
    .sort((a, b) => a.rank[0] - b.rank[0] || (a.rank[1] === b.rank[1] ? 0 : a.rank[1] - b.rank[1]))
    .map(({ id }) => TEMPLATES[id]);
}
