import React from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ServiceAreaCity } from '../types';

interface CaliforniaMapProps {
  selectedCityName: string;
  onSelectCity: (cityName: string) => void;
}

export const CaliforniaMap: React.FC<CaliforniaMapProps> = ({
  selectedCityName,
  onSelectCity,
}) => {
  const { t } = useLanguage();
  const activeCity: ServiceAreaCity =
    t.serviceAreas.find((c) => c.name === selectedCityName) ||
    t.serviceAreas[0];

  return (
    <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-xs flex flex-col justify-between h-full w-full min-h-[420px] lg:min-h-[480px]">
      <div className="relative flex-1 min-h-[320px] bg-[#B3DBEC] flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 460 400"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full max-h-[440px]"
          role="img"
          aria-label="Interactive map of Ordenana's Cleaning Services California coverage areas"
        >
          {/* Pacific Ocean Backdrop */}
          <rect width="460" height="400" fill="#B3DBEC" />

        {/* Surrounding Landmass (Nevada / Oregon / Arizona / Mexico) */}
        <path
          d="M 55 0 L 460 0 L 460 400 L 295 400 L 272 374 L 222 332 L 154 275 L 116 218 L 106 164 L 82 104 L 58 38 Z"
          fill="#EFECE0"
        />

        {/* California Highlighted State Polygon */}
        <path
          d="M 58 24 L 194 24 L 194 128 L 326 266 L 348 316 L 336 376 L 284 374 L 265 344 L 228 316 L 166 286 L 138 244 L 122 204 L 108 166 L 86 112 L 62 56 Z"
          fill="#E2EAD7"
          stroke="#C5D4B8"
          strokeWidth="1.5"
        />

        {/* Forest & Park Regions */}
        <path
          d="M 185 88 C 210 80, 240 94, 250 116 C 232 128, 200 124, 185 106 Z"
          fill="#CBE2C3"
          opacity="0.85"
        />
        <path
          d="M 225 148 C 258 142, 290 165, 296 196 C 272 206, 238 192, 224 170 Z"
          fill="#CBE2C3"
          opacity="0.85"
        />
        <path
          d="M 282 232 C 308 228, 330 250, 326 276 C 306 282, 286 268, 282 246 Z"
          fill="#CBE2C3"
          opacity="0.75"
        />

        {/* San Francisco Bay Inlet */}
        <path
          d="M 106 162 C 118 158, 126 170, 130 184 C 122 188, 114 178, 106 162 Z"
          fill="#B3DBEC"
        />

        {/* Highways / Routes */}
        <path
          d="M 164 40 L 174 118 L 210 220 L 248 318 L 288 368"
          fill="none"
          stroke="#D7D5C4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 112 162 L 174 118"
          fill="none"
          stroke="#D7D5C4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 112 162 L 132 196 L 178 272 L 248 318 L 294 314"
          fill="none"
          stroke="#D7D5C4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Coastal Dotted Accent */}
        <path
          d="M 58 24 L 62 56 L 86 112 L 108 166 L 122 204 L 138 244 L 166 286 L 228 316 L 265 344 L 284 374"
          fill="none"
          stroke="#D96B52"
          strokeWidth="1.6"
          strokeDasharray="3 4"
          opacity="0.75"
        />

        {/* State Borders */}
        <path
          d="M 194 24 L 194 128 L 326 266"
          fill="none"
          stroke="#A8B5A0"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />

        {/* Geographic Labels */}
        <text
          x="336"
          y="74"
          fill="#7D887A"
          fontSize="11"
          fontWeight="600"
          letterSpacing="0.16em"
        >
          NEVADA
        </text>
        <text
          x="184"
          y="258"
          fill="#6C7A69"
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.18em"
        >
          CALIFORNIA
        </text>
        <text
          x="294"
          y="264"
          fill="#5C8263"
          fontSize="9"
          fontWeight="500"
          textAnchor="middle"
        >
          Death Valley
        </text>
        <text
          x="294"
          y="275"
          fill="#5C8263"
          fontSize="9"
          fontWeight="500"
          textAnchor="middle"
        >
          National Park
        </text>

        {/* Fresno Reference Dot */}
        <circle cx="208" cy="218" r="2.8" fill="#FFFFFF" stroke="#6B786D" strokeWidth="1.4" />
        <text x="215" y="221" fill="#4E5B52" fontSize="10" fontWeight="500">
          Fresno
        </text>

        {/* Interactive Service Area City Pins */}
        {t.serviceAreas.map((city) => {
          const isSelected = city.name === activeCity.name;
          const dx = city.labelOffset?.dx ?? 10;
          const dy = city.labelOffset?.dy ?? 4;

          return (
            <g
              key={city.id}
              onClick={() => onSelectCity(city.name)}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label={`Select ${city.name} service area`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCity(city.name);
                }
              }}
            >
              {isSelected && (
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="13"
                  fill="#0095CE"
                  opacity="0.22"
                />
              )}
              <circle
                cx={city.x}
                cy={city.y}
                r={isSelected ? '6.5' : '4.5'}
                fill={isSelected ? '#00477E' : '#FFFFFF'}
                stroke={isSelected ? '#FFFFFF' : '#00477E'}
                strokeWidth="2"
              />
              <text
                x={city.x + dx}
                y={city.y + dy}
                fill={isSelected ? '#00477E' : '#263846'}
                fontSize={isSelected ? '12' : '11'}
                fontWeight={isSelected ? '700' : '600'}
              >
                {city.name}
              </text>
            </g>
          );
        })}
        </svg>
      </div>

      {/* Interactive Selected City Coverage Bar */}
      <div className="bg-white border-t border-slate-200/80 px-5 py-4 flex items-start sm:items-center gap-2.5">
        <MapPin
          className="w-4 h-4 text-[#0095CE] shrink-0 mt-0.5 sm:mt-0"
          aria-hidden="true"
        />
        <div className="text-xs sm:text-sm text-[#4F6D82] leading-snug">
          <span className="font-bold text-[#00477E]">{activeCity.name}</span>
          <span className="mx-1.5 text-slate-300">·</span>
          <span>{activeCity.coverageNote}</span>
        </div>
      </div>
    </div>
  );
};
