import { trackConfirmedBooking } from "./christmas-tracking";

interface Slot { starts_at: string; ends_at: string; booked: boolean }
interface BookingDay { date: string; slots: Slot[] }

const form = document.querySelector<HTMLFormElement>("#booking-form")!;
const date = document.querySelector<HTMLSelectElement>("#booking-date")!;
const dateChips = document.querySelector<HTMLDivElement>("#date-chips")!;
const timeSection = document.querySelector<HTMLFieldSetElement>("#time-section")!;
const times = document.querySelector<HTMLDivElement>("#times")!;
const details = document.querySelector<HTMLFieldSetElement>("#details")!;
const statusLine = document.querySelector<HTMLParagraphElement>("#status")!;
const retry = document.querySelector<HTMLButtonElement>("#retry")!;
const confirmation = document.querySelector<HTMLDivElement>("#confirmation")!;
const measureOptin = document.querySelector<HTMLLabelElement>("[data-measure-optin]");
const measureOptinInput = document.querySelector<HTMLInputElement>("[data-measure-optin-input]");
const dateFormat = new Intl.DateTimeFormat("en-IE", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Dublin" });
const chipDayFormat = new Intl.DateTimeFormat("en-IE", { weekday: "short", timeZone: "Europe/Dublin" });
const chipDateFormat = new Intl.DateTimeFormat("en-IE", { day: "numeric", month: "short", timeZone: "Europe/Dublin" });
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const timeFormat = new Intl.DateTimeFormat("en-IE", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Europe/Dublin" });
let days: BookingDay[] = [];
let loading = false;
let submitting = false;

// The tick box is only for visitors who have not answered the cookie card.
// Anyone who chose either way already has their answer respected.
function cookieChoice() {
  try {
    return window.localStorage.getItem("nvs-cookie-consent");
  } catch {
    return "blocked";
  }
}

// Set when the visitor ticks the box here, so it stays on screen, ticked,
// instead of vanishing the moment their answer is saved.
let optedInHere = false;

function syncMeasureOptin() {
  if (!measureOptin || !measureOptinInput) return;
  if (optedInHere) return;
  const undecided = cookieChoice() === null && !(window as Window & { nvsTrackingExcluded?: boolean }).nvsTrackingExcluded;
  measureOptin.hidden = !undecided;
  if (!undecided) measureOptinInput.checked = false;
}

document.addEventListener("nvs:consent-change", syncMeasureOptin);

// The cookie card never sits on top of the booking form: it is tucked away
// while the form is on screen (the tick box asks the same question there) and
// comes back once the visitor scrolls away. Tucking is not an answer.
const cookieCard = document.querySelector<HTMLElement>("[data-cookie-consent]");
const bookingPanel = document.querySelector<HTMLElement>("[data-christmas-booking]");
if (cookieCard && bookingPanel && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    cookieCard.toggleAttribute("data-tucked", entry.isIntersecting);
    document.dispatchEvent(new CustomEvent("nvs:cookie-card-moved"));
  }).observe(bookingPanel);
}

// Ticking the box records the same choice as "Allow" on the cookie card, so
// the tags load in time to count the booking that follows.
measureOptinInput?.addEventListener("change", () => {
  if (!measureOptinInput.checked) return;
  optedInHere = true;
  measureOptinInput.disabled = true;
  const setConsent = (window as Window & { nvsSetCookieConsent?: (granted: boolean) => void }).nvsSetCookieConsent;
  setConsent?.(true);
});

function dateLabel(day: string) {
  return dateFormat.format(new Date(day + "T12:00:00Z"));
}

function timeLabel(slot: Slot) {
  return timeFormat.format(new Date(slot.starts_at)) + "–" + timeFormat.format(new Date(slot.ends_at));
}

// Bring the next step into view on small screens, without jumping on desktop.
function revealNext(element: HTMLElement) {
  if (window.innerWidth > 720) return;
  window.setTimeout(() => element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" }), 60);
}

// Tappable date buttons replace the long dropdown; the hidden select stays
// the form's source of truth, so submission and validation are unchanged.
// Show the real number of free sessions once it gets low; until then the
// static "Limited sessions left" text stays.
function updateSessionsLeft() {
  const free = days.reduce((sum, day) => sum + day.slots.filter(slot => !slot.booked).length, 0);
  const text = free === 0 ? "Fully booked" : free <= 10 ? `Only ${free} session${free === 1 ? "" : "s"} left` : "Limited sessions left";
  document.querySelectorAll<HTMLElement>("[data-sessions-left]").forEach(label => { label.textContent = text; });
}

function renderDateChips() {
  dateChips.replaceChildren(...days.map(day => {
    const full = day.slots.every(slot => slot.booked);
    const when = new Date(day.date + "T12:00:00Z");
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "date-chip";
    chip.dataset.date = day.date;
    chip.setAttribute("role", "radio");
    chip.setAttribute("aria-checked", String(day.date === date.value));
    chip.setAttribute("aria-label", dateLabel(day.date) + (full ? ", fully booked" : ""));
    chip.disabled = full;
    const weekday = document.createElement("span");
    weekday.textContent = chipDayFormat.format(when);
    const dayMonth = document.createElement("strong");
    dayMonth.textContent = chipDateFormat.format(when);
    chip.append(weekday, dayMonth);
    if (full) {
      const booked = document.createElement("small");
      booked.textContent = "Full";
      chip.append(booked);
    }
    return chip;
  }));
}

function syncDateChips() {
  dateChips.querySelectorAll<HTMLButtonElement>(".date-chip").forEach(chip => {
    chip.setAttribute("aria-checked", String(chip.dataset.date === date.value));
  });
}

dateChips.addEventListener("click", event => {
  const chip = (event.target as HTMLElement).closest<HTMLButtonElement>(".date-chip");
  if (!chip || chip.disabled || !chip.dataset.date) return;
  date.value = chip.dataset.date;
  date.dispatchEvent(new Event("change", { bubbles: true }));
});

function syncDetails() {
  const selected = times.querySelector<HTMLInputElement>("input:checked");
  details.hidden = !selected;
  details.disabled = !selected;
  syncMeasureOptin();
}

function renderTimes(keep = "") {
  const choice = days.find(day => day.date === date.value);
  timeSection.hidden = !choice;
  times.replaceChildren(...(choice?.slots ?? []).map(slot => {
    const wrapper = document.createElement("label");
    wrapper.className = "option";
    const input = document.createElement("input");
    Object.assign(input, {
      type: "radio", name: "starts_at", value: slot.starts_at, required: true,
      disabled: slot.booked, checked: !slot.booked && slot.starts_at === keep,
    });
    const label = document.createElement("span");
    label.textContent = timeLabel(slot);
    if (slot.booked) {
      const booked = document.createElement("small");
      booked.textContent = "Booked";
      label.append(booked);
    }
    wrapper.append(input, label);
    return wrapper;
  }));
  syncDetails();
}

async function refreshAvailability({ message = "" } = {}) {
  if (loading) return;
  loading = true;
  retry.hidden = true;
  const priorDate = date.value;
  const priorTime = times.querySelector<HTMLInputElement>("input:checked")?.value;
  date.disabled = true;
  dateChips.inert = true;
  times.inert = true;
  const reserve = details.querySelector("button")!;
  reserve.disabled = true;
  statusLine.textContent = "Loading availability…";
  try {
    const response = await fetch("/christmas-booking-api/slots/", { cache: "no-store" });
    if (!response.ok) throw new Error();
    const result = await response.json();
    if (!Array.isArray(result.days)) throw new Error();
    days = result.days;
    updateSessionsLeft();
    date.replaceChildren(new Option("Select a weekday", ""), ...days.map(day => {
      const full = day.slots.every(slot => slot.booked);
      return new Option(dateLabel(day.date) + (full ? " (Booked)" : ""), day.date);
    }));
    if (days.some(day => day.date === priorDate)) date.value = priorDate;
    renderDateChips();
    renderTimes(priorTime);
    date.disabled = !days.length;
    statusLine.textContent = message || (days.length ? "" : "Online bookings have closed. Contact us to ask about another date.");
  } catch {
    if (message) renderTimes();
    statusLine.textContent = "Availability is temporarily unavailable. Try again or contact us on WhatsApp.";
    retry.hidden = false;
  } finally {
    times.inert = false;
    dateChips.inert = false;
    reserve.disabled = date.disabled;
    loading = false;
  }
}

date.addEventListener("change", () => {
  statusLine.textContent = "";
  syncDateChips();
  renderTimes();
  if (!timeSection.hidden) revealNext(timeSection);
});
times.addEventListener("change", () => {
  statusLine.textContent = "";
  syncDetails();
  if (!details.hidden) revealNext(details);
});
retry.addEventListener("click", () => void refreshAvailability());

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (submitting || loading || date.disabled) return;

  const submission = Object.fromEntries(new FormData(form));
  const reserve = details.querySelector("button")!;
  submitting = true;
  reserve.disabled = true;
  date.inert = true;
  dateChips.inert = true;
  times.inert = true;
  statusLine.textContent = "Saving your booking…";
  try {
    const response = await fetch("/christmas-booking-api/reserve/", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(submission),
    });
    const result = await response.json();
    if (response.status === 409) {
      await refreshAvailability({ message: result.message });
      return;
    }
    if (!response.ok) {
      const errors = Object.values(result.errors ?? {}).flat();
      statusLine.textContent = errors[0] as string || (response.status === 429
        ? "Too many attempts. Wait a minute and try again."
        : "We couldn’t save the booking. Try again or contact us on WhatsApp.");
      return;
    }

    document.querySelector("#confirmation-slot")!.textContent = dateLabel(date.value) + ", " + timeLabel(result);
    document.querySelector("#confirmation-reference")!.textContent = "Booking reference " + result.reference;
    document.querySelector<HTMLParagraphElement>("#confirmation-email")!.hidden = !result.confirmation_email_enabled;
    trackConfirmedBooking(String(result.reference));
    form.reset();
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.querySelector("h3")!.focus();
  } catch {
    statusLine.textContent = "We couldn’t confirm the result. Contact us on WhatsApp before trying again.";
    retry.hidden = false;
  } finally {
    reserve.disabled = date.disabled;
    date.inert = false;
    dateChips.inert = false;
    times.inert = false;
    submitting = false;
  }
});
window.addEventListener("pageshow", event => {
  if (event.persisted && !submitting && !form.hidden) void refreshAvailability();
});
void refreshAvailability();
