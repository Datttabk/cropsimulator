import React from 'react';

export const SandySoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
);
export const LoamSoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-700" viewBox="0 0 20 20" fill="currentColor">
         <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM6 10a4 4 0 014-4h.01a4 4 0 110 8H10A4 4 0 016 10z" />
    </svg>
);
export const ClaySoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-stone-500" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" />
    </svg>
);
export const RedSoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" />
    </svg>
);
export const BlackSoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-800" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" />
    </svg>
);
export const LateriteSoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-700" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" />
    </svg>
);
export const AlluvialSoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-800" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" />
    </svg>
);
export const CoastalSoilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
);
export const RainfedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l-1-2-1 2m4 0l-1-2-1 2" />
    </svg>
);
export const WellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
);
export const CanalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
);
export const DripIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4m16 0a8 8 0 01-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8zM12 20v-4m0-4V8" />
    </svg>
);

export const SOIL_TYPES = [
    { id: 'red', name: 'Red', icon: <RedSoilIcon /> },
    { id: 'black', name: 'Black', icon: <BlackSoilIcon /> },
    { id: 'laterite', name: 'Laterite', icon: <LateriteSoilIcon /> },
    { id: 'alluvial', name: 'Alluvial', icon: <AlluvialSoilIcon /> },
    { id: 'coastal', name: 'Coastal', icon: <CoastalSoilIcon /> },
    { id: 'sandy', name: 'Sandy', icon: <SandySoilIcon /> },
    { id: 'loam', name: 'Loam', icon: <LoamSoilIcon /> },
    { id: 'clay', name: 'Clay', icon: <ClaySoilIcon /> },
];

export const WATER_SOURCES = [
    { id: 'rainfed', name: 'Rainfed', icon: <RainfedIcon /> },
    { id: 'well', name: 'Well', icon: <WellIcon /> },
    { id: 'canal', name: 'Canal', icon: <CanalIcon /> },
    { id: 'drip', name: 'Drip', icon: <DripIcon /> },
];

export const FARMING_GOALS = [
    { id: 'yield', name: 'Maximize Yield' },
    { id: 'cost', name: 'Minimize Cost' },
    { id: 'low-risk', name: 'Low Risk' },
    { id: 'organic', name: 'Organic' },
];

export const LABOR_OPTIONS = [
    { id: 'low', name: 'Low' },
    { id: 'medium', name: 'Medium' },
    { id: 'high', name: 'High' },
];

export const LAST_CROP_OPTIONS = [
    'None', 'Rice', 'Wheat', 'Maize', 'Sugarcane', 'Cotton', 'Soybean', 'Potato', 'Tomato', 'Other'
];

export const KARNATAKA_DISTRICTS = [
    "Bagalkot", "Ballari (Bellary)", "Belagavi (Belgaum)", "Bengaluru Rural", "Bengaluru Urban",
    "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru (Chikmagalur)", "Chitradurga",
    "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi (Gulbarga)",
    "Kodagu (Coorg)", "Kolar", "Koppal", "Mandya", "Mysuru (Mysore)", "Raichur", "Ramanagara",
    "Shivamogga (Shimoga)", "Tumakuru (Tumkur)", "Udupi", "Uttara Kannada", "Vijayanagara",
    "Vijayapura (Bijapur)", "Yadgir"
];

export const WIZARD_STEPS = [
    'Location', 'Field Details', 'Water', 'Crop History & Goals', 'Budget & Resources', 'Generate'
];