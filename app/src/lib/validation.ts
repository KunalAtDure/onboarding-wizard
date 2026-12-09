export function validateCompanyName(value: string): string | null {
  if (value.trim() === '') {
    return 'Enter your company name';
  }
  return null;
}

export function validatePhoneNumber(value: string): string | null {
  if (value === '') {
    return null;
  }

  if (!/^\+?[\d\s\-()]+$/.test(value)) {
    return 'Enter a valid phone number';
  }

  if (value.includes('+') && value.indexOf('+') !== 0) {
    return 'Enter a valid phone number';
  }

  const digitCount = (value.match(/\d/g) ?? []).length;
  if (digitCount < 7 || digitCount > 15) {
    return 'Enter a valid phone number';
  }

  return null;
}
