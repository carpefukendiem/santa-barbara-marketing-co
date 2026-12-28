import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { booking } from '@/lib/booking';

const ROOT = process.cwd();
const ACTIVE_CALENDAR = 'https://link.sbmc.io/widget/booking/uWQ1f6dLxRJidjeDn7Cx';

const PUBLIC_BOOKING_FILES = [
  'app/book-a-call/page.tsx',
  'app/layout.tsx',
  'lib/booking.ts',
  'components/booking/BookingCalendarEmbed.tsx',
  'components/booking/BookCallModal.tsx',
  'components/booking/bookingAssets.ts',
];

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8');
}

describe('/book-a-call calendar', () => {
  it('embeds the active SBMC booking calendar', () => {
    assert.equal(booking.origin, 'https://link.sbmc.io');
    assert.equal(booking.calendarId, 'uWQ1f6dLxRJidjeDn7Cx');
    assert.equal(booking.embedSrc, ACTIVE_CALENDAR);
    assert.equal(booking.schedulingUrl.includes('link.sbmc.io'), true);
    assert.match(read('components/booking/BookingCalendarEmbed.tsx'), /booking\.embedSrc/);
    assert.match(read('app/book-a-call/page.tsx'), /BookingCalendarEmbed/);
  });

  it('does not keep the legacy rankingsb.com booking host on the booking path', () => {
    for (const relative of PUBLIC_BOOKING_FILES) {
      const text = read(relative);
      assert.equal(text.includes('rankingsb.com'), false, `${relative} still mentions rankingsb.com`);
    }
    assert.equal(booking.embedSrc.includes('rankingsb.com'), false);
    assert.equal(booking.schedulingUrl.includes('rankingsb.com'), false);
    assert.equal(booking.scriptSrc.includes('rankingsb.com'), false);
    assert.match(read('app/layout.tsx'), /dns-prefetch/);
    assert.match(read('app/layout.tsx'), /booking\.origin/);
  });

  it('keeps Ranking SB and CRM vendor names out of public booking copy', () => {
    const page = read('app/book-a-call/page.tsx');
    assert.equal(/Ranking SB/i.test(page), false);
    assert.equal(/GoHighLevel/i.test(page), false);
    assert.equal(/\bGHL\b/.test(page), false);
  });
});
