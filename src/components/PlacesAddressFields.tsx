"use client";

import { useEffect, useRef, useState } from "react";

type AddressValue = {
  address: string;
  street: string;
  city: string;
  state: string;
  zip: string;
};

type Props = {
  value: AddressValue;
  onChange: (next: AddressValue) => void;
};

function parsePlace(place: google.maps.places.PlaceResult): AddressValue {
  const components = place.address_components ?? [];
  const get = (type: string, short = false) => {
    const match = components.find((component) => component.types.includes(type));
    if (!match) return "";
    return short ? match.short_name : match.long_name;
  };
  const street = [get("street_number"), get("route")].filter(Boolean).join(" ");
  const city = get("locality") || get("sublocality") || get("administrative_area_level_2");
  const state = get("administrative_area_level_1", true);
  const zip = get("postal_code");
  return {
    address: place.formatted_address || [street, city, state, zip].filter(Boolean).join(", "),
    street,
    city,
    state,
    zip,
  };
}

export function PlacesAddressFields({ value, onChange }: Props) {
  const streetRef = useRef<HTMLInputElement>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY;
  const [placesReady, setPlacesReady] = useState(false);

  useEffect(() => {
    if (!apiKey) return;

    const existing = document.querySelector<HTMLScriptElement>("script[data-hcc-places]");
    const onReady = () => setPlacesReady(true);

    if (window.google?.maps?.places) {
      onReady();
      return;
    }

    if (existing) {
      existing.addEventListener("load", onReady);
      return () => existing.removeEventListener("load", onReady);
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.dataset.hccPlaces = "true";
    script.addEventListener("load", onReady);
    document.head.appendChild(script);
    return () => script.removeEventListener("load", onReady);
  }, [apiKey]);

  useEffect(() => {
    if (!placesReady || !streetRef.current || !window.google?.maps?.places) return;
    const autocomplete = new window.google.maps.places.Autocomplete(streetRef.current, {
      componentRestrictions: { country: "us" },
      fields: ["address_components", "formatted_address"],
      types: ["address"],
    });
    const listener = autocomplete.addListener("place_changed", () => {
      onChange(parsePlace(autocomplete.getPlace()));
    });
    return () => listener.remove();
  }, [placesReady, onChange]);

  const update = (patch: Partial<AddressValue>) => {
    const next = { ...value, ...patch };
    next.address = [next.street, next.city, next.state, next.zip].filter(Boolean).join(", ");
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="street" className="mb-1 block text-base font-semibold text-primary">
          Street address
        </label>
        <input
          ref={streetRef}
          id="street"
          data-testid="address-street"
          autoComplete="street-address"
          value={value.street}
          onChange={(event) => update({ street: event.target.value })}
          className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
          placeholder={apiKey ? "Start typing your California address" : "123 Main St"}
        />
        {!apiKey ? (
          <p className="mt-1 text-base text-muted">
            Address lookup is unavailable in this environment, so enter the street, city, state, and ZIP manually.
          </p>
        ) : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label htmlFor="city" className="mb-1 block text-base font-semibold text-primary">
            City
          </label>
          <input
            id="city"
            data-testid="address-city"
            autoComplete="address-level2"
            value={value.city}
            onChange={(event) => update({ city: event.target.value })}
            className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
          />
        </div>
        <div>
          <label htmlFor="state" className="mb-1 block text-base font-semibold text-primary">
            State
          </label>
          <input
            id="state"
            data-testid="address-state"
            autoComplete="address-level1"
            value={value.state}
            onChange={(event) => update({ state: event.target.value.toUpperCase().slice(0, 2) })}
            className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
          />
        </div>
        <div>
          <label htmlFor="zip" className="mb-1 block text-base font-semibold text-primary">
            ZIP
          </label>
          <input
            id="zip"
            data-testid="address-zip"
            autoComplete="postal-code"
            inputMode="numeric"
            value={value.zip}
            onChange={(event) => update({ zip: event.target.value.replace(/\D/g, "").slice(0, 5) })}
            className="min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base"
          />
        </div>
      </div>
    </div>
  );
}
