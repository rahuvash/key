// src/utils/countryFlags.js
export const countryFlags = {
  'US': '🇺🇸',
  'UK': '🇬🇧',
  'CA': '🇨🇦',
  'AU': '🇦🇺',
  'DE': '🇩🇪',
  'FR': '🇫🇷',
  'IT': '🇮🇹',
  'ES': '🇪🇸',
  'JP': '🇯🇵',
  'CN': '🇨🇳',
  'IN': '🇮🇳',
  'BR': '🇧🇷',
  'RU': '🇷🇺',
  'MX': '🇲🇽',
  'KR': '🇰🇷'
};

export const getCountryFlag = (countryCode) => {
  return countryFlags[countryCode] || '🏳️';
};

export const countryOptions = [
  { value: 'US', label: 'United States 🇺🇸' },
  { value: 'UK', label: 'United Kingdom 🇬🇧' },
  { value: 'CA', label: 'Canada 🇨🇦' },
  { value: 'AU', label: 'Australia 🇦🇺' },
  { value: 'DE', label: 'Germany 🇩🇪' },
  { value: 'FR', label: 'France 🇫🇷' },
  { value: 'IT', label: 'Italy 🇮🇹' },
  { value: 'ES', label: 'Spain 🇪🇸' },
  { value: 'JP', label: 'Japan 🇯🇵' },
  { value: 'CN', label: 'China 🇨🇳' },
  { value: 'IN', label: 'India 🇮🇳' },
  { value: 'BR', label: 'Brazil 🇧🇷' },
  { value: 'RU', label: 'Russia 🇷🇺' },
  { value: 'MX', label: 'Mexico 🇲🇽' },
  { value: 'KR', label: 'South Korea 🇰🇷' }
];