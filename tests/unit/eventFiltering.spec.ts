import { mount, flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import DateRangeCalendar from '@/components/DateRangeCalendar.vue';
import EventBrowserPage from '@/views/EventBrowserPage.vue';
import { ApiEventRepository } from '@/repository/ApiEventRepository';
import db from '@/data/db.json';

function mockFetchFromDb() {
  return vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    const parsed = new URL(url);

    if (parsed.pathname === '/events') {
      const eventType = parsed.searchParams.get('eventType');
      const data = eventType
        ? db.events.filter((e) => e.eventType === eventType)
        : db.events;
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (parsed.pathname === '/cities') {
      const cities = [...new Set(db.events.map((e) => e.venue.city))];
      return new Response(JSON.stringify(cities), { status: 200 });
    }

    if (parsed.pathname === '/eventTypes') {
      const types = [...new Set(db.events.map((e) => e.eventType))];
      return new Response(JSON.stringify(types), { status: 200 });
    }

    return new Response(JSON.stringify([]), { status: 404 });
  });
}

const ionicStubs = {
  'ion-page': { template: '<div><slot /></div>' },
  'ion-header': { template: '<div><slot /></div>' },
  'ion-toolbar': { template: '<div><slot /></div>' },
  'ion-buttons': { template: '<div><slot /></div>' },
  'ion-menu-button': { template: '<button />' },
  'ion-title': { template: '<div><slot /></div>' },
  'ion-content': { template: '<div><slot /></div>' },
  'ion-card': { template: '<div><slot /></div>' },
  'ion-icon': { template: '<span />' },
  'ion-modal': {
    props: ['isOpen'],
    template: '<div v-if="isOpen"><slot /></div>',
  },
  'ion-select': {
    props: ['modelValue'],
    emits: ['update:modelValue'],
    template:
      '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)"><slot /></select>',
  },
  'ion-select-option': {
    props: ['value'],
    template: '<option :value="value"><slot /></option>',
  },
};

describe('ApiEventRepository.getEventByFilter', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetchFromDb());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('returns all 8 events when filter is empty or location is empty string', async () => {
    const repo = new ApiEventRepository();
    const all = await repo.getEventByFilter({ location: '' });
    expect(all).toHaveLength(8);
  });

  test('filters single date properly (2026-10-21)', async () => {
    const repo = new ApiEventRepository();
    const result = await repo.getEventByFilter({
      dateFrom: '2026-10-21',
      dateTo: '2026-10-21',
    });
    expect(result.map((e) => e.name)).toEqual(['HappySad']);
  });

  test('filters whole month of October (2026-10-01 .. 2026-10-31)', async () => {
    const repo = new ApiEventRepository();
    const result = await repo.getEventByFilter({
      dateFrom: '2026-10-01',
      dateTo: '2026-10-31',
    });
    expect(result.map((e) => e.name)).toEqual(['HappySad', 'Dżem', 'Szalone nożyczki']);
  });

  test('combines eventType and October date range', async () => {
    const repo = new ApiEventRepository();
    const result = await repo.getEventByFilter({
      eventType: 'Koncert',
      dateFrom: '2026-10-01',
      dateTo: '2026-10-31',
    });
    expect(result.map((e) => e.name)).toEqual(['HappySad', 'Dżem']);
  });

  test('combines location and December date range', async () => {
    const repo = new ApiEventRepository();
    const result = await repo.getEventByFilter({
      location: 'Kraków',
      dateFrom: '2026-12-01',
      dateTo: '2026-12-31',
    });
    expect(result.map((e) => e.name)).toEqual(['Mayday']);
  });
});

describe('DateRangeCalendar.vue', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test('navigating months with < arrow persists chosen month without resetting', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 4)); // 4 grudnia 2026

    const wrapper = mount(DateRangeCalendar, {
      global: { stubs: { 'ion-icon': true } },
    });

    expect(wrapper.find('.month-title-btn').text()).toBe('Grudzień 2026');

    const prevBtn = wrapper.find('[aria-label="Poprzedni miesiąc"]');
    await prevBtn.trigger('click');
    expect(wrapper.find('.month-title-btn').text()).toBe('Listopad 2026');

    await prevBtn.trigger('click');
    expect(wrapper.find('.month-title-btn').text()).toBe('Październik 2026');
  });

  test('selecting month from month picker + Cały miesiąc selects whole October 2026', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 4));

    const wrapper = mount(DateRangeCalendar, {
      global: { stubs: { 'ion-icon': true } },
    });

    await wrapper.find('.month-title-btn').trigger('click');
    const octBtn = wrapper.findAll('.month-cell').find((b) => b.text() === 'Paź');
    expect(octBtn).toBeDefined();
    await octBtn!.trigger('click');

    expect(wrapper.find('.month-title-btn').text()).toBe('Październik 2026');

    const wholeMonthBtn = wrapper
      .findAll('.preset-chip')
      .find((b) => b.text().includes('Cały miesiąc'));
    await wholeMonthBtn!.trigger('click');

    expect(wrapper.find('.summary-subtitle').text()).toBe('Zakres: 01.10.2026 – 31.10.2026');

    await wrapper.find('.modal-btn-primary').trigger('click');
    expect(wrapper.emitted('apply')).toEqual([[{ dateFrom: '2026-10-01', dateTo: '2026-10-31' }]]);
  });

  test('selecting a single date emits identical dateFrom and dateTo', async () => {
    const wrapper = mount(DateRangeCalendar, {
      props: { startDate: '2026-10-01' },
      global: { stubs: { 'ion-icon': true } },
    });

    // Click 21.10.2026 when startDate was already set -> starts fresh single-day pick if range,
    // or let's clear first then click 21.10.2026
    await wrapper.find('.modal-btn-ghost').trigger('click');
    await wrapper.find('[data-date="2026-10-21"]').trigger('click');
    await wrapper.find('.modal-btn-primary').trigger('click');

    expect(wrapper.emitted('apply')).toEqual([[{ dateFrom: '2026-10-21', dateTo: '2026-10-21' }]]);
  });

  test('clicking two dates in reverse order normalizes Od – Do range', async () => {
    const wrapper = mount(DateRangeCalendar, {
      props: { startDate: undefined },
      global: { stubs: { 'ion-icon': true } },
    });

    // Navigate to October 2026 via month picker
    await wrapper.find('.month-title-btn').trigger('click');
    await wrapper
      .findAll('.month-cell')
      .find((b) => b.text() === 'Paź')!
      .trigger('click');

    await wrapper.find('[data-date="2026-10-29"]').trigger('click');
    await wrapper.find('[data-date="2026-10-21"]').trigger('click');
    await wrapper.find('.modal-btn-primary').trigger('click');

    expect(wrapper.emitted('apply')).toEqual([[{ dateFrom: '2026-10-21', dateTo: '2026-10-29' }]]);
  });
});

describe('EventBrowserPage.vue filtering integration', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 4));
    setActivePinia(createPinia());
    vi.stubGlobal('fetch', mockFetchFromDb());
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  test('loads all 8 events, filters whole month of October to 3, and restores all cities when "" is selected', async () => {
    const wrapper = mount(EventBrowserPage, {
      global: {
        stubs: {
          ...ionicStubs,
          EventComponent: {
            props: ['event'],
            template: '<div class="event-stub">{{ event.name }}</div>',
          },
        },
      },
    });

    await flushPromises();
    expect(wrapper.find('.filters-count').text()).toBe('8 pozycji');

    // Open date modal
    await wrapper.find('.date-trigger-btn').trigger('click');
    const calendar = wrapper.findComponent(DateRangeCalendar);
    expect(calendar.exists()).toBe(true);

    // Switch to October 2026 and click Cały miesiąc + Zastosuj
    await calendar.find('[aria-label="Poprzedni miesiąc"]').trigger('click');
    await calendar.find('[aria-label="Poprzedni miesiąc"]').trigger('click');
    await calendar
      .findAll('.preset-chip')
      .find((b) => b.text().includes('Cały miesiąc'))!
      .trigger('click');
    await calendar.find('.modal-btn-primary').trigger('click');

    await flushPromises();
    expect(wrapper.find('.filters-count').text()).toBe('3 pozycji');
    expect(wrapper.findAll('.event-stub').map((n) => n.text())).toEqual([
      'HappySad',
      'Dżem',
      'Szalone nożyczki',
    ]);

    // Filter by city Warszawa -> 1 event in October (HappySad)
    await wrapper.find('select').setValue('Warszawa');
    await flushPromises();
    expect(wrapper.find('.filters-count').text()).toBe('1 pozycji');

    // Switch back to "Wszystkie miasta" (empty string "") -> back to 3 October events
    await wrapper.find('select').setValue('');
    await flushPromises();
    expect(wrapper.find('.filters-count').text()).toBe('3 pozycji');
  });
});
