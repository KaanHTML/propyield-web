'use client';

import { Autocomplete } from '@react-google-maps/api';
import { useRef, useState } from 'react';

export type AddressSelectPayload = {
  lat: number;
  lon: number;
  postal_code?: string | null;
  formatted_address: string;
  place_id: string;
  locality?: string | null;
  admin_area?: string | null;
};

type AddressInputProps = {
  onSelect: (payload: AddressSelectPayload) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
};

export default function AddressInput({
  onSelect,
  disabled,
  placeholder = 'Adresse eingeben (z. B. Neue Promenade 7, Berlin)…',
  className = ''
}: AddressInputProps) {
  const [autocomplete, setAutocomplete] =
    useState<google.maps.places.Autocomplete | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handlePlaceChanged() {
    if (!autocomplete) return;
    const place = autocomplete.getPlace();
    const geometry = place.geometry?.location;
    if (!geometry) return;

    const components = place.address_components;
    const parsed = extractFromAddressComponents(components);

    onSelect({
      lat: geometry.lat(),
      lon: geometry.lng(),
      postal_code: parsed.postal_code,
      formatted_address: place.formatted_address ?? '',
      place_id: place.place_id ?? '',
      locality: parsed.locality,
      admin_area: parsed.admin_area
    });
  }

  return (
    <Autocomplete
      onLoad={setAutocomplete}
      onPlaceChanged={handlePlaceChanged}
      options={{
        fields: ['place_id', 'geometry', 'formatted_address', 'address_components'],
        componentRestrictions: { country: ['de'] },
        // types: ['address'], // uncomment to force only street addresses
      }}
    >
      <input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        className={[
          // base styling
          'w-full rounded-2xl border px-4 py-3 shadow-sm',
          // dark theme overrides
          'bg-slate-900/80 border-slate-700 text-slate-100',
          'placeholder:text-slate-400',
          // focus state
          'focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400',
          'transition-colors duration-150',
          className
        ].join(' ')}
        disabled={disabled}
      />
    </Autocomplete>
  );
}

/** helpers */
function extractFromAddressComponents(
  ac?: google.maps.GeocoderAddressComponent[]
): { postal_code?: string | null; locality?: string | null; admin_area?: string | null } {
  if (!ac) return {};
  const find = (type: string) => ac.find((c) => c.types.includes(type))?.long_name ?? null;
  return {
    postal_code: find('postal_code'),
    locality: find('locality') ?? find('sublocality') ?? find('postal_town'),
    admin_area:
      find('administrative_area_level_1') ?? find('administrative_area_level_2')
  };
}
