import React, { createContext, useContext, useState } from 'react';
import citiesData from '../data/cities.json';

interface City {
  id: string;
  name: string;
  country: string;
  state: string;
  population: number;
  mayor: string;
}

interface CityContextType {
  selectedCity: City;
  cities: City[];
  setSelectedCity: (city: City) => void;
}

const CityContext = createContext<CityContextType>({
  selectedCity: citiesData[0] as City,
  cities: citiesData as City[],
  setSelectedCity: () => {},
});

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [selectedCity, setSelectedCity] = useState<City>(citiesData[0] as City);

  return (
    <CityContext.Provider value={{ selectedCity, cities: citiesData as City[], setSelectedCity }}>
      {children}
    </CityContext.Provider>
  );
}

export const useCity = () => useContext(CityContext);
