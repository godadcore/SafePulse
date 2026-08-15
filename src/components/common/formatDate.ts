const timeOptions: Intl.DateTimeFormatOptions = {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
};

const dateOptions: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'UTC',
};

export const formatTimeUtc = (value: string | number | Date) =>
  new Intl.DateTimeFormat('en-US', timeOptions).format(new Date(value));

export const formatDateUtc = (value: string | number | Date) =>
  new Intl.DateTimeFormat('en-US', dateOptions).format(new Date(value));

