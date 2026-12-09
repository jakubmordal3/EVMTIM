<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  checkmarkOutline,
  chevronBackOutline,
  chevronDownOutline,
  chevronForwardOutline,
  closeOutline,
} from 'ionicons/icons';

const props = defineProps<{
  startDate?: string;
  endDate?: string;
}>();

const emit = defineEmits<{
  (e: 'apply', payload: { dateFrom?: string; dateTo?: string }): void;
  (e: 'close'): void;
}>();

const MONTHS_FULL = [
  'Styczeń',
  'Luty',
  'Marzec',
  'Kwiecień',
  'Maj',
  'Czerwiec',
  'Lipiec',
  'Sierpień',
  'Wrzesień',
  'Październik',
  'Listopad',
  'Grudzień',
];

const MONTHS_SHORT = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'];
const WEEKDAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];

function toIso(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function parseIso(iso?: string): { year: number; month: number; day: number } | null {
  if (!iso) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]) - 1,
    day: Number(match[3]),
  };
}

function formatPlDate(iso?: string): string {
  const parsed = parseIso(iso);
  if (!parsed) return '';
  return `${String(parsed.day).padStart(2, '0')}.${String(parsed.month + 1).padStart(2, '0')}.${parsed.year}`;
}

const today = new Date();
const initialParsed = parseIso(props.startDate);

const viewYear = ref(initialParsed?.year ?? today.getFullYear());
const viewMonth = ref(initialParsed?.month ?? today.getMonth());
const isMonthPickerOpen = ref(false);

const draftStart = ref<string | undefined>(props.startDate);
const draftEnd = ref<string | undefined>(
  props.endDate && props.endDate !== props.startDate ? props.endDate : undefined
);

watch(
  () => [props.startDate, props.endDate],
  ([nextStart, nextEnd]) => {
    draftStart.value = nextStart;
    draftEnd.value = nextEnd && nextEnd !== nextStart ? nextEnd : undefined;
    const parsed = parseIso(nextStart);
    if (parsed) {
      viewYear.value = parsed.year;
      viewMonth.value = parsed.month;
    }
  }
);

const todayIso = computed(() => toIso(today.getFullYear(), today.getMonth(), today.getDate()));
const viewedMonthTitle = computed(() => `${MONTHS_FULL[viewMonth.value]} ${viewYear.value}`);

interface CalendarCell {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
  monthIndex: number;
  year: number;
}

const calendarCells = computed<CalendarCell[]>(() => {
  const year = viewYear.value;
  const month = viewMonth.value;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // 0 = Pn .. 6 = Nd

  const prevMonthIndex = month === 0 ? 11 : month - 1;
  const prevMonthYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = new Date(prevMonthYear, prevMonthIndex + 1, 0).getDate();

  const cells: CalendarCell[] = [];

  for (let i = firstWeekday - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({
      iso: toIso(prevMonthYear, prevMonthIndex, day),
      day,
      inCurrentMonth: false,
      monthIndex: prevMonthIndex,
      year: prevMonthYear,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      iso: toIso(year, month, day),
      day,
      inCurrentMonth: true,
      monthIndex: month,
      year,
    });
  }

  const nextMonthIndex = month === 11 ? 0 : month + 1;
  const nextMonthYear = month === 11 ? year + 1 : year;
  const remainder = cells.length % 7;
  const trailingCount = remainder === 0 ? 0 : 7 - remainder;

  for (let day = 1; day <= trailingCount; day++) {
    cells.push({
      iso: toIso(nextMonthYear, nextMonthIndex, day),
      day,
      inCurrentMonth: false,
      monthIndex: nextMonthIndex,
      year: nextMonthYear,
    });
  }

  return cells;
});

function prevMonth() {
  if (viewMonth.value === 0) {
    viewMonth.value = 11;
    viewYear.value -= 1;
  } else {
    viewMonth.value -= 1;
  }
}

function nextMonth() {
  if (viewMonth.value === 11) {
    viewMonth.value = 0;
    viewYear.value += 1;
  } else {
    viewMonth.value += 1;
  }
}

function selectMonth(monthIndex: number) {
  viewMonth.value = monthIndex;
  isMonthPickerOpen.value = false;
}

function selectDay(cell: CalendarCell) {
  if (!cell.inCurrentMonth) {
    viewYear.value = cell.year;
    viewMonth.value = cell.monthIndex;
  }

  const clicked = cell.iso;

  if (!draftStart.value) {
    draftStart.value = clicked;
    draftEnd.value = undefined;
  } else if (!draftEnd.value) {
    if (clicked === draftStart.value) {
      draftStart.value = undefined;
      draftEnd.value = undefined;
    } else if (clicked < draftStart.value) {
      draftEnd.value = draftStart.value;
      draftStart.value = clicked;
    } else {
      draftEnd.value = clicked;
    }
  } else {
    draftStart.value = clicked;
    draftEnd.value = undefined;
  }
}

function isRangeStart(iso: string): boolean {
  return draftStart.value === iso;
}

function isRangeEnd(iso: string): boolean {
  return Boolean(draftEnd.value && draftEnd.value === iso);
}

function isInRange(iso: string): boolean {
  if (!draftStart.value || !draftEnd.value) return false;
  return iso > draftStart.value && iso < draftEnd.value;
}

function applyPresetDays(days: number) {
  const start = new Date();
  const end = new Date(start);
  end.setDate(end.getDate() + days);

  const startIso = toIso(start.getFullYear(), start.getMonth(), start.getDate());
  const endIso = toIso(end.getFullYear(), end.getMonth(), end.getDate());

  draftStart.value = startIso;
  draftEnd.value = days === 0 ? undefined : endIso;
  viewYear.value = start.getFullYear();
  viewMonth.value = start.getMonth();
  isMonthPickerOpen.value = false;
}

function selectWholeViewedMonth() {
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate();
  draftStart.value = toIso(viewYear.value, viewMonth.value, 1);
  draftEnd.value = toIso(viewYear.value, viewMonth.value, daysInMonth);
  isMonthPickerOpen.value = false;
}

function clearDraft() {
  draftStart.value = undefined;
  draftEnd.value = undefined;
}

function applySelection() {
  emit('apply', {
    dateFrom: draftStart.value,
    dateTo: draftStart.value ? draftEnd.value ?? draftStart.value : undefined,
  });
}

const draftSummaryLabel = computed(() => {
  if (!draftStart.value) return 'Wybierz 1 dzień lub zakres Od – Do';
  if (!draftEnd.value) return `Wybrany dzień: ${formatPlDate(draftStart.value)}`;
  return `Zakres: ${formatPlDate(draftStart.value)} – ${formatPlDate(draftEnd.value)}`;
});

const fromBoxLabel = computed(() => (draftStart.value ? formatPlDate(draftStart.value) : 'Dowolna'));
const toBoxLabel = computed(() => {
  if (!draftStart.value) return 'Dowolna';
  return draftEnd.value ? formatPlDate(draftEnd.value) : formatPlDate(draftStart.value);
});
</script>

<template>
  <div class="modal-shell">
    <div class="modal-header">
      <div>
        <h3>Termin wydarzenia</h3>
        <p class="summary-subtitle">{{ draftSummaryLabel }}</p>
      </div>
      <button type="button" class="modal-close-btn" aria-label="Zamknij" @click="emit('close')">
        <ion-icon :icon="closeOutline"></ion-icon>
      </button>
    </div>

    <!-- Podgląd Od / Do -->
    <div class="range-pills">
      <div class="range-pill" :class="{ 'range-pill-active': Boolean(draftStart) }">
        <span class="range-pill-label">Od</span>
        <span class="range-pill-value">{{ fromBoxLabel }}</span>
      </div>
      <div class="range-pill" :class="{ 'range-pill-active': Boolean(draftStart) }">
        <span class="range-pill-label">Do</span>
        <span class="range-pill-value">{{ toBoxLabel }}</span>
      </div>
    </div>

    <!-- Szybkie skróty -->
    <div class="presets-row">
      <button type="button" class="preset-chip" @click="applyPresetDays(0)">Dziś</button>
      <button type="button" class="preset-chip" @click="applyPresetDays(7)">7 dni</button>
      <button type="button" class="preset-chip preset-chip-accent" @click="selectWholeViewedMonth">
        Cały miesiąc
      </button>
      <button type="button" class="preset-chip" @click="clearDraft">Dowolna</button>
    </div>

    <!-- Własny kalendarz (Dark Navy / Coral) -->
    <div class="calendar-card">
      <div class="calendar-nav">
        <button
          type="button"
          class="nav-arrow-btn"
          aria-label="Poprzedni miesiąc"
          @click="isMonthPickerOpen ? (viewYear -= 1) : prevMonth()"
        >
          <ion-icon :icon="chevronBackOutline"></ion-icon>
        </button>

        <button
          type="button"
          class="month-title-btn"
          @click="isMonthPickerOpen = !isMonthPickerOpen"
        >
          <span>{{ isMonthPickerOpen ? viewYear : viewedMonthTitle }}</span>
          <ion-icon
            :icon="chevronDownOutline"
            class="month-chevron"
            :class="{ 'month-chevron-open': isMonthPickerOpen }"
          ></ion-icon>
        </button>

        <button
          type="button"
          class="nav-arrow-btn"
          aria-label="Następny miesiąc"
          @click="isMonthPickerOpen ? (viewYear += 1) : nextMonth()"
        >
          <ion-icon :icon="chevronForwardOutline"></ion-icon>
        </button>
      </div>

      <!-- Widok wyboru miesiąca -->
      <div v-if="isMonthPickerOpen" class="months-grid">
        <button
          v-for="(label, idx) in MONTHS_SHORT"
          :key="label"
          type="button"
          class="month-cell"
          :class="{ 'month-cell-active': viewMonth === idx }"
          @click="selectMonth(idx)"
        >
          {{ label }}
        </button>
      </div>

      <!-- Widok dni miesiąca -->
      <template v-else>
        <div class="weekdays-row">
          <span v-for="day in WEEKDAYS" :key="day" class="weekday-label">{{ day }}</span>
        </div>

        <div class="days-grid">
          <button
            v-for="cell in calendarCells"
            :key="cell.iso"
            type="button"
            class="day-cell"
            :class="{
              'day-outside': !cell.inCurrentMonth,
              'day-today': cell.iso === todayIso,
              'day-start': isRangeStart(cell.iso),
              'day-end': isRangeEnd(cell.iso),
              'day-in-range': isInRange(cell.iso),
              'day-single': isRangeStart(cell.iso) && !draftEnd,
            }"
            :data-date="cell.iso"
            @click="selectDay(cell)"
          >
            {{ cell.day }}
          </button>
        </div>
      </template>
    </div>

    <div class="modal-footer">
      <button type="button" class="modal-btn modal-btn-ghost" @click="clearDraft">Wyczyść</button>
      <button type="button" class="modal-btn modal-btn-primary" @click="applySelection">
        <ion-icon :icon="checkmarkOutline"></ion-icon>
        Zastosuj
      </button>
    </div>
  </div>
</template>

<style scoped>
.modal-shell {
  background: #182230;
  border: 1px solid #253347;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.modal-header h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 800;
  color: #f8fafc;
}

.summary-subtitle {
  margin: 3px 0 0;
  font-size: 0.76rem;
  font-weight: 600;
  color: #f5966e;
}

.modal-close-btn {
  background: #121a26;
  border: 1px solid #253347;
  color: #8c9db5;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
}

.range-pills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.range-pill {
  background: #121a26;
  border: 1px solid #253347;
  border-radius: 10px;
  padding: 7px 11px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.range-pill-active {
  border-color: rgba(245, 150, 110, 0.55);
}

.range-pill-label {
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #8c9db5;
}

.range-pill-value {
  font-size: 0.82rem;
  font-weight: 700;
  color: #f8fafc;
}

.presets-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}

.preset-chip {
  padding: 7px 4px;
  border-radius: 8px;
  background: #121a26;
  border: 1px solid #253347;
  color: #cbd5e1;
  font-size: 0.71rem;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.preset-chip:hover {
  border-color: #f5966e;
  color: #f5966e;
}

.preset-chip-accent {
  border-color: rgba(51, 102, 214, 0.55);
  color: #93c5fd;
}

.calendar-card {
  background: #121a26;
  border: 1px solid #253347;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.calendar-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.nav-arrow-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #182230;
  border: 1px solid #253347;
  color: #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
}

.nav-arrow-btn:hover {
  border-color: #f5966e;
  color: #f5966e;
}

.month-title-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  background: #182230;
  border: 1px solid #253347;
  color: #f8fafc;
  font-size: 0.86rem;
  font-weight: 800;
  cursor: pointer;
}

.month-title-btn:hover {
  border-color: #3366d6;
}

.month-chevron {
  font-size: 14px;
  color: #f5966e;
  transition: transform 0.16s ease;
}

.month-chevron-open {
  transform: rotate(180deg);
}

.months-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 6px 0;
}

.month-cell {
  height: 38px;
  border-radius: 9px;
  background: #182230;
  border: 1px solid #253347;
  color: #cbd5e1;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.month-cell:hover {
  border-color: #f5966e;
  color: #f8fafc;
}

.month-cell-active {
  background: #f5966e;
  border-color: #f5966e;
  color: #0f172a;
}

.weekdays-row {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  text-align: center;
}

.weekday-label {
  font-size: 0.68rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  padding: 2px 0;
}

.days-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  row-gap: 4px;
}

.day-cell {
  height: 36px;
  border: 1px solid transparent;
  background: transparent;
  color: #e2e8f0;
  font-size: 0.82rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.14s ease, color 0.14s ease;
}

.day-cell:hover {
  background: #1e2a3c;
  color: #ffffff;
}

.day-outside {
  color: #475569;
}

.day-today:not(.day-start):not(.day-end) {
  border-color: #3366d6;
  color: #93c5fd;
}

.day-in-range {
  background: rgba(245, 150, 110, 0.18);
  color: #f8fafc;
  border-radius: 0;
}

.day-start {
  background: #f5966e;
  color: #0f172a;
  font-weight: 800;
  border-radius: 8px 0 0 8px;
}

.day-end {
  background: #f5966e;
  color: #0f172a;
  font-weight: 800;
  border-radius: 0 8px 8px 0;
}

.day-single {
  border-radius: 8px;
}

.modal-footer {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 8px;
}

.modal-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 40px;
  border-radius: 10px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.modal-btn-ghost {
  background: #121a26;
  border: 1px solid #253347;
  color: #cbd5e1;
}

.modal-btn-primary {
  background: #f5966e;
  border: none;
  color: #0f172a;
}
</style>
