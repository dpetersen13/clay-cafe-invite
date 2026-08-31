export function downloadICS() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Clay Cafe Date Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'SUMMARY:Clay Café 🎨',
    'DESCRIPTION:Pottery painting evening! Casual wear (coming straight from work). No need to dress up.\\n\\nPlanned window: 17:30 - 20:30',
    'LOCATION:Clay Café Illovo, Johannesburg',
    'DTSTART:20260903T153000Z',
    'DTEND:20260903T183000Z',
    'DTSTAMP:20260831T120000Z',
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Clay Café pottery painting at 17:30!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'clay-cafe-date.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function getGoogleCalendarUrl(): string {
  const title = encodeURIComponent("Clay Café 🎨");
  const details = encodeURIComponent("Pottery painting evening! Casual wear — coming straight from work. Planned window: 17:30 – 20:30.");
  const location = encodeURIComponent("Clay Café Illovo, Johannesburg");
  // 3 Sept 2026, 17:30 - 20:30 SAST is UTC+2 -> 15:30 - 18:30 UTC
  const dates = "20260903T153000Z/20260903T183000Z";
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function getWhatsAppReplyUrl(): string {
  const text = encodeURIComponent("I'm in! 🎨 See you Thursday at Clay Café.");
  return `https://wa.me/?text=${text}`;
}
