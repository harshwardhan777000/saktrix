import React, { useState, useEffect } from 'react';
import { getCountries, getStates, getCities, getCountryCode } from '../locationData';

interface LocationSelectorProps {
  onLocationChange: (location: { country: string; state: string; city: string; phone?: string }) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ onLocationChange }) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  
  const [states, setStates] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);

  // Update states when country changes
  useEffect(() => {
    if (selectedCountry) {
      const stateList = getStates(selectedCountry);
      setStates(stateList);
      setSelectedState('');
      setCities([]);
      setSelectedCity('');
      onLocationChange({ country: selectedCountry, state: '', city: '', phone: phoneNumber });
    } else {
      setStates([]);
      setSelectedState('');
      setCities([]);
      setSelectedCity('');
      onLocationChange({ country: '', state: '', city: '', phone: phoneNumber });
    }
  }, [selectedCountry]);

  // Update cities when state changes
  useEffect(() => {
    if (selectedState && selectedCountry) {
      const cityList = getCities(selectedCountry, selectedState);
      setCities(cityList);
      setSelectedCity('');
      onLocationChange({ country: selectedCountry, state: selectedState, city: '', phone: phoneNumber });
    } else if (selectedCountry) {
      setCities([]);
      setSelectedCity('');
      onLocationChange({ country: selectedCountry, state: '', city: '', phone: phoneNumber });
    }
  }, [selectedState, selectedCountry]);

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCountry(e.target.value);
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value);
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = e.target.value;
    setSelectedCity(city);
    onLocationChange({ country: selectedCountry, state: selectedState, city, phone: phoneNumber });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
  };

  return (
    <div className="space-y-6">
      {/* Phone Number Input */}
      <div>
        <label className="block text-gray-300 mb-2 font-medium">Phone Number (with country code)</label>
        <div className="flex">
          <div className="flex items-center w-full">
            <span className="bg-cyber-black border border-neon-cyan/30 px-3 py-3 text-neon-cyan font-medium">
              {selectedCountry ? getCountryCode(selectedCountry) : 'Code'}
            </span>
            <input
              type="tel"
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="Enter your phone number"
              className="flex-1 bg-cyber-black border border-neon-cyan/30 rounded-r-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:cyber-glow transition-all duration-300"
            />
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Country Selector */}
        <div>
          <label className="block text-gray-300 mb-2 font-medium">Country</label>
          <select
            value={selectedCountry}
            onChange={handleCountryChange}
            className="w-full bg-cyber-black border border-neon-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:cyber-glow transition-all duration-300"
          >
            <option value="">Select Country</option>
            {getCountries().map((country) => (
              <option key={country} value={country}>
                {country} ({getCountryCode(country)})
              </option>
            ))}
          </select>
        </div>

        {/* State Selector */}
        <div>
          <label className="block text-gray-300 mb-2 font-medium">State/Region</label>
          <select
            value={selectedState}
            onChange={handleStateChange}
            disabled={!selectedCountry}
            className="w-full bg-cyber-black border border-neon-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:cyber-glow disabled:opacity-50 transition-all duration-300"
          >
            <option value="">Select State/Region</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* City Selector */}
        <div>
          <label className="block text-gray-300 mb-2 font-medium">City</label>
          <select
            value={selectedCity}
            onChange={handleCityChange}
            disabled={!selectedState}
            className="w-full bg-cyber-black border border-neon-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:cyber-glow disabled:opacity-50 transition-all duration-300"
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Display selected location */}
      {(selectedCountry || selectedState || selectedCity) && (
        <div className="mt-4 p-4 bg-cyber-black/50 rounded-lg border border-neon-cyan/30 transition-all duration-300">
          <p className="text-gray-300 flex items-center">
            <span className="mr-2">📍</span>
            <span className="font-medium">Selected Location:</span>
            <span className="text-neon-cyan font-medium ml-2">
              {selectedCountry} {selectedCountry && `(${getCountryCode(selectedCountry)})`}
              {selectedState && `, ${selectedState}`}
              {selectedCity && `, ${selectedCity}`}`
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;