/* ---------- základ ---------- */
/* ikony: Lucide 1.96.0 (lucide.dev, licence ISC) */
const IK = {
 "voda": "<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\"/><path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\"/><path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\"/>",
 "zvire": "<circle cx=\"11\" cy=\"4\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><circle cx=\"20\" cy=\"16\" r=\"2\"/><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z\"/>",
 "hra": "<circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 2v4\"/><path d=\"m6.8 15-3.5 2\"/><path d=\"m20.7 7-3.5 2\"/><path d=\"M6.8 9 3.3 7\"/><path d=\"m20.7 17-3.5-2\"/><path d=\"m9 22 3-8 3 8\"/><path d=\"M8 22h8\"/><path d=\"M18 18.7a9 9 0 1 0-12 0\"/>",
 "dobro": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/>",
 "misto": "<path d=\"M10 18v-7\"/><path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>",
 "vyhled": "<path d=\"M10 10h4\"/><path d=\"M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3\"/><path d=\"M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z\"/><path d=\"M22 16H2\"/><path d=\"M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z\"/><path d=\"M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3\"/>",
 "konec": "<path d=\"M12 13v8\"/><path d=\"M12 3v3\"/><path d=\"M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z\"/>",
 "vlastni": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>",
 "zricenina": "<path d=\"M10 5V3\"/><path d=\"M14 5V3\"/><path d=\"M15 21v-3a3 3 0 0 0-6 0v3\"/><path d=\"M18 3v8\"/><path d=\"M18 5H6\"/><path d=\"M22 11H2\"/><path d=\"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9\"/><path d=\"M6 3v8\"/>",
 "pivovar": "<path d=\"M17 11h1a3 3 0 0 1 0 6h-1\"/><path d=\"M9 12v6\"/><path d=\"M13 12v6\"/><path d=\"M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5\"/><path d=\"M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/>"
};
const UI = {
 "hledat": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>",
 "filtr": "<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>",
 "ja": "<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\"/><line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
 "nahoda": "<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>",
 "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
 "zalozka": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/>",
 "fajfka": "<path d=\"M20 6 9 17l-5-5\"/>",
 "navigace": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/>",
 "poslat": "<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>",
 "vylet": "<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>",
 "auto": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>",
 "pesky": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>",
 "cas": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>",
 "den": "<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M8 13h.01\"/><path d=\"M12 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M8 17h.01\"/><path d=\"M12 17h.01\"/><path d=\"M16 17h.01\"/>",
 "deti": "<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"/><path d=\"M15 12h.01\"/><path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"/><path d=\"M9 12h.01\"/>",
 "dest": "<path d=\"M12 13v7a2 2 0 0 0 4 0\"/><path d=\"M12 2v2\"/><path d=\"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z\"/>",
 "mapa": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>",
 "seznam": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/><path d=\"M14 4h7\"/><path d=\"M14 9h7\"/><path d=\"M14 15h7\"/><path d=\"M14 20h7\"/>",
 "zavri": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
 "dal": "<path d=\"m9 18 6-6-6-6\"/>",
 "upravit": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>",
 "smaz": "<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>",
 "jidlo": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\"/>",
 "wc": "<path d=\"M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18\"/><path d=\"M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8\"/>",
 "hriste": "<path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\"/><rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\"/>",
 "pramen": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\"/>",
 "koupani": "<path d=\"M19 5a2 2 0 0 0-2 2v11\"/><path d=\"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M7 13h10\"/><path d=\"M7 9h10\"/><path d=\"M9 5a2 2 0 0 0-2 2v11\"/>",
 "parkoviste": "<path d=\"M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>",
 "vstup": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>",
 "zdarma": "<path d=\"M12 7v14\"/><path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/><path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/><rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>",
 "otevreno": "<path d=\"M10 21H2\"/><path d=\"M10 3H7a2 2 0 0 0-2 2v16\"/><path d=\"M14 12h.01\"/><path d=\"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z\"/><path d=\"M22 21h-3\"/>",
 "kapky": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>",
 "slunce": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>",
 "zapad": "<path d=\"M12 9V3\"/><path d=\"m15 6-3 3-3-3\"/><path d=\"M16 17a4 4 0 0 0-8 0\"/><path d=\"m19.07 9.93-1.41 1.41\"/><path d=\"M2 17h2\"/><path d=\"M20 17h2\"/><path d=\"M22 21H2\"/><path d=\"m4.93 9.93 1.41 1.41\"/>",
 "foto": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>",
 "vzkaz": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>",
 "znovu": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
 "rodina": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>",
 "kocar": "<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"/><path d=\"M15 12h.01\"/><path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"/><path d=\"M9 12h.01\"/>",
 "vzdalenost": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
 "strom": "<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0\"/><path d=\"M7 16v6\"/><path d=\"M13 19v3\"/><path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\"/>",
 "vyhled": "<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\"/>",
 "trasa": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>",
 "dobro": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>",
 "nebyli": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>",
 "okno": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>",
 "ulozit": "<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>",
 "pohar": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"/><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"/><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"/>",
 "bod": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
 "zvon": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>",
 "cil": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>",
 "domu": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>"
};
const ik = k => `<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[k]}</svg>`;
const ui = k => `<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UI[k]}</svg>`;
document.querySelectorAll("[data-i]").forEach(e => e.outerHTML = ui(e.dataset.i));
const ZAVRI = `<button class="zavri" aria-label="Zavřít" onclick="zavri()">${ui("zavri")}</button>`;
const DRUH = {vlastni:"Naše místo", dobro:"Dobrodružství", zvire:"Za zvířaty", voda:"U vody", hra:"Pro hravé", misto:"Místo s příběhem", vyhled:"Výhled", konec:"Kde končí silnice", zricenina:"Zřícenina", pivovar:"Pivovar"};
const druh = b => b.vlastni || b.komunita ? "vlastni" : b.tema !== "zazitek" ? b.tema : /b/.test(b.znaky) ? "dobro" : /a/.test(b.znaky) ? "zvire" : /v/.test(b.znaky) ? "voda" : /d/.test(b.znaky) ? "hra" : "misto";
const zn = (b, t = "") => `<span class="zn z-${druh(b)} ${t}">${ik(druh(b))}</span>`;
const MES = ["","ledna","února","března","dubna","května","června","července","srpna","září","října","listopadu","prosince"];
const MESL = ["","lednu","únoru","březnu","dubnu","květnu","červnu","červenci","srpnu","září","říjnu","listopadu","prosinci"];
const MESD = ["","leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"];
const cas = m => { m = Math.round(m); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? " " + m % 60 + " min" : ""}`; };
const kmt = k => k < 1 ? `${Math.max(50, Math.round(k * 20) * 50)} m` : `${(k < 10 ? k.toFixed(1) : Math.round(k)).toString().replace(".", ",")} km`;
const vzd = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return 6371 * Math.hypot(x, y); };
const bez = s => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const jd = k => { try { return JSON.parse(ls.get(k) || "null"); } catch (e) { return null; } };
let hlT; function hlas(t){ let h = $(".hlaska"); if (!h){ h = document.createElement("div"); h.className = "hlaska"; h.setAttribute("role", "status"); document.body.append(h); } h.textContent = t; h.hidden = false; clearTimeout(hlT); hlT = setTimeout(() => h.hidden = true, 2600); }

/* ---------- domov ---------- */
const MESTA = [["České Budějovice",48.9745,14.4743,"Českých Budějovic"],["Prachatice",49.0128,14.0003,"Prachatic"],["Český Krumlov",48.8127,14.3175,"Českého Krumlova"],["Tábor",49.4144,14.6578,"Tábora"],["Písek",49.3088,14.1475,"Písku"],["Strakonice",49.2614,13.9024,"Strakonic"],["Jindřichův Hradec",49.144,15.003,"Jindřichova Hradce"],["Vimperk",49.0586,13.774,"Vimperka"],["Týn nad Vltavou",49.2234,14.4206,"Týna nad Vltavou"],["Třeboň",49.0036,14.7706,"Třeboně"],["Lipno nad Vltavou",48.6398,14.2289,"Lipna"],["Kaplice",48.7386,14.4963,"Kaplice"],["Ledeč nad Sázavou",49.6952,15.2778,"Ledče nad Sázavou"],["Kamenná Lhota",49.6439,15.2753,"Kamenné Lhoty"],["Klentnice",48.8447,16.6447,"Klentnice"],["Mikulov",48.8056,16.6378,"Mikulova"]];
let dom = jd("mk-dom") || MESTA[0];
const doma = b => vzd(dom[1], dom[2], b.lat, b.lon);
function poloha(cb, chyba){ if (!navigator.geolocation) return chyba();
  navigator.geolocation.getCurrentPosition(p => cb(p.coords.latitude, p.coords.longitude), chyba, {enableHighAccuracy:true, timeout:15000, maximumAge:120000}); }

/* ---------- moje (jen v telefonu) ---------- */
let MOJE = jd("mk-moje") || {chci:[], byli:{}, vylety:[]};
let RK = ls.get("mk-rodina") || "", rT;
MOJE.z = MOJE.z || {}; MOJE.vz = MOJE.vz || {}; MOJE.vlastni = MOJE.vlastni || []; [...MOJE.chci, ...Object.keys(MOJE.byli)].forEach(i => MOJE.z[i] = MOJE.z[i] || 1);
const kV = v => (v.p ? "p" : "a") + v.kdy + v.ids.join("+").slice(0, 60);
const uloz = (...ids) => { const t = Date.now(); ids.forEach(i => MOJE.z[i] = t); ls.set("mk-moje", JSON.stringify(MOJE)); if (RK){ clearTimeout(rT); rT = setTimeout(() => sync().catch(() => 0), 1500); } };
function balik(){ const o = {m:{}, v:{}}; for (const [i, t] of Object.entries(MOJE.z)) o.m[i] = {t, s: stav(i), ...(MOJE.byli[i] || {})};
  MOJE.vylety.forEach(v => { const k = kV(v); o.v[k] = {t: MOJE.vz[k] || 1, v}; }); MOJE.vlastni.forEach(w => { o.v["w:" + w.id] = {t: MOJE.vz["w:" + w.id] || 1, w}; }); for (const [k, t] of Object.entries(MOJE.vz)) if (!o.v[k]) o.v[k] = {t, v: null}; return o; }
function rozbal(d){ const m = Object.entries(d.m || {}).sort((a, b) => a[1].t - b[1].t); MOJE = {chci:[], byli:{}, vylety:[], z:{}, vz:{}, vlastni:[]};
  m.forEach(([i, x]) => { MOJE.z[i] = x.t; if (x.s === "chci") MOJE.chci.push(i); if (x.s === "byl") MOJE.byli[i] = {kdy: String(x.kdy || ""), ...(x.p ? {p: String(x.p)} : {}), ...([-1, 0, 1, 2].includes(x.h) ? {h: x.h} : {})}; });
  Object.entries(d.v || {}).sort((a, b) => b[1].t - a[1].t).forEach(([k, x]) => { MOJE.vz[k] = x.t; if (x.w && isFinite(x.w.lat) && isFinite(x.w.lon)) MOJE.vlastni.push(cisteV(x.w)); if (x.v && Array.isArray(x.v.ids) && Array.isArray(x.v.bod)) MOJE.vylety.push(x.v); }); ls.set("mk-moje", JSON.stringify(MOJE)); }
async function sync(kod = RK){ const pred = JSON.stringify(MOJE.z) + JSON.stringify(MOJE.vz); const r = await fetch(API + "/api/rodina", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({kod, data: balik()})}); const j = await r.json(); if (j.chyba) throw new Error(j.chyba);
  const novyK = RK !== j.kod; RK = j.kod; ls.set("mk-rodina", RK); if (novyK) Object.entries(MOJE.byli).forEach(([i, x]) => { if (x.h >= 0) nazor(i, x.h); }); if (pred !== JSON.stringify(MOJE.z) + JSON.stringify(MOJE.vz)) return sync();
  if (document.activeElement && document.activeElement.id === "b-pozn") return j; rozbal(j.data); spojV(); if (MISTA.length) kresli(); if ($("#v-moje").classList.contains("on")) moje(); return j; }
/* „Nezajímá nás“ platí jen v tomhle telefonu */
const NEZ = new Set(jd("mk-nez") || []);
function nezajem(id, ano){ ano ? NEZ.add(id) : NEZ.delete(id); if (ano && MOJE.chci.includes(id)) prepniChci(id); ls.set("mk-nez", JSON.stringify([...NEZ])); }
/* „Stálo vám to za to?“ : odpověď je u místa v Byli jsme, na server jde bez jména; co neodešlo, počká */
const ODP = ["Spíš ne", "Ušlo to", "Určitě"];
let KLIC = ls.get("mk-hlas"); if (!KLIC){ KLIC = [...crypto.getRandomValues(new Uint8Array(24))].map(x => (x % 36).toString(36)).join(""); ls.set("mk-hlas", KLIC); }
let FRONTA = jd("mk-fronta") || {}, odesilam = false;
function nazor(id, o){ FRONTA[id] = o; ls.set("mk-fronta", JSON.stringify(FRONTA)); posliN(); }
async function posliN(){ if (odesilam) return; odesilam = true; try { for (const id of Object.keys(FRONTA)){ const o = FRONTA[id], r = await fetch(API + "/api/nazor", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({klic: KLIC, kod: RK, misto: id, odpoved: o})}); if (!r.ok && r.status !== 400) break; if (FRONTA[id] === o) delete FRONTA[id]; ls.set("mk-fronta", JSON.stringify(FRONTA)); } } catch (e) {} odesilam = false; }
const stav = id => MOJE.byli[id] ? "byl" : MOJE.chci.includes(id) ? "chci" : "";
function prepniChci(id){ if (NEZ.delete(id)) ls.set("mk-nez", JSON.stringify([...NEZ])); MOJE.chci = MOJE.chci.includes(id) ? MOJE.chci.filter(x => x !== id) : [...MOJE.chci, id]; uloz(id); }
function prepniByli(id){ if (MOJE.byli[id]){ if (MOJE.byli[id].h >= 0) nazor(id, null); delete MOJE.byli[id]; } else { MOJE.byli[id] = {kdy: new Date().toLocaleDateString("sv")}; MOJE.chci = MOJE.chci.filter(x => x !== id); } uloz(id); }

/* ---------- vlastní místa ---------- */
let HOST = {};   // soukromá místa z výletu, který poslal někdo jiný (neukládají se, dokud je člověk nepřidá)
const hostuj = w => { if (w.id && isFinite(w.lat) && isFinite(w.lon) && !ID[w.id]){ HOST[w.id] = {...w, foto:"", tema:"zazitek", minut:45, cizi:1}; spojV(); } };
const proPlan = () => ({vlastni: [...MOJE.vlastni, ...Object.values(HOST).filter(h => !MOJE.vlastni.some(w => w.id === h.id))].map(w => ({id: w.id, lat: w.lat, lon: w.lon, znaky: w.znaky})), chci: MOJE.chci});
const cisteV = w => ({id: String(w.id).replace(/[^a-z0-9]/g, "").slice(0, 14), nazev: String(w.nazev || "Naše místo").slice(0, 80), popis: String(w.popis || "").slice(0, 600), lat: +w.lat, lon: +w.lon, znaky: String(w.znaky || "").replace(/[^dkrvaf]/g, "").slice(0, 6), ...(/^[0-9a-f]{12}$/.test(w.foto || "") ? {foto: w.foto} : {})});
function spojV(){ MISTA = [...MISTA.filter(b => !b.vlastni), ...MOJE.vlastni.map(w => ({...w, foto: w.foto ? w.foto + ".jpg" : "", tema:"zazitek", vlastni:1, minut:45}))]; ID = {...HOST, ...Object.fromEntries(MISTA.map(b => [b.id, b]))}; }
let vMapa, vBod = null, vZn = "", vFoto = "", vVsem = false, vNeni = "", vNahrava = null;
let VZKAZY = {}, PRIS = jd("mk-prispevky") || [];
/* fotka se zmenší už v telefonu (ušetří data) a tím se z ní ztratí i poloha */
async function zmensi(f){ try { const i = await createImageBitmap(f, {imageOrientation:"from-image"}), k = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    return await new Promise((a, n) => c.toBlob(b => b ? a(b) : n(), "image/jpeg", .82)); } catch (e) { return f; } }
const polFoto = () => `<div><span class="t0">Fotka</span><label class="foto-volba" id="ff-l"><span id="ff-t">${ui("foto")}${vFoto ? "Vyměnit fotku" : "Vyfotit nebo vybrat fotku"}</span><input type="file" accept="image/*" id="ff"></label><img id="ff-n" alt="" ${vFoto ? `src="${API}/foto/${vFoto}_n.jpg"` : "hidden"} style="margin-top:8px;max-height:170px;border-radius:10px"></div>`;
let vFn = 0;
function fotoZije(){ const muj = ++vFn; $("#ff").onchange = e => { const f = e.target.files[0]; if (!f) return; $("#ff-t").textContent = "Nahrávám fotku…"; vNahrava = (async () => { try { const d = new FormData(); d.append("foto", await zmensi(f), "foto.jpg"); const j = await (await fetch(API + "/api/fotka", {method:"POST", body:d})).json(); if (j.chyba) throw new Error(j.chyba); if (muj !== vFn) return; vFoto = j.foto; if ($("#ff-n")){ $("#ff-n").src = `${API}/foto/${vFoto}_n.jpg`; $("#ff-n").hidden = false; $("#ff-t").textContent = "Vyměnit fotku"; } }
    catch (x) { if (muj === vFn && $("#ff-t")) $("#ff-t").textContent = x.message === "Failed to fetch" ? "Fotku se nepodařilo nahrát, zkus to se signálem." : x.message; } })(); }; }
const polJmeno = () => `<div><label class="t" for="w-j">Přezdívka, nemusí být</label><input type="text" id="w-j" maxlength="30" autocomplete="nickname" value="${esc(ls.get("mk-jmeno") || "")}"></div><input type="text" id="w-web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">`;
async function posliP(d){ const jm = $("#w-j").value.trim(); ls.set("mk-jmeno", jm); const j = await (await fetch(API + "/api/prispevek", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({...d, jmeno: jm, foto: vFoto, web: $("#w-web").value})})).json(); if (j.chyba) throw new Error(j.chyba); if (j.id){ PRIS = [{id: j.id, autor: j.autor}, ...PRIS].slice(0, 60); ls.set("mk-prispevky", JSON.stringify(PRIS)); } }
const chybaS = e => e.message === "Failed to fetch" ? "Bez signálu to neodejde, zkus to znovu později." : e.message;
const blizko = (a, b) => MISTA.filter(m => !m.vlastni).map(m => [m, vzd(a, b, m.lat, m.lon) * 1000]).filter(x => x[1] <= 100).sort((x, y) => x[1] - y[1])[0];
function vzkazF(id){ const b = ID[id]; vFoto = ""; vNahrava = null; otevrene = "";
  $("#sheet-in").innerHTML = `<div class="hor">${ZAVRI}</div><div class="tel"><div><div class="pozn">Vzkaz k místu</div><h2>${esc(b.nazev)}</h2></div>
    <div><label class="t" for="w-p">Jaké to tam bylo?</label><textarea id="w-p" maxlength="600" placeholder="Co stojí za to, na co si dát pozor, kde zaparkovat…"></textarea></div>${polFoto()}${polJmeno()}
    <button class="btn" id="w-ok">Poslat vzkaz</button><p class="chyba" id="w-s" role="status"></p><p class="pozn">Vzkaz uvidí všichni, jakmile ho schválíme. Nedávej sem cizí lidi ani nic soukromého.</p></div>`;
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0; fotoZije();
  $("#w-ok").onclick = async e => { const s = $("#w-s"); e.target.disabled = true; s.textContent = "Odesílám…"; try { await vNahrava; await posliP({typ:"vzkaz", cil:id, text: $("#w-p").value.trim()}); misto(id); hlas("Děkujeme, vzkaz čeká na schválení."); } catch (x) { s.textContent = chybaS(x); e.target.disabled = false; } };
}
const vzkazyH = b => { const v = VZKAZY[b.id] || []; return b.vlastni ? "" : `<div class="vzk"><span class="t0">Vzkazy od ostatních</span>${v.map(x => `<div class="vz">${x.foto ? `<img src="${API}/foto/${esc(x.foto)}.jpg" alt="" loading="lazy">` : ""}${x.text ? `<p>${esc(x.text)}</p>` : ""}<p class="pozn">${x.jmeno ? esc(x.jmeno) + ", " : ""}${new Date(x.den + "T12:00").toLocaleDateString("cs-CZ")} · <button class="mini" data-nahlas="${esc(x.id)}">Nahlásit</button></p></div>`).join("") || `<p class="pozn">Zatím nikdo nic nenapsal.</p>`}<button class="btn sek" id="b-vzkaz">${ui("vzkaz")}Přidat vzkaz nebo fotku</button></div>`; };
document.addEventListener("click", async e => { const n = e.target.closest("[data-nahlas]"); if (!n) return; if (!confirm("Nahlásit tenhle příspěvek jako nevhodný?")) return; try { await fetch(API + "/api/nahlasit", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({id: n.dataset.nahlas})}); hlas("Děkujeme, podíváme se na to."); } catch (x) { hlas("Teď to nejde odeslat."); } });
/* schvalování z odkazu v Telegramu; samotné otevření nic nemění */
async function schval(id, klic){ const api = async (p, d) => { const j = await (await fetch(API + p, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({id, klic, ...d})})).json(); if (j.chyba) throw new Error(j.chyba); return j; };
  try { const r = await api("/api/nahled", {}); otevrene = ""; const c = r.cil && ID[r.cil];
    $("#sheet-in").innerHTML = `<div class="hor">${ZAVRI}</div>${r.foto ? `<img class="hl" src="${API}/foto/${esc(r.foto)}.jpg" alt="">` : ""}<div class="tel"><div><div class="pozn">${r.typ === "misto" ? "Nové místo" : "Vzkaz k místu"}${r.jmeno ? ", od: " + esc(r.jmeno) : ""}</div><h2>${esc(r.typ === "misto" ? r.nazev : c ? c.nazev : "místo už v mapě není")}</h2></div>
      <p class="popis">${esc(r.text) || "Bez textu."}</p>${r.typ === "misto" ? `<div id="w-mapa" style="height:220px;border-radius:18px"></div>` : ""}<p><b>${{ceka:"Čeká na schválení", ano:"Je zveřejněno", ne:"Je zahozeno"}[r.stav]}</b>${r.nahlaseno ? `, nahlášeno ${r.nahlaseno}×` : ""}</p>
      <div class="dve"><button class="btn" id="x-ano">Zveřejnit</button><button class="btn sek" id="x-ne">Zahodit</button></div><p class="pozn" id="w-s" role="status">Rozhodnutí můžeš kdykoli změnit přes stejný odkaz.</p></div>`; $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0;
    if (r.typ === "misto"){ if (vMapa) vMapa.remove(); vMapa = L.map("w-mapa", {layers:[podklady().osm], scrollWheelZoom:false}).setView([r.lat, r.lon], 15); L.circleMarker([r.lat, r.lon], {radius:10, color:"#fff", weight:3, fillColor:"#7a3f98", fillOpacity:1}).addTo(vMapa); setTimeout(() => vMapa.invalidateSize(), 60); }
    const rozh = async ano => { $("#w-s").textContent = "Ukládám…"; try { await api("/api/rozhodni", {ano}); await nactiM(); zavri(); hlas(ano ? "Zveřejněno." : "Zahozeno, nikdo to neuvidí."); } catch (x) { $("#w-s").textContent = chybaS(x); } }; $("#x-ano").onclick = () => rozh(true); $("#x-ne").onclick = () => rozh(false);
  } catch (x) { hlas(chybaS(x)); } }
async function nactiM(){ const r = await fetch(API + "/api/mista"); if (!r.ok) throw new Error("Místa se nepodařilo načíst."); const a = await r.json(); MISTA = a.mista; VZKAZY = a.vzkazy || {}; spojV(); kresli(); }
async function mojeP(smaz){ const e = $("#moje-p"); if (!e || !PRIS.length) return; try { const j = await (await fetch(API + "/api/moje", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({moje: PRIS, smaz})})).json();
    if (smaz){ PRIS = PRIS.filter(x => x.id !== smaz); ls.set("mk-prispevky", JSON.stringify(PRIS)); nactiM().catch(() => 0); } if (!$("#moje-p")) return;
    $("#moje-p").innerHTML = j.moje.length ? `<h2 style="margin-bottom:12px">Co jsme poslali ostatním</h2><ul class="rady">${j.moje.map(x => `<li class="akce"><h3>${esc(x.typ === "misto" ? x.nazev : "Vzkaz: " + (ID[x.cil] ? ID[x.cil].nazev : ""))}</h3><p class="pozn">${{ceka:"Čeká na schválení", ano:"Vidí to všichni", ne:"Nezveřejněno"}[x.stav]}</p><div class="radek"><button class="btn sek" data-smazp="${esc(x.id)}">Smazat</button></div></li>`).join("")}</ul>` : ""; $("#moje-p").onclick = q => { const b = q.target.closest("[data-smazp]"); if (b && confirm("Smazat to i ostatním?")) mojeP(b.dataset.smazp); }; } catch (x) {} }
function pridejV(lat, lon, w){
  otevrene = ""; vFoto = w && w.foto ? String(w.foto).slice(0, 12) : ""; vVsem = false; vNeni = ""; vNahrava = null; vBod = w ? [w.lat, w.lon] : lat ? [lat, lon] : null; vZn = w ? w.znaky : "d"; const M2 = {d:"malé děti", k:"kočárek", r:"déšť", v:"voda", a:"zvířata", f:"zdarma"};
  $("#sheet-in").innerHTML = `<div class="hor">${ZAVRI}</div><div class="tel"><h2>${w ? "Upravit místo" : "Přidat naše místo"}</h2>
    <div><label class="t" for="w-n">Jak se jmenuje</label><input type="text" id="w-n" maxlength="80" value="${w ? esc(w.nazev) : ""}" placeholder="třeba Boulder u řeky"></div>
    <div><span class="t0">Kde to je</span><div id="w-mapa" style="height:220px;border-radius:18px;overflow:hidden"></div><div class="radek" style="margin-top:8px"><button class="btn sek" id="w-ja">Jsem na místě</button><span class="pozn">nebo klepni do mapy</span></div></div>
    <div><span class="t0">Hodí se pro</span><div class="radek" id="w-z">${Object.entries(M2).map(([k, n]) => `<button class="chip ${vZn.includes(k) ? "on" : ""}" aria-pressed="${vZn.includes(k)}" data-z="${k}">${n}</button>`).join("")}</div></div>
    <div><label class="t" for="w-p">Poznámka</label><textarea id="w-p" maxlength="600" placeholder="Co se tam dá dělat, kde zaparkovat…">${w ? esc(w.popis) : ""}</textarea></div>${polFoto()}
    ${w ? "" : `<div><span class="t0">Kdo ho uvidí</span><div class="radek" id="w-kdo"><button class="chip on" data-k="0" aria-pressed="true">Jen my</button><button class="chip" data-k="1" aria-pressed="false">Všichni</button></div></div><div id="w-jm" hidden>${polJmeno()}</div>`}
    <div class="varuj" id="w-bl" hidden></div><p class="pozn" id="w-inf"></p></div><div class="pata sloup"><p class="chyba" id="w-s" role="status"></p><button class="btn" id="w-ok">Uložit místo</button></div>`;
  const inf = () => { $("#w-inf").textContent = vVsem ? "Místo se ostatním ukáže, jakmile ho schválíme. Nedávej sem cizí lidi ani nic soukromého." : `Uvidíte ho jen vy${RK ? " a všichni s vaším rodinným kódem" : " v tomhle telefonu"}. Plánovač výletů dostane jen jeho polohu, bez názvu, a neuloží si ji.${vFoto ? "" : " Fotka se uloží na náš server pod tajným názvem."}`; $("#w-ok").textContent = vVsem ? "Poslat všem" : "Uložit místo"; }; inf(); fotoZije();
  if (!w) $("#w-kdo").onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; vVsem = b.dataset.k === "1"; document.querySelectorAll("#w-kdo .chip").forEach(c => { const o = c === b; c.classList.toggle("on", o); c.setAttribute("aria-pressed", o); }); $("#w-jm").hidden = !vVsem; inf(); };
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0;
  if (vMapa) vMapa.remove(); vMapa = L.map("w-mapa", {layers:[podklady().osm], scrollWheelZoom:false}).setView(vBod || [dom[1], dom[2]], vBod ? 16 : 13); let pin; const dej = (a, b) => { vBod = [a, b]; if (pin) pin.setLatLng(vBod); else pin = L.circleMarker(vBod, {radius:10, color:"#fff", weight:3, fillColor:"#7a3f98", fillOpacity:1}).addTo(vMapa); };
  if (vBod) dej(...vBod); vMapa.on("click", e => dej(e.latlng.lat, e.latlng.lng)); setTimeout(() => vMapa.invalidateSize(), 60);
  $("#w-ja").onclick = () => poloha((a, b) => { dej(a, b); vMapa.setView(vBod, 17); }, () => { $("#w-s").textContent = "Polohu se nepodařilo zjistit, klepni do mapy."; });
  $("#w-z").onclick = e => { const b = e.target.closest("[data-z]"); if (!b) return; const k = b.dataset.z, je = vZn.includes(k); vZn = je ? vZn.replace(k, "") : vZn + k; b.classList.toggle("on", !je); b.setAttribute("aria-pressed", !je); };
  $("#w-ok").onclick = async () => { $("#w-s").textContent = ""; const n = $("#w-n").value.trim(); if (!n) return $("#w-s").textContent = "Napiš, jak se místo jmenuje."; if (!vBod) return $("#w-s").textContent = "Klepni do mapy, kde to je.";
    const bl = !w && blizko(...vBod); if (bl && vNeni !== bl[0].id){ const m = bl[0], e = $("#w-bl"); e.hidden = false; e.innerHTML = `Asi ${Math.max(10, Math.round(bl[1] / 10) * 10)} metrů odtud už v mapě je <b>${esc(m.nazev)}</b>. Myslíš tohle?<div class="radek" style="margin-top:10px"><button class="btn sek" id="bl-ano">Ano, přidat k němu</button><button class="btn sek" id="bl-ne">Ne, je to jiné</button></div>`;
      $("#bl-ano").onclick = () => { const t = [n, $("#w-p").value.trim()].filter(Boolean).join(". "), f = vFoto; if ($("#w-j").value.trim()) ls.set("mk-jmeno", $("#w-j").value.trim()); vzkazF(m.id); $("#w-p").value = t; if (f){ vFoto = f; $("#ff-n").src = `${API}/foto/${f}_n.jpg`; $("#ff-n").hidden = false; } }; $("#bl-ne").onclick = () => { vNeni = m.id; e.hidden = true; $("#w-ok").click(); }; e.scrollIntoView({block:"center"}); return; }
    $("#w-ok").disabled = true; $("#w-s").textContent = vNahrava ? "Dokončuju fotku…" : ""; await vNahrava;
    if (vVsem){ try { $("#w-s").textContent = "Odesílám…"; await posliP({typ:"misto", nazev:n, text: $("#w-p").value.trim(), lat: vBod[0], lon: vBod[1], znaky: vZn}); zavri(); hlas("Děkujeme, místo čeká na schválení."); if ($("#v-moje").classList.contains("on")) moje(); } catch (q) { $("#w-s").textContent = chybaS(q); $("#w-ok").disabled = false; } return; }
    const x = cisteV({foto: vFoto, id: w ? w.id : "u" + Math.random().toString(36).slice(2, 12), nazev: n, popis: $("#w-p").value.trim(), lat: +vBod[0].toFixed(5), lon: +vBod[1].toFixed(5), znaky: vZn});
    MOJE.vlastni = [...MOJE.vlastni.filter(q => q.id !== x.id), x]; MOJE.vz["w:" + x.id] = Date.now(); uloz(); spojV(); kresli(); if ($("#v-moje").classList.contains("on")) moje(); else M.setView([x.lat, x.lon], 15); misto(x.id); hlas("Místo je uložené."); };
}
function smazV(id){ if (!confirm("Smazat tohle místo?")) return; MOJE.vlastni = MOJE.vlastni.filter(q => q.id !== id); MOJE.vz["w:" + id] = Date.now(); uloz(); spojV(); if (kotva === id) kotva = null; stavVyletu(); zavri(); kresli(); if ($("#v-moje").classList.contains("on")) moje(); }

/* ---------- přepínání ---------- */
function ukaz(v){
  document.querySelectorAll(".view").forEach(e => e.classList.toggle("on", e.id === "v-" + v));
  document.querySelectorAll("#nav button").forEach(b => { const o = b.dataset.v === v; b.classList.toggle("on", o); o ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  if (v === "zazitky") setTimeout(() => { M.invalidateSize(); rail(); }, 40);
  if (v === "vylet") dny();
  if (v === "moje") moje();
  if (v === "akce") tipy();
  if (v === "mapa") return ukaz("zazitky");
  if (v === "vyhledy") podzal("porovnej");
}
$("#nav").onclick = e => { const b = e.target.closest("button"); if (b) ukaz(b.dataset.v); };
function podzal(p){ document.querySelectorAll("#v-vyhledy [data-p]").forEach(b => b.classList.toggle("on", b.dataset.p === p));
  document.querySelectorAll("#v-vyhledy .pod").forEach(e => e.hidden = e.id !== "p-" + p);
  if (p === "porovnej") dvojice(); if (p === "zebricek") zebricek(); if (p === "pridat") setTimeout(() => mini.invalidateSize(), 50); }
$("#v-vyhledy .zaloz").onclick = e => { const b = e.target.closest("[data-p]"); if (b) podzal(b.dataset.p); };

/* ---------- mapa zážitků ---------- */
let MISTA = [], ID = {}, M, shluky, znac = {}, F = new Set(jd("mk-f") || ["ted"]), VR = new Set(["zazitek"]), hledam = "";
const mesic = () => new Date().getMonth() + 1;
const vSez = (b, m = mesic()) => !b.sez || (b.sez[0] <= m && m <= b.sez[1]);
const iso = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("sv"); };
const SVATKY = ["01-01","05-01","05-08","07-05","07-06","09-28","10-28","11-17","12-24","12-25","12-26"];
/* true / false podle ověřeného provozu, null = nevíme */
function otevreno(b, d = iso()){ const p = b.prov; if (!p) return null;
  if ((p.zav || []).some(([a, z]) => a <= d && d <= z)) return false; if ((p.mim || []).some(([a, z]) => a <= d && d <= z)) return true;
  if ((p.vik || []).some(([a, z]) => a <= d && d <= z)) return [0, 6].includes(new Date(d + "T12:00").getDay()); if (p.jen && !p.jen.some(([a, z]) => a <= d && d <= z)) return false;
  const m = +d.slice(5, 7); if (p.mes && !(p.mes[0] <= m && m <= p.mes[1])) return false;
  if (p.dny && !p.dny.includes((new Date(d + "T12:00").getDay() + 6) % 7) && !(p.sv && SVATKY.includes(d.slice(5)))) return false; return true; }
function priste(b){ for (let i = 1; i < 45; i++) if (otevreno(b, iso(i))) return iso(i); return ""; }
const denD = d => new Date(d + "T12:00").toLocaleDateString("cs-CZ", {weekday:"long", day:"numeric", month:"numeric"});
const jde = (b, d = iso()) => vSez(b, +d.slice(5, 7)) && otevreno(b, d) !== false;
const venku = b => /f/.test(b.znaky) && !/[ro]/.test(b.znaky);
const FIL = {
  vyber:["Stojí za cestu", b => b.vyber === 3],  ted:["Jde dnes", b => jde(b)], venku:["Venku a zdarma", b => venku(b)], deti:["S malými dětmi", b => /d/.test(b.znaky)], dest:["Za deště", b => /r/.test(b.znaky)], zvire:["Zvířata", b => /a/.test(b.znaky)],
  voda:["U vody", b => /v/.test(b.znaky)], zdarma:["Zdarma", b => /f/.test(b.znaky)], kocar:["S kočárkem", b => /k/.test(b.znaky)], dobro:["Dobrodružné", b => /b/.test(b.znaky)],
  trasa:["Pěší trasy", b => !!b.km], hodina:["Do hodiny", b => b.minut <= 60], nebyli:["Kde jsme nebyli", b => !MOJE.byli[b.id]]
};
const VRSTVY = {vyhled:"Výhledy", konec:"Konce silnic", zricenina:"Zříceniny", pivovar:"Pivovary"};
const FIK = {vyber:"pohar", ted:"den", venku:"strom", deti:"deti", dest:"dest", zvire:"zvire", voda:"voda", zdarma:"vstup", kocar:"kocar", dobro:"dobro", trasa:"trasa", hodina:"cas", nebyli:"nebyli"};
const obl = k => UI[k] ? ui(k) : ik(k);
const cipF = k => `<button class="chip ${F.has(k) ? "on" : ""}" aria-pressed="${F.has(k)}" data-f="${k}">${obl(FIK[k])}${FIL[k][0]}</button>`;
const cipL = k => `<button class="chip ${VR.has(k) ? "on" : ""}" aria-pressed="${VR.has(k)}" data-l="${k}">${ik(k)}${VRSTVY[k]}</button>`;
const cipS = k => `<button class="chip ${SL.has(k) ? "on" : ""}" aria-pressed="${SL.has(k)}" data-sl="${k}">${ui(k)}${SLU[k][0]}</button>`;
const RYCHLE = ["ted", "vyber", "venku", "deti", "dest", "zvire", "voda"];
function cipy(){ const a = document.activeElement, kam = a && a.closest("#filtry, #fil-panel") ? (a.closest("#filtry") ? "#filtry " : "#fil-panel ") + kde(a) : "", n = F.size + VR.size - 1 + SL.size, c = $("#filtry").scrollLeft;
  $("#filtry").innerHTML = `<button class="chip fil" id="fil-vse" aria-haspopup="dialog">${ui("filtr")}Filtry${n ? `<b aria-label="zapnuto ${n}">${n}</b>` : ""}</button>` + RYCHLE.map(cipF).join("") + [...F].filter(k => !RYCHLE.includes(k) && FIL[k]).map(cipF).join("") + [...VR].filter(k => VRSTVY[k]).map(cipL).join("") + [...SL].map(cipS).join("");
  $("#filtry").scrollLeft = c; if ($("#fil-panel") && $("#sheet").classList.contains("on")) filtryP(); if (kam && !/ $/.test(kam) && $(kam)) $(kam).focus({preventScroll:true}); }
/* všechny filtry a vrstvy pohromadě */
function filtryP(){ const t = $("#fil-panel") ? $("#sheet-in").scrollTop : 0, S = (n, L, f, p = "") => `<div><span class="t0">${n}</span><div class="radek">${L.map(f).join("")}</div>${p ? `<p class="pozn" style="margin-top:8px">${p}</p>` : ""}</div>`; otevrene = "";
  $("#sheet-in").innerHTML = `<div class="hor">${ZAVRI}</div><div class="tel" id="fil-panel"><h2>Co hledáte</h2>${S("Kvalita", ["vyber"], cipF, "Místa, kvůli kterým se vyplatí jet i dál. Je to náš výběr podle popisů, postupně ho doladí vaše odpovědi.")}${S("Kdy a za kolik", ["ted","hodina","zdarma","venku"], cipF, "Jde dnes znamená, že je sezona a nevíme o tom, že by bylo zavřeno. Ověřenou otevírací dobu najdeš v detailu.")}${S("S kým a za jakého počasí", ["deti","kocar","dest"], cipF)}${S("Co tam", ["voda","zvire","dobro","trasa","nebyli"], cipF)}${S("Přidat na mapu další místa", Object.keys(VRSTVY), cipL)}${S("Přidat na mapu služby", Object.keys(SLU), cipS, "Ukážou se po přiblížení mapy.")}</div><div class="pata"><button class="btn" id="fil-ok">${ted.length ? "Ukázat " + mist(ted.length) : "Nic nesedí, uber něco"}</button><button class="btn sek" id="fil-nic">Vymazat</button></div>`;
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = t; $("#fil-ok").onclick = zavri; $("#fil-nic").onclick = () => { F.clear(); SL.clear(); VR = new Set(["zazitek"]); ls.set("mk-f", "[]"); kresli(); cipy(); sluzby(); }; }
const kde = e => e && e.dataset ? (e.id === "fil-vse" ? "#fil-vse" : ["f","l","sl"].filter(k => e.dataset[k]).map(k => `[data-${k}="${e.dataset[k]}"]`)[0]) : "";
const mist = n => `${n} ${n === 1 ? "místo" : n > 1 && n < 5 ? "místa" : "míst"}`;
const klikF = e => { const b = e.target.closest(".chip"); if (!b) return; if (b.id === "fil-vse") return filtryP(); if (b.dataset.sl){ const k = b.dataset.sl; SL.has(k) ? SL.delete(k) : SL.add(k); cipy(); return sluzby(true); } if (!b.dataset.f && !b.dataset.l) return; const S = b.dataset.f ? F : VR, k = b.dataset.f || b.dataset.l;
  S.has(k) ? S.delete(k) : S.add(k); ls.set("mk-f", JSON.stringify([...F])); kresli(); cipy(); };
$("#filtry").onclick = klikF; $("#sheet").addEventListener("click", e => { if (e.target.closest("#fil-panel")) klikF(e); });
$("#hledej").oninput = e => { hledam = bez(e.target.value.trim()); $("#filtry").hidden = !!hledam; kresli(); };
function vyber(){ return MISTA.filter(b => hledam ? (bez(b.nazev + " " + (b.popis || "")).includes(hledam)) : VR.has(b.tema) && [...F].every(f => (b.tema === "zazitek" || f === "nebyli" || f === "ted") ? FIL[f][1](b) : f === "voda" || f === "hodina" ? true : false || !["deti","dest","zvire","zdarma","venku","kocar","dobro","trasa","vyber"].includes(f))); }
let ted = [];
function kresli(){
  ted = vyber(); shluky.clearLayers();
  shluky.addLayers(ted.map(b => znac[b.id] = L.marker([b.lat, b.lon], {title: b.nazev, alt: b.nazev, icon: L.divIcon({className:"", html: zn(b, stav(b.id)), iconSize:[36,36], iconAnchor:[18,18]})}).on("click", () => misto(b.id))));
  rail(); if (!$("#seznam").hidden || innerWidth >= 960) seznam();
}
const obr = b => b.foto2 ? `<img src="${API}/f/${b.foto2}_n.jpg" alt="" loading="lazy">` : b.foto ? `<img src="${API}/foto/${b.foto.replace(".jpg", "_n.jpg")}" alt="" loading="lazy">` : "";
const plocha = b => { const o = obr(b), s = stav(b.id), z = s ? `<span class="st ${s}">${ui(s === "byl" ? "fajfka" : "zalozka")}</span>` : ""; return o ? `<span class="o">${o}${z}</span>` : `<span class="o prz z-${druh(b)}">${ik(druh(b))}${z}</span>`; };
const meta = b => [`<span>${ui("bod")}${kmt(doma(b))}</span>`, `<span>${ui("cas")}${cas(b.minut || 40)}</span>`, b.km ? `<span>${ui("trasa")}${String(b.km).replace(".", ",")} km</span>` : "", !vSez(b) ? `<span class="chyba">až od ${MES[b.sez[0]]}</span>` : otevreno(b) === false ? `<span class="chyba">dnes zavřeno</span>` : ""].join("");
function rail(){
  const g = M.getBounds().pad(-.04), c = M.getCenter(), v = ted.filter(b => g.contains([b.lat, b.lon])).sort((a, b) => vzd(c.lat, c.lng, a.lat, a.lon) - vzd(c.lat, c.lng, b.lat, b.lon));
  const n = v.length; $("#pocet").textContent = n ? mist(n) + (hledam ? " bez filtrů" : "") : ted.length ? "Tady nic, posuň mapu" : hledam ? "Nic takového neznám" : "Nic nesedí, uber filtry";
  $("#karty").innerHTML = v.slice(0, 25).map(b => `<button class="karta" data-id="${b.id}">${plocha(b)}<span class="t"><h3>${esc(b.nazev)}</h3><span class="m">${meta(b)}</span></span></button>`).join("");
  $("#karty").scrollLeft = 0;
}
function seznam(){ const v = [...ted].sort((a, b) => doma(a) - doma(b));
  $("#rady").innerHTML = v.length ? `<li class="pozn" style="padding-bottom:4px">${mist(v.length)}${hledam ? " bez filtrů" : ""}, od nejbližšího. Vzdálenost vzdušnou čarou od ${esc(dom[3] || dom[0])}.</li>` + v.map(b => radek1(b)).join("") : `<li class="prazdne">Tomuhle výběru nic neodpovídá. Zkus vypnout některý filtr.</li>`; }
const radek1 = b => `<li><button class="rad" data-id="${b.id}">${plocha(b)}<span class="t"><h3>${esc(b.nazev)}</h3><span class="m">${meta(b)}</span></span></button></li>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) misto(b.dataset.id); });
$("#prepni").onclick = () => { const s = $("#seznam"); s.hidden = !s.hidden; prepniT(); if (!s.hidden) seznam(); };
function prepniT(){ $("#prepni").innerHTML = $("#seznam").hidden ? ui("seznam") + "Seznam" : ui("mapa") + "Mapa"; }
$("#pridat").onclick = () => { const c = M.getCenter(); pridejV(M.getZoom() >= 14 ? c.lat : 0, c.lng); };
$("#nahoda").onclick = () => { const v = ted.filter(b => !MOJE.byli[b.id] && !NEZ.has(b.id) && jde(b) && doma(b) < 60), w = v.length ? v : ted; if (!w.length) return hlas("Uber filtry, takhle není z čeho vybírat.");
  const b = w[Math.floor(Math.random() * w.length)]; M.setView([b.lat, b.lon], 13); misto(b.id); };
$("#tady").onclick = () => poloha((a, b) => { M.setView([a, b], 12); if (!M.ja) M.ja = L.circleMarker([a, b], {radius:8, color:"#fff", weight:3, fillColor:"#1f63b0", fillOpacity:1}).addTo(M); else M.ja.setLatLng([a, b]); }, () => hlas("Polohu se nepodařilo zjistit."));

/* ---------- hřiště, záchody, jídlo, voda (OpenStreetMap) ---------- */
const SLU = {
  hriste:["Hřiště", "Hřiště"], wc:["Záchody", "Veřejný záchod"], jidlo:["Jídlo", "Jídlo"], pramen:["Pitná voda a studánky", "Voda"], koupani:["Koupání", "Koupání"]};
let SL = new Set(), slV, slT, slN = 0;
const dobaCz = s => ({"24/7":"nonstop"})[s] || String(s).replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off|closed|sunrise|sunset)\b/g, x => ({Mo:"Po",Tu:"Út",We:"St",Th:"Čt",Fr:"Pá",Sa:"So",Su:"Ne",PH:"svátky",off:"zavřeno",closed:"zavřeno",sunrise:"východ slunce",sunset:"západ slunce"})[x])
  .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, x => ({Jan:"leden",Feb:"únor",Mar:"březen",Apr:"duben",May:"květen",Jun:"červen",Jul:"červenec",Aug:"srpen",Sep:"září",Oct:"říjen",Nov:"listopad",Dec:"prosinec"})[x]);
const slPop = b => { const s = SLU[b.d], voda = b.d === "pramen" ? {ano:"Pitná voda", ne:"Pramen, voda není pitná"}[b.v] || "Studánka, o pitnosti nic nevíme" : s[1];
  return `<b>${esc(b.n || voda)}</b>${b.n ? `<br>${voda}` : ""}${b.o ? `<br>${esc(dobaCz(b.o))}` : ""}${b.p ? `<br>${b.p === "yes" ? "platí se" : "zdarma"}` : ""}<br><a target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=outdoor&routeType=foot_hiking&end=${b.lon},${b.lat}">Navigovat pěšky</a>`; };
function sluzby(rekni){ clearTimeout(slT); if (!slV) slV = L.layerGroup().addTo(M); if (!SL.size){ slN++; slV.clearLayers(); return; }
  if (M.getZoom() < 12){ slN++; slV.clearLayers(); if (rekni) hlas("Přibliž mapu, pak se to ukáže."); return; }
  slT = setTimeout(async () => { const c = ++slN, g = M.getBounds().pad(.1); try { const r = await fetch(`${API}/api/okoli?d=${[...SL].join(",")}&b=${[g.getSouth(), g.getWest(), g.getNorth(), g.getEast()].map(x => x.toFixed(4)).join(",")}`); const j = await r.json(); if (j.chyba) throw new Error(j.chyba); if (c !== slN) return;
      slV.clearLayers(); j.body.forEach(b => L.marker([b.lat, b.lon], {title: b.n || SLU[b.d][1], alt: b.n || SLU[b.d][1], zIndexOffset: -500, icon: L.divIcon({className:"", html:`<span class="slu">${ui(b.d)}</span>`, iconSize:[30,30], iconAnchor:[15,15]})}).bindPopup(slPop(b)).addTo(slV));
      if (rekni && !j.body.length) hlas("Tady v okolí nic takového v mapě není."); } catch (e) { if (c === slN) hlas(navigator.onLine ? "Tohle se teď nepodařilo načíst." : "Bez signálu to neukážu."); } }, rekni ? 0 : 350); }

/* ---------- počasí ---------- */
const PC = {};
async function pocasi(la, lo){ const k = la.toFixed(1) + "," + lo.toFixed(1) + new Date().toLocaleDateString("sv") + Math.floor(new Date().getHours() / 3); if (PC[k]) return PC[k];
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la.toFixed(3)}&longitude=${lo.toFixed(3)}&hourly=temperature_2m,precipitation&daily=sunset&forecast_days=7&timezone=Europe%2FPrague`); if (!r.ok) throw 0;
  const J = await r.json(), h = J.hourly, D = {}, ZP = Object.fromEntries(J.daily.time.map((t, i) => [t, J.daily.sunset[i].slice(11, 16)])); h.time.forEach((t, i) => { const d = t.slice(0, 10), x = +t.slice(11, 13), o = D[d] = D[d] || {a:[], b:[]}; if (x >= 8 && x < 12) o.a.push(i); if (x >= 12 && x < 18) o.b.push(i); });
  const f = I => I.length ? {t: Math.round(Math.max(...I.map(i => h.temperature_2m[i]))), mm: Math.round(I.reduce((s, i) => s + (h.precipitation[i] || 0), 0) * 10) / 10} : null;
  return PC[k] = {kdy: new Date().toLocaleTimeString("cs-CZ", {hour:"numeric", minute:"2-digit"}), dny: Object.entries(D).map(([d, o]) => ({d, a: f(o.a), b: f(o.b), z: ZP[d]}))}; }
const mm = v => String(v).replace(".", ",") + " mm";
const denN = (d, i) => i === 0 ? "Dnes" : i === 1 ? "Zítra" : new Date(d + "T12:00").toLocaleDateString("cs-CZ", {weekday:"long"}).replace(/^./, c => c.toUpperCase());

/* ---------- detail ---------- */
let otevrene = "";
/* rozdělaný výlet: jde do něj místo ještě přidat? */
const lzeDo = b => posl && !$("#vysledek").hidden && !posl.ids.includes(b.id) && posl.ids.length < (posl.p ? 8 : 7);
function misto(id){
  const b = ID[id]; if (!b) return hlas("Tohle místo už v mapě není.");
  if (b.id[0] === "f" && DATA.vyhledy.some(v => "f" + v.id === b.id)) return detail(b.id.slice(1));
  const o = b.okoli || {}, d = druh(b), s = stav(id), A = [];
  if (b.sez) A.push(["den", "Kdy", b.sez[0] === b.sez[1] ? MESD[b.sez[0]] : `${MESD[b.sez[0]]} až ${MESD[b.sez[1]]}` + (b.seo ? ", je to odhad" : "")]);
  if (b.prov) A.push(["cas", "Otevřeno", esc(b.prov.h) + ` (ověřeno 23. 12. 2026${/^https?:/.test(b.prov.u) ? `, <a href="${esc(b.prov.u)}" target="_blank" rel="noopener">zdroj</a>` : ""})`]);
  else if (b.oteviraci) A.push(["cas", "Otevřeno podle mapy", esc(dobaCz(b.oteviraci))]);
  const H = [/d/.test(b.znaky) && "malé děti", /k/.test(b.znaky) && "kočárek", /r/.test(b.znaky) && "déšť"].filter(Boolean); if (H.length) A.push(["deti", "Hodí se pro", H.join(", ")]);
  if (/o/.test(b.znaky)) A.push(["vstup", "Předem", "objednat nebo koupit vstupenku"]);
  const N = [["jidlo","Jídlo"],["hriste","Hřiště"],["wc","Záchod"],["park","Parkoviště"]].filter(([k]) => o[k]).map(([k, n]) => { const t = `${ui(k === "park" ? "parkoviste" : k)}<div><b>${o[k][0] ? esc(o[k][0]) : n}</b>${o[k][0] ? `<span>${n}</span>` : ""}</div><em>${kmt(o[k][1])}${SLU[k] ? ui("mapa") : ""}</em>`; return SLU[k] ? `<li class="kl"><button data-slu="${k}" data-d="${o[k][1]}" aria-label="${n} ukázat na mapě">${t}</button></li>` : `<li>${t}</li>`; });
  const u = (x, t) => /^https?:/.test(x || "") ? `<a href="${esc(x)}" target="_blank" rel="noopener">${t}</a>` : "";
  const hl = b.cizi ? "nase" : lzeDo(b) ? "dov" : "kolem", kolemT = "Naplánovat výlet";
  $("#sheet-in").innerHTML = `<div class="hor"><button class="kul" id="b-posli" aria-label="Poslat">${ui("poslat")}</button>${ZAVRI}</div>
    <div class="hero">${b.foto2 ? `<img class="hl" src="${API}/f/${b.foto2}.jpg" alt=""><div class="foto-p">Foto: ${esc(b.fa)}, ${esc(b.fl)}, ${u(b.fu, "Commons")}</div>` : (b.komunita || b.vlastni) && b.foto ? `<img class="hl" src="${API}/foto/${esc(b.foto)}" alt="">` : `<div class="pruh z-${d}">${ik(d)}</div>`}</div>
    <div class="tel"><div><div class="kat z-${d}">${ik(d)}${b.cizi ? "Soukromé místo z poslaného výletu" : b.vlastni ? "Naše místo" : b.komunita ? "Místo od vás" : DRUH[d]}${b.vyber === 3 ? `<span class="tip3">${ui("pohar")}Stojí za cestu</span>` : ""}</div><h2>${esc(b.nazev)}</h2></div>
    ${!vSez(b) ? `<div class="varuj">${b.seo ? `V tomhle období to asi nejde. Sezona začíná nejspíš v ${MESL[b.sez[0]]}, ověř si to.` : `Teď to nejde, začíná se v ${MESL[b.sez[0]]}.`}</div>` : ""}
    ${vSez(b) && otevreno(b) === false ? `<div class="varuj">Dnes je zavřeno.${priste(b) ? ` Nejdřív otevírá ${denD(priste(b))}` : ""}</div>` : ""}
    ${AKCE.filter(a => a.misto_id === b.id).map(a => [a, terminy(a)[0]]).filter(([, t]) => t).map(([a, t]) => `<div class="varuj" ><b>${esc(a.nazev)}</b><br>${kdyA(t)}</div>`).join("")}
    ${b.pribl ? `<div class="varuj">Bod na mapě je jen přibližný. Do navigace zadej radši název nebo adresu ze zdroje.</div>` : ""}
    <div class="fakta"><div><b>${cas(b.minut || 40)}</b>${b.km ? "zabere" : "na místě"}</div><div>${b.km ? `<b>${String(b.km).replace(".", ",")} km</b>pěšky` : `<b>${kmt(doma(b))}</b>od ${esc(dom[3] || dom[0])}`}</div>${/f/.test(b.znaky) ? `<div><b>Zdarma</b>${b.vlastni || b.komunita || b.cizi ? "vstup" : "nebo dobrovolné"}</div>` : ""}</div>
    <div class="dve" ${b.cizi ? "hidden" : ""}><button class="prep chci ${s === "chci" ? "on" : ""}" aria-pressed="${s === "chci"}" id="b-chci">${ui("zalozka")}Chceme tam</button><button class="prep ${s === "byl" ? "on" : ""}" aria-pressed="${s === "byl"}" id="b-byli">${ui("fajfka")}Byli jsme</button></div>
    ${s === "byl" && !b.vlastni ? (h => h === undefined ? `<div class="otazka" role="group" aria-label="Stálo vám to za to?"><b>Stálo vám to za to?</b><div class="seg">${[2, 1, 0].map(o => `<button data-od="${o}">${ODP[o]}</button>`).join("")}</div><p class="pozn">Odešleme to bez jména, pomůže to vybírat tipy ostatním. <button class="mini" data-od="-1">Přeskočit</button></p></div>` : `<p class="pozn">${h < 0 ? "Bez odpovědi, jestli to stálo za to." : `Stálo to za to? <b>${ODP[h]}</b>${id in FRONTA ? ", čeká na odeslání" : ""}.`} <button class="mini" data-od="x">${h < 0 ? "Odpovědět" : "Změnit"}</button></p>`)(MOJE.byli[id].h) : ""}
    ${NEZ.has(id) ? `<div class="varuj">V tipech a plánovači vám ho nenabízíme. <button class="mini" id="b-nez">Vrátit</button></div>` : ""}
    ${b.ohlas ? `<p class="pozn">Z ${b.ohlas[0] + b.ohlas[1] + b.ohlas[2]} odpovědí po návštěvě: ${b.ohlas[0]}× určitě, ${b.ohlas[1]}× ušlo to, ${b.ohlas[2]}× spíš ne.</p>` : ""}
    ${b.popis ? `<p class="popis">${esc(b.popis)}</p>` : ""}
    ${s === "byl" ? `<div><label class="t" for="b-pozn">Naše poznámka</label><textarea id="b-pozn" maxlength="500" placeholder="Co se líbilo, co příště vzít s sebou…">${esc(MOJE.byli[id].p || "")}</textarea><p class="pozn">${RK ? "Uvidí ji každý s vaším rodinným kódem." : "Uloží se jen v tomhle telefonu."}</p></div>` : ""}
    ${A.length ? `<ul class="info">${A.map(([i, a, c]) => `<li>${ui(i)}<div><span>${a}</span><b>${c}</b></div></li>`).join("")}</ul>` : ""}
    ${N.length ? `<div><span class="t0">Nejblíž odtud</span><ul class="info">${N.join("")}</ul></div>` : ""}
    <div><span class="t0">Počasí tady</span><div class="dny" id="d-poc"><span class="pozn">Načítám…</span></div><p class="pozn" id="d-pocz" style="margin-top:6px"></p></div>
    ${b.vlastni ? `<div class="radek"><button class="btn txt" id="b-upr">${ui("upravit")}Upravit</button><button class="btn txt nebez" id="b-smaz">${ui("smaz")}Smazat</button></div>` : ""}${hl !== "kolem" ? `<button class="btn sek" id="b-kolem">${ui("vylet")}Postavit nový výlet kolem</button>` : ""}
    ${!s && !b.vlastni && !b.cizi && !NEZ.has(id) ? `<button class="btn txt" id="b-nez" style="align-self:center">${ui("nebyli")}Nezajímá nás</button>` : ""}
    ${b.cizi ? "" : vzkazyH(b)}
    ${b.komunita ? `<p class="pozn">Místo přidal někdo z vás${b.jmeno ? ` (${esc(b.jmeno)})` : ""}, ${new Date(b.den + "T12:00").toLocaleDateString("cs-CZ")}. <button class="mini" data-nahlas="${esc(b.id)}">Nahlásit</button></p>` : ""}<p class="pozn" ${b.vlastni || b.komunita || b.cizi ? "hidden" : ""}>${b.blog ? `Zdroj: ${u(b.blog_url, esc(b.blog))}, převyprávěno vlastními slovy. ` : ""}${[u(b.web, "Web místa"), u(b.wiki, "Wikipedie"), b.telefon ? `<a href="tel:${esc(b.telefon.replace(/ /g, ""))}">${esc(b.telefon)}</a>` : "", u(`https://mapy.com/fnc/v1/showmap?mapset=outdoor&center=${b.lon},${b.lat}&zoom=16&marker=true`, "Turistická mapa")].filter(Boolean).join(" · ")}. V terénu to neověřil nikdo z nás, otevírací dobu si před cestou zkontroluj.</p></div>
    <div class="pata">${hl === "nase" ? `<button class="btn" id="b-nase">${ui("zalozka")}Uložit k našim</button>` : hl === "dov" ? `<button class="btn" id="b-dov">${ui("plus")}Přidat do výletu</button>` : `<button class="btn" id="b-kolem">${ui("vylet")}${kolemT}</button>`}<a class="btn sek" target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=${pesky ? "outdoor&routeType=foot_hiking" : "traffic&routeType=car_fast_traffic"}&end=${b.lon},${b.lat}">${ui("navigace")}Navigovat</a></div>`;
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0; history.replaceState(null, "", "#m=" + encodeURIComponent(id));
  $("#sheet-in").querySelectorAll("[data-slu]").forEach(e => e.onclick = () => { zavri(); ukaz("zazitky"); $("#seznam").hidden = innerWidth < 960; prepniT(); SL.add(e.dataset.slu); cipy(); const d = +e.dataset.d; M.setView([b.lat, b.lon], d < .12 ? 17 : d < .3 ? 16 : d < .6 ? 15 : d < 1.2 ? 14 : d < 2.5 ? 13 : 12); sluzby(); });
  if ($("#b-vzkaz")) $("#b-vzkaz").onclick = () => vzkazF(id);
  const zn2 = () => { const t = $("#sheet-in").scrollTop, f = document.activeElement && document.activeElement.id; misto(id); $("#sheet-in").scrollTop = t; if (f && $("#" + f)) $("#" + f).focus({preventScroll:true}); kresli(); if ($("#v-moje").classList.contains("on")) moje(); };
  $("#b-chci").onclick = () => { prepniChci(id); zn2(); }; $("#b-byli").onclick = () => { prepniByli(id); zn2(); };
  $("#sheet-in").querySelectorAll("[data-od]").forEach(e => e.onclick = () => { const o = e.dataset.od, m = MOJE.byli[id], bylo = m.h; if (o === "x") delete m.h; else m.h = +o; uloz(id); if (+o >= 0) nazor(id, +o); else if (bylo >= 0) nazor(id, null); zn2(); if (+o >= 0) hlas("Díky, zapsáno."); });
  if ($("#b-nez")) $("#b-nez").onclick = () => { const ano = !NEZ.has(id); nezajem(id, ano); zn2(); hlas(ano ? "Nebudeme ho nabízet. Na mapě zůstane." : "Zase ho budeme nabízet."); };
  if ($("#b-pozn")) $("#b-pozn").oninput = e => { MOJE.byli[id].p = e.target.value; uloz(id); };
  if ($("#b-dov")) $("#b-dov").onclick = async () => { zavri(); ukaz("vylet"); await trasa([...posl.ids, id], posl.bod, posl.p); };
  if ($("#b-nase")) $("#b-nase").onclick = () => { MOJE.vlastni = [...MOJE.vlastni, cisteV({...b, foto: ""})]; MOJE.vz["w:" + id] = Date.now(); delete HOST[id]; uloz(); spojV(); kresli(); misto(id); hlas("Místo je uložené."); };
  $("#b-posli").onclick = () => b.vlastni || b.cizi ? posli(b.nazev, "#w=" + encodeURIComponent(JSON.stringify(cisteV({...b, foto: (b.foto || "").slice(0, 12)})))) : posli(b.nazev, "#m=" + encodeURIComponent(id)); if (b.vlastni){ $("#b-upr").onclick = () => pridejV(0, 0, cisteV({...b, foto: (b.foto || "").slice(0, 12)})); $("#b-smaz").onclick = () => smazV(id); }
  $("#b-kolem").onclick = () => { zavri(); kotva = id; if (!vyb.includes("zazitek")) vyb = ["zazitek", ...vyb].slice(0, 3); zadani(true); ukaz("vylet"); stavVyletu(); $("#v-vylet").scrollTop = 0; };
  otevrene = id; pocasi(b.lat, b.lon).then(p => { if (otevrene !== id) return; $("#d-poc").innerHTML = p.dny.slice(0, 5).map((x, i) => `<div class="den dva"><b>${denN(x.d, i)}</b>${[["dop.", x.a], ["odp.", x.b]].filter(q => q[1]).map(([n, q]) => `<i>${n}</i><i>${q.t}°</i><i class="${q.mm >= 1 ? "mokro" : ""}">${mm(q.mm)}</i>`).join("")}</div>`).join(""); $("#d-pocz").textContent = `Srážky v milimetrech, Open-Meteo, staženo v ${p.kdy}.`; }).catch(() => { if (otevrene !== id || !$("#d-poc")) return; $("#d-poc").innerHTML = `<span class="pozn">Předpověď se teď nepodařilo načíst.</span>`; });
}
function zavri(){ $("#sheet").classList.remove("on"); if (/^#m=/.test(location.hash)) history.replaceState(null, "", location.pathname); }
$("#sheet").onclick = e => { if (e.target.id === "sheet") zavri(); }; addEventListener("keydown", e => { if (e.key === "Escape") zavri(); });
async function posli(t, h){ const url = location.origin + location.pathname + h; try { if (navigator.share) return await navigator.share({title: t, text: t, url}); } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); hlas("Odkaz je zkopírovaný."); } catch (e) { prompt("Zkopíruj odkaz:", url); } }

/* ---------- výlet ---------- */
const TEM = {zazitek:"Zážitky", vyhled:"Výhledy", konec:"Kde končí silnice", zricenina:"Zříceniny", pivovar:"Pivovary"};
let vyb = ["zazitek"], hod = 5, kotva = null, videno = [], posl = null, mapa2, vr2, denI = 0, malé = jd("mk-deti") ?? true, mokro = false, pesky = jd("mk-pesky") ?? false;
$("#temata").innerHTML = Object.entries(TEM).map(([k, n]) => `<button type="button" class="tema" data-t="${k}">${k === "zazitek" ? `<span class="zn z-dobro">${ik("dobro")}</span>` : `<span class="zn z-${k}">${ik(k)}</span>`}${n}</button>`).join("");
$("#odkud").innerHTML = MESTA.map((m, i) => `<option value="${i}">${m[0]}</option>`).join("") + `<option value="gps">Moje poloha</option>`;
function stavVyletu(){
  $("#jak").innerHTML = `<button type="button" class="${pesky ? "" : "on"}" data-j="0" aria-pressed="${!pesky}">${ui("auto")}Autem</button><button type="button" class="${pesky ? "on" : ""}" data-j="1" aria-pressed="${pesky}">${ui("pesky")}Pěšky</button>`; const HO = pesky ? [1,2,3,5] : [3,5,8]; if (!HO.includes(hod)) hod = pesky ? 2 : 5;
  document.querySelectorAll(".tema").forEach(x => { const o = vyb.includes(x.dataset.t); x.classList.toggle("on", o); x.setAttribute("aria-pressed", o); });
  $("#hodiny").innerHTML = HO.map(h => `<button type="button" class="${h === hod ? "on" : ""}" aria-pressed="${h === hod}" data-h="${h}">${h < 8 ? h + " h" : "celý den"}</button>`).join("");
  $("#omez").innerHTML = `<button type="button" class="chip ${malé ? "on" : ""}" data-o="deti" aria-pressed="${malé}">${ui("deti")}S malými dětmi</button><button type="button" class="chip ${mokro ? "on" : ""}" data-o="dest" aria-pressed="${mokro}">${ui("dest")}Pod střechou</button>`;
  if (kotva && !ID[kotva]) kotva = null; $("#kotva").hidden = !kotva; if (kotva) $("#kotva").innerHTML = `${zn(ID[kotva])}<b>${esc(ID[kotva].nazev)}</b><button aria-label="Zrušit místo" id="k-pryc">${ui("zavri")}</button>`, $("#k-pryc").onclick = () => { kotva = null; stavVyletu(); };
  $("#sestav").disabled = !vyb.length; const i = MESTA.findIndex(m => m[0] === dom[0]); $("#odkud").value = i < 0 ? "gps" : i;
}
const zmena = () => { videno = []; stavVyletu(); };
$("#temata").onclick = e => { const b = e.target.closest(".tema"); if (!b) return; const t = b.dataset.t; if (vyb.includes(t)) vyb = vyb.filter(x => x !== t); else { if (vyb.length >= 3) return hlas("Stačí tři. Nejdřív jedno zruš."); vyb.push(t); } zmena(); };
$("#jak").onclick = e => { const b = e.target.closest("button"); if (b){ pesky = b.dataset.j === "1"; ls.set("mk-pesky", pesky); zmena(); } };
$("#hodiny").onclick = e => { const b = e.target.closest("button"); if (b){ hod = +b.dataset.h; zmena(); } };
$("#omez").onclick = e => { const b = e.target.closest(".chip"); if (!b) return; if (b.dataset.o === "deti"){ malé = !malé; ls.set("mk-deti", malé); } else mokro = !mokro; zmena(); };
$("#odkud").onchange = e => { const v = e.target.value; const hot = m => { dom = m; ls.set("mk-dom", JSON.stringify(m)); $("#odkud-t").textContent = ""; zmena(); dny(true); M.setView([m[1], m[2]], 11); kresli(); if ($("#v-akce").classList.contains("on")) tipy(); };
  if (v !== "gps") return hot(MESTA[+v]); $("#odkud-t").textContent = "Zjišťuji polohu…"; poloha((a, b) => hot(["Moje poloha", a, b, "tebe"]), () => { $("#odkud-t").textContent = "Polohu se nepodařilo zjistit, vyber město."; stavVyletu(); if ($("#v-akce").classList.contains("on")){ hlas("Polohu se nepodařilo zjistit, vyber město."); tipy(); } }); };
async function dny(){ const box = $("#dny"); const kr = p => { box.innerHTML = p.map((x, i) => `<button type="button" class="den ${i === denI ? "on" : ""}" data-i="${i}" data-d="${x.d}"><b>${denN(x.d, i)}</b>${x.a ? (q => `<strong>${Math.max(x.a.t, x.b.t)}°</strong><span class="${q >= 1 ? "mokro" : ""}">${ui(q >= 1 ? "kapky" : "slunce")}${mm(q)}</span>`)(Math.round((x.a.mm + x.b.mm) * 10) / 10) : ""}</button>`).join("");
    const x = p[denI], s = x && x.a ? x.a.mm + x.b.mm : 0; $("#dny-t").textContent = x && x.a ? `Dopoledne ${x.a.t}°, ${mm(x.a.mm)}. Odpoledne ${x.b.t}°, ${mm(x.b.mm)}.${s >= 2 && !mokro ? " Mokro, zvaž volbu Pod střechou." : ""}` : ""; };
  const pr = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return {d: d.toLocaleDateString("sv")}; });
  if (!box.children.length) kr(pr); box.onclick = e => { const b = e.target.closest(".den"); if (b){ denI = +b.dataset.i; odj = ""; videno = []; dny(); } };
  try { const p = await pocasi(dom[1], dom[2]); kr(p.dny); $("#dny-z").textContent = `Předpověď pro ${dom[0]}, Open-Meteo, staženo v ${p.kdy}.`; } catch (e) { kr(pr); $("#dny-z").textContent = "Předpověď se nepodařilo načíst."; } }
/* po sestavení se zadání sbalí do jednoho řádku */
function zadani(on){ $("#v-zadani").hidden = !on; $("#v-shrn").hidden = on; if (!on && posl) $("#v-shrn p").textContent = `${posl.bod[0]}, ${posl.p ? "pěšky" : "autem"}, ${denN(iso(denI), denI).toLowerCase()}`; }
$("#v-uprav").onclick = () => { zadani(true); $("#v-vylet").scrollTop = 0; };
async function sestav(){
  const st = $("#v-stav"); st.textContent = ""; $("#sestav").disabled = $("#jiny").disabled = true; $("#sestav").textContent = "Skládám okruh…"; $("#jiny").textContent = "Skládám okruh…";
  const d = new Date(); d.setDate(d.getDate() + denI);
  try {
    const r = await fetch(API + "/api/vylet", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({lat: dom[1], lon: dom[2], temata: vyb, hodin: hod, bez: [...videno, ...Object.keys(MOJE.byli), ...NEZ], musi: kotva, mesic: d.getMonth() + 1, den: iso(denI), deti: malé, dest: mokro, pesky, ...proPlan()})}); const j = await r.json();
    if (j.chyba && videno.length){ videno = []; st.textContent = "Další nová místa v dosahu nejsou, příště začnu znovu od prvního návrhu."; return; }
    if (j.chyba) throw new Error(j.chyba); vylet(j); videno.push(...j.zastavky.map(z => z.id).filter(x => x !== kotva));
  } catch (e) { st.textContent = e.message === "Failed to fetch" ? (navigator.onLine ? "Server neodpovídá, zkus to za chvíli." : "Na plánování výletu je potřeba signál.") : e.message; $("#vysledek").hidden = true; zadani(true); $("#v-stav").scrollIntoView({block:"center"}); }
  finally { $("#sestav").disabled = $("#jiny").disabled = false; $("#sestav").textContent = "Sestavit výlet"; $("#jiny").innerHTML = ui("znovu") + "Jiný návrh"; }
}
$("#sestav").onclick = () => { videno = []; sestav(); }; $("#jiny").onclick = sestav;
async function trasa(ids, bod, p = pesky){ try { const r = await fetch(API + "/api/trasa", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({lat: bod[1], lon: bod[2], ids, pesky: p, deti: malé, vlastni: proPlan().vlastni})}); const j = await r.json(); if (j.chyba) throw new Error(j.chyba); vylet(j, bod); } catch (e) { $("#v-stav").textContent = e.message; } }
let odj = "", poslJ = null, drz = false;
const min = t => +t.slice(0, 2) * 60 + +t.slice(3, 5), hm = m => `${Math.floor(m / 60) % 24}:${String(Math.round(m) % 60).padStart(2, "0")}`;
const vychoziOdj = () => { const d = new Date(), m = Math.ceil((d.getHours() * 60 + d.getMinutes()) / 15) * 15; return denI === 0 && m >= 420 && m <= 1080 ? hm(m).padStart(5, "0") : "09:00"; };
function hodinky(){ if (!poslJ) return; const j = poslJ, L = document.querySelectorAll("#zast .kdy"); let t = min(odj || vychoziOdj()); const z = PZ[iso(denI)];
  L.forEach((e, i) => { if (i === 0){ e.textContent = "Odjezd v " + hm(t); return; } const s = j.zastavky[i - 1]; if (!s){ t += j.zpet; e.textContent = "Zpátky kolem " + hm(t); return; }
    t += s.jizda; const od = t; t += s.pobyt; const b = ID[s.id] || s, tma = z && !/r/.test(b.znaky || "") && b.tema !== "pivovar" && t > min(z) + 20; e.innerHTML = `${hm(od)} až ${hm(t)}${tma ? ` <span class="chyba">slunce zapadá v ${z}</span>` : ""}`; }); }
const PZ = {};
function vylet(j, bod = dom){ j.zastavky.forEach(z => { const w = ID[z.id]; if (!z.nazev && w){ z.nazev = w.nazev; z.popis = w.popis; } }); poslJ = j; if (!odj) odj = vychoziOdj(); $("#odjezd").value = odj; pocasi(bod[1], bod[2]).then(p => { p.dny.forEach(x => PZ[x.d] = x.z); hodinky(); }).catch(() => 0);
  posl = {ids: j.zastavky.map(z => z.id), bod, p: !!j.pesky}; $("#vysledek").hidden = false; $("#mapy").href = j.mapy; const n = j.zastavky.length, dV = new Date(); dV.setDate(dV.getDate() + denI); const mV = dV.getMonth() + 1;
  $("#souhrn").innerHTML = `<div><b>${cas(j.celkem)}</b>celkem</div><div><b>${cas(j.jizda)}</b>${j.pesky ? "chůze" : "za volantem"}</div>${j.pesky ? `<div><b>${String(j.km).replace(".", ",")} km</b>pěšky</div>` : ""}<div><b>${n}</b>${n === 1 ? "zastávka" : n < 5 ? "zastávky" : "zastávek"}</div>`;
  const domC = `<span class="c dom">${ui("domu")}</span>`;
  $("#zast").innerHTML = `<li>${domC}<div><p class="kdy"></p><h3>${esc(bod[0])}</h3></div></li>` + j.zastavky.map((z, i) => { const q = ID[z.id] || z, o = q.okoli || {}, ok = [o.jidlo && `Najíst se: ${o.jidlo[0] ? esc(o.jidlo[0]) + " " : ""}(${kmt(o.jidlo[1])})`, o.hriste && `hřiště ${kmt(o.hriste[1])}`].filter(Boolean).join(", ");
    return `<li><span class="c">${i + 1}</span><div><div class="zh"><div><p class="kdy"></p><h3><button data-id="${z.id}">${esc(z.nazev)}</button></h3><p class="pozn">${j.pesky ? `${kmt(z.metru / 1000)} pěšky, ${cas(z.jizda)}` : cas(z.jizda) + " jízdy"}, na místě ${cas(z.pobyt)}${z.chuze_km >= .3 ? `, od silnice ${kmt(z.chuze_km)} pěšky` : ""}</p></div>${plocha(q)}</div>${ID[z.id] && !vSez(ID[z.id], mV) ? `<p class="varuj" style="margin-top:8px">V tenhle den je nejspíš zavřeno, sezona začíná v ${MESL[ID[z.id].sez[0]]}.</p>` : ID[z.id] && otevreno(ID[z.id], iso(denI)) === false ? `<p class="varuj" style="margin-top:8px">V tenhle den je zavřeno.</p>` : ""}
    <div class="akc">${z.popis || ok ? `<details><summary class="mini">${ui("dal")}Co tam čeká</summary>${z.popis ? `<p>${esc(z.popis)}</p>` : ""}${ok ? `<p class="pozn" style="margin-top:6px">${ok}</p>` : ""}</details>` : ""}${n > 1 ? `<button class="mini" data-pryc="${z.id}" aria-label="Vynechat ${esc(z.nazev)}">${ui("zavri")}Vynechat</button>` : ""}</div></div></li>`; }).join("") + `<li>${domC}<div><p class="kdy"></p><h3>${esc(bod[0])}</h3><p class="pozn">${j.pesky ? `${kmt(j.zpet_m / 1000)} zpátky, ${cas(j.zpet)}` : cas(j.zpet) + " jízdy zpátky"}</p></div></li>`;
  hodinky(); $("#odjezd").oninput = e => { if (/^\d\d:\d\d$/.test(e.target.value)){ odj = e.target.value; hodinky(); } };
  $("#zast").onclick = e => { const b = e.target.closest("[data-pryc]"); if (b) drz = true, trasa(posl.ids.filter(x => x !== b.dataset.pryc), bod, !!j.pesky); };
  if (!mapa2){ mapa2 = L.map("v-mapa2", {layers:[podklady().osm], scrollWheelZoom:false}); vr2 = L.layerGroup().addTo(mapa2); } vr2.clearLayers();
  const s = [bod[1], bod[2]], b = [s, ...j.zastavky.map(z => [z.lat, z.lon])]; L.polyline(j.cara && j.cara.length > 1 ? j.cara : [...b, s], {color:"#e4552a", weight:5, opacity:.9}).addTo(vr2);
  const pin = (p, t, c) => L.marker(p, {icon: L.divIcon({className:"", html:`<div class="pin" style="${c}">${t}</div>`, iconSize:[30,30], iconAnchor:[15,15]})}).addTo(vr2); pin(s, ui("domu"), "background:#fff;color:#174b3a"); j.zastavky.forEach((z, i) => pin([z.lat, z.lon], i + 1, ""));
  mapa2.invalidateSize(); mapa2.fitBounds(b, {padding:[34,34]}); if (j.chybi && j.chybi.length) $("#v-stav").textContent = `Do tohohle času se nevešlo: ${j.chybi.join(", ")}.`; else $("#v-stav").textContent = "";
  zadani(false); if (!drz) $("#v-vylet").scrollTop = 0; drz = false; mapa2.invalidateSize(); mapa2.fitBounds(b, {padding:[34,34]});
}
const odkazV = p => (p.p ? "#p=" : "#t=") + [p.bod[1].toFixed(4), p.bod[2].toFixed(4), encodeURIComponent(p.bod[0]), ...p.ids.map(i => { const w = ID[i]; return w && (w.vlastni || w.cizi) ? encodeURIComponent(["~" + i, w.lat, w.lon, w.znaky, w.nazev].join("~")) : encodeURIComponent(i); })].join(",");
$("#posli-v").onclick = () => posl && posli("Výlet: " + posl.ids.map(i => ID[i] ? ID[i].nazev : "").filter(Boolean).join(", "), odkazV(posl));
$("#uloz-v").onclick = () => { if (!posl) return; const cizi = posl.ids.filter(i => HOST[i]).map(i => cisteV({...HOST[i], foto:"", popis:""})), v = {kdy: new Date().toLocaleDateString("cs-CZ"), ...posl, ...(cizi.length ? {cizi} : {})}; if (MOJE.vylety.some(x => kV(x) === kV(v))) return hlas("Tenhle výlet už uložený máš."); MOJE.vylety = [v, ...MOJE.vylety].slice(0, 20); MOJE.vz[kV(v)] = Date.now(); uloz(); hlas("Výlet je uložený v záložce Moje."); };

/* ---------- akce ---------- */
let AKCE = [], akF = "vse";
const terminy = a => { const d = iso(), h = new Date().getHours() * 60 + new Date().getMinutes(); return a.kdy.filter(t => { if (t.do < d) return false; if (t.do > d) return true; const m = [...t.cas.matchAll(/(\d{1,2}):(\d\d)/g)].pop(); return !m || /od/.test(t.cas) || +m[1] * 60 + +m[2] + (/–/.test(t.cas) ? 0 : 20) > h; }); };
const denA = d => d === iso() ? "dnes" : d === iso(1) ? "zítra" : denD(d);
const kdyA = t => `${t.od === t.do ? denA(t.od) : t.od <= iso() ? `do ${denD(t.do)}` : `${denD(t.od)} až ${denD(t.do)}`}, ${esc(t.cas)}${t.pozn ? `, ${esc(t.pozn)}` : ""}`;
function akce(){
  const v = AKCE.filter(a => akF === "vse" || (akF === "deti" ? /d/.test(a.znaky) : akF === "dest" ? /r/.test(a.znaky) : a.lat && vzd(dom[1], dom[2], a.lat, a.lon) < 20)), D = {}, dlouhe = [];
  v.forEach(a => { const T = terminy(a); if (!T.length) return; if (T.some(t => t.od !== t.do) || T.length > 4 && !["obloha","brusleniCK"].includes(a.id)) dlouhe.push([a, T]); else T.forEach(t => (D[t.od] = D[t.od] || []).push([a, t])); });
  const kar = (a, t, dal = "") => `<li class="akce"><h3>${esc(a.nazev)}</h3><p><b>${t}</b></p><p class="pozn">${esc(a.misto)}, ${esc(a.mesto)}${a.vstup ? `. Vstup: ${esc(a.vstup)}` : ""}</p><p>${esc(a.popis)}</p>${dal}<div class="radek"><a class="btn sek" href="${esc(a.url)}" target="_blank" rel="noopener">Stránka pořadatele</a>${a.lat ? `<a class="btn sek" target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=traffic&routeType=car_fast_traffic&end=${a.lon},${a.lat}">Navigovat</a>` : ""}</div></li>`;
  $("#akce-f").innerHTML = [["vse","Všechny"],["deti","Pro malé děti"],["dest","Pod střechou"],["blizko","Do 20 km od " + (dom[3] || dom[0])]].map(([k, n]) => `<button class="chip ${k === akF ? "on" : ""}" aria-pressed="${k === akF}" data-a="${k}">${n}</button>`).join("");
  $("#akce-s").innerHTML = (Object.keys(D).sort().map(d => `<section><h2>${denA(d).replace(/^./, c => c.toUpperCase())}</h2><ul class="rady">${D[d].map(([a, t]) => kar(a, esc(t.cas) + (t.pozn ? ", " + esc(t.pozn) : ""))).join("")}</ul></section>`).join("")
    + (dlouhe.length ? `<section><h2>Několik dní nebo týdnů</h2><ul class="rady">${dlouhe.map(([a, T]) => kar(a, T.length > 1 ? `do ${denD(T[T.length - 1].do)}, ${esc(T[0].cas)}, ${T[0].od === iso() ? "dnes otevřeno" : "nejblíž " + denA(T[0].od)}` : kdyA(T[0]))).join("")}</ul></section>` : "")) || `<div class="prazdne">Tady zatím žádná akce není.</div>`;
}
let tipD = new Date().getHours() >= 17 ? 1 : 0, tipP = 0;
async function tipy(){
  const d = iso(tipD), den = tipD ? "Zítra" : "Dnes"; let w = null; try { w = (await pocasi(dom[1], dom[2])).dny.find(x => x.d === d); } catch (e) {}
  const mmD = w && w.a ? Math.round((w.a.mm + w.b.mm) * 10) / 10 : null, t = w && w.b ? w.b.t : null, prsi = mmD >= 2, zima = t !== null && t < 6;
  const K = MISTA.filter(b => b.tema === "zazitek" && jde(b, d) && !MOJE.byli[b.id] && !NEZ.has(b.id) && (!malé || /d/.test(b.znaky)) && !(b.seo && !b.prov) && !/o/.test(b.znaky) && (!SVATKY.concat("12-31").includes(d.slice(5)) || /f/.test(b.znaky) || (b.prov && !/ověř/.test(b.prov.h))));
  const los = b => { let h = 7 + tipP * 97; for (const c of b.id + d) h = (h * 31 + c.charCodeAt(0)) % 9973; return h / 9973; };
  const sk = b => los(b) + ((b.q || 1) - 1) * 1.6 + (b.foto2 ? .1 : 0) + (b.prov ? .25 : 0) + (prsi && /r/.test(b.znaky) ? 1.5 : 0) - (zima && druh(b) === "voda" ? .5 : 0) - (zima && !/r/.test(b.znaky) && b.minut > 120 ? .4 : 0);
  const uz = [], nej = f => { const v = K.filter(b => !uz.includes(b) && f(b)).sort((a, b) => sk(b) - sk(a))[0]; if (v) uz.push(v); return v; };
  const T = [["Kousek za roh", nej(b => venku(b) && doma(b) < 10 && b.minut <= 60)], ["Na půl dne", nej(b => venku(b) && doma(b) >= 4 && doma(b) < 45 && b.minut >= 60)], [prsi ? "Radši pod střechu" : "Kdyby se nechtělo ven", nej(b => doma(b) < 45 && /r/.test(b.znaky))]].filter(x => x[1]);
  const velka = b => plocha(b).replace(/_n\.jpg"/, '.jpg"');
  const mt = b => [`<span>${ui("bod")}${kmt(doma(b))}</span>`, `<span>${ui("cas")}${cas(b.minut)}</span>`, /f/.test(b.znaky) ? `<span>${ui("vstup")}zdarma</span>` : "", /r/.test(b.znaky) ? `<span>${ui("dest")}pod střechou</span>` : ""].join("");
  $("#tipy").innerHTML = `<div class="wrap" style="gap:12px"><div class="odkud2"><select id="odkud2" aria-label="Odkud vyrážíte">${$("#odkud").innerHTML}</select><button class="chip ${malé ? "on" : ""}" data-tip="deti" aria-pressed="${malé}">${ui("deti")}S dětmi</button></div><div class="seg"><button class="${tipD ? "" : "on"}" aria-pressed="${!tipD}" data-tip="0">Dnes</button><button class="${tipD ? "on" : ""}" aria-pressed="${!!tipD}" data-tip="1">Zítra</button></div></div>`
    + (w && w.a ? `<div><div class="pocas">${ui(prsi ? "kapky" : "slunce")}<b>${Math.max(w.a.t, w.b.t)}°</b><p>Dopoledne ${w.a.t}°, ${mm(w.a.mm)}<br>Odpoledne ${w.b.t}°, ${mm(w.b.mm)}${w.z ? `<br>Slunce zapadá v ${w.z}` : ""}</p></div></div>` : `<p class="pozn">Předpověď se nepodařilo načíst, tipy jsou bez počasí.</p>`)
    + (T.length ? `<ul class="karty2">${T.map(([n, b]) => `<li><button class="fk tip" data-id="${b.id}">${velka(b)}<span class="t"><span class="kat">${n}</span><h3>${esc(b.nazev)}</h3><span class="m">${mt(b)}</span>${b.prov ? `<span class="pozn">Otevřeno: ${esc(b.prov.h)}</span>` : /f/.test(b.znaky) ? "" : `<span class="pozn">Otevírací dobu si ověř.</span>`}</span></button></li>`).join("")}</ul><button class="btn sek" data-tip="dal">${ui("znovu")}Jiné tipy</button>` : `<p class="prazdne">Na tenhle den jsem nic nenašel.</p>`) + (w && w.a ? `<p class="pozn">Počasí: Open-Meteo pro ${dom[0] === "Moje poloha" ? "tvoje místo" : esc(dom[0])}, srážky v milimetrech.</p>` : "");
  $("#odkud2").value = $("#odkud").value;
}
$("#tipy").onchange = e => { if (e.target.id === "odkud2"){ $("#odkud").value = e.target.value; $("#odkud").onchange({target: e.target}); } };
$("#tipy").onclick = e => { const b = e.target.closest("[data-tip]"); if (!b) return; const x = b.dataset.tip; if (x === "dal") tipP++; else if (x === "deti"){ malé = !malé; ls.set("mk-deti", malé); stavVyletu(); } else tipD = +x; tipy(); };
$("#akce-f").onclick = e => { const b = e.target.closest("[data-a]"); if (b){ akF = b.dataset.a; akce(); } };

/* ---------- moje ---------- */
const ODZ = [[1,"První výprava"],[5,"Toulavé boty"],[10,"Průzkumníci"],[20,"Znalci kraje"],[35,"Stopaři"],[60,"Legendy jihu"]];
function sbirka(by){ const n = by.length, ma = ODZ.filter(o => n >= o[0]).pop(), dal = ODZ.find(o => n < o[0]), od = ma ? ma[0] : 0, k = dal ? dal[0] - n : 0;
  const mist = k === 1 ? "chybí jedno místo" : k < 5 ? `chybí ${k} místa` : `chybí ${k} míst`;
  return `<section class="akce sbirka"><h2>${ma ? ma[1] : "Sbírka značek"}</h2><div class="znacky">${by.map(i => `<button data-id="${i}" aria-label="${esc(ID[i].nazev)}">${zn(ID[i])}</button>`).join("")}${Array(Math.min(k, 12)).fill(`<span class="prazdna"></span>`).join("")}</div>${dal ? `<div class="postup"><i style="width:${Math.round((n - od) / (dal[0] - od) * 100)}%"></i></div>` : ""}<p class="pozn">${dal ? `Do odznaku ${dal[1]} ${mist}. Značku dostanete za každé „Byli jsme“.` : "Máte všechny odznaky."}</p></section>`; }
function moje(){
  const ch = MOJE.chci.filter(i => ID[i]), by = Object.keys(MOJE.byli).filter(i => ID[i]).sort((a, b) => MOJE.byli[b].kdy.localeCompare(MOJE.byli[a].kdy)), c = MISTA.filter(b => b.tema === "zazitek" && !b.vlastni).length, z = by.filter(i => ID[i].tema === "zazitek" && !ID[i].vlastni).length;
  const H = (n, t = "") => `<div class="sek-h"><h2>${n}</h2>${t}</div>`;
  $("#moje").innerHTML = `<div class="fakta"><div><b>${z} z ${c}</b>zážitků za sebou</div><div><b>${ch.length}</b>chceme zažít</div><div><b>${MOJE.vylety.length}</b>${MOJE.vylety.length === 1 ? "uložený výlet" : MOJE.vylety.length > 1 && MOJE.vylety.length < 5 ? "uložené výlety" : "uložených výletů"}</div></div>
  <section>${H("Chceme tam", ch.length ? `<button class="btn txt" id="poslichci">${ui("poslat")}Poslat</button>` : "")}${ch.length ? `<ul class="rady">${ch.map(i => radek1(ID[i])).join("")}</ul><p class="pozn" style="margin-top:6px">Plánovač dává těmhle místům přednost.</p>` : `<p class="prazdne">Otevři místo na mapě a klepni na Chceme tam.</p>`}</section>
  <section>${H("Uložené výlety")}${MOJE.vylety.length ? `<ul class="rady">${MOJE.vylety.map((v, i) => `<li class="akce"><h3>${v.ids.map(x => ID[x] ? esc(ID[x].nazev) : "").filter(Boolean).join(" → ")}</h3><p class="pozn">${v.p ? "Pěšky " : "Autem "}z ${esc(v.bod[3] || v.bod[0])}, uloženo ${esc(v.kdy)}</p><div class="radek"><button class="btn sek" data-ot="${i}">Otevřít</button><button class="btn txt nebez" data-sm="${i}">Odebrat</button></div></li>`).join("")}</ul>` : `<p class="prazdne">Sestav výlet a ulož si ho, zůstane tady.</p>`}</section>
  <section>${H("Byli jsme")}${by.length ? `<ul class="rady">${by.map(i => radek1(ID[i])).join("")}</ul>` : `<p class="prazdne">Kde jste byli, označte v detailu místa. Plánovač vás tam pak nepošle znovu.</p>`}</section>
  <section>${H("Naše místa", `<button class="btn txt" id="w-novy">${ui("plus")}Přidat</button>`)}${MOJE.vlastni.length ? `<ul class="rady">${MOJE.vlastni.map(w => radek1(ID[w.id])).join("")}</ul>` : `<p class="prazdne">Znáte něco, co v mapě chybí? Přidejte si to.</p>`}</section>
  ${[...NEZ].some(i => ID[i]) ? `<section>${H("Nezajímá nás")}<ul class="rady">${[...NEZ].filter(i => ID[i]).map(i => radek1(ID[i])).join("")}</ul><p class="pozn" style="margin-top:6px">Jen v tomhle telefonu. Vrátíš je v detailu místa.</p></section>` : ""}
  ${sbirka(by)}
  <section id="moje-p"></section>
  <section class="akce"><h2>Rodinný kód</h2>${RK ? `<p>Všichni s tímhle kódem mají společné seznamy i poznámky.</p><p class="kod" aria-label="Rodinný kód">${RK.replace(/(.{5})/, "$1 ")}</p><div class="radek"><button class="btn sek" data-r="posli">Poslat kód</button><button class="btn sek" data-r="sync">Načíst změny</button><button class="btn txt nebez" data-r="konec">Odpojit telefon</button></div>`
    : `<p>Teď jsou seznamy jen v tomhle telefonu. S kódem je uvidíte oba a zůstanou i při změně adresy.</p><div class="radek"><button class="btn sek" data-r="novy">Vytvořit kód</button></div><label class="t" for="r-kod">Už kód máme</label><div class="radek"><input type="text" id="r-kod" maxlength="14" autocomplete="off" autocapitalize="none" style="flex:1;min-width:130px;width:0"><button class="btn sek" data-r="pripoj">Připojit</button></div>`}<p class="pozn" id="r-stav" role="status">Kdo zná kód, seznamy uvidí i změní.</p></section>`;
  $("#w-novy").onclick = () => pridejV(); mojeP();
  if ($("#poslichci")) $("#poslichci").onclick = () => posli("Kam chceme", "#s=" + ch.map(encodeURIComponent).join(","));
  $("#moje").onclick = async e => { const R = e.target.closest("[data-r]"); if (R){ const x = R.dataset.r, st = t => { if ($("#r-stav")) $("#r-stav").textContent = t; };
      try { if (x === "posli") return posli("Naše seznamy v mapě zážitků, kód " + RK, "#r=" + RK); if (x === "konec"){ RK = ""; ls.set("mk-rodina", ""); return moje(); }
        const k = x === "pripoj" ? $("#r-kod").value.toLowerCase().replace(/\s/g, "") : RK; if (x === "pripoj" && !k) return st("Napiš kód."); st("Pracuji…"); await sync(x === "novy" ? "" : k); st("Hotovo, seznamy jsou společné."); } catch (err) { st(err.message === "Failed to fetch" ? "Server neodpovídá, zkus to za chvíli." : err.message); } return; }
    const o = e.target.closest("[data-ot]"), s = e.target.closest("[data-sm]"); if (o){ const v = MOJE.vylety[+o.dataset.ot]; (v.cizi || []).map(cisteV).forEach(hostuj); ukaz("vylet"); trasa(v.ids, v.bod, !!v.p); } if (s){ const [v] = MOJE.vylety.splice(+s.dataset.sm, 1); MOJE.vz[kV(v)] = Date.now(); uloz(); moje(); } };
}

/* ---------- start ---------- */
function zOdkazu(){ const h = location.hash; if (h === "#akce") return ukaz("akce"); if (/^#m=/.test(h)){ const id = decodeURIComponent(h.slice(3)), b = ID[id]; if (b){ M.setView([b.lat, b.lon], 13); misto(id); } }
  else if (/^#[tp]=/.test(h)){ const p = h.slice(3).split(","); ukaz("vylet"); trasa(p.slice(3).map(decodeURIComponent).map(i => { if (i[0] !== "~") return i; const [, q, la, lo, z, ...n] = i.split("~"), w = cisteV({id:q, lat:la, lon:lo, znaky:z, nazev:n.join("~")}); hostuj(w); return w.id; }), [decodeURIComponent(p[2]), +p[0], +p[1]], h[1] === "p"); }
  else if (/^#r=[a-z2-9]{10}$/.test(h)){ history.replaceState(null, "", location.pathname); ukaz("moje"); if (h.slice(3) !== RK && confirm("Připojit se k rodinným seznamům? Tvoje dosavadní místa se k nim přidají.")) sync(h.slice(3)).then(() => hlas("Seznamy jsou společné.")).catch(e => hlas(e.message)); }
  else if (/^#x=/.test(h)){ const [a, k] = h.slice(3).split("."); history.replaceState(null, "", location.pathname); schval(a, k); }
  else if (/^#w=/.test(h)){ history.replaceState(null, "", location.pathname); let w; try { w = cisteV(JSON.parse(decodeURIComponent(h.slice(3)))); } catch (e) { return; } if (!isFinite(w.lat) || !isFinite(w.lon) || !w.id) return;
    if (!ID[w.id] && confirm(`Přidat místo „${w.nazev}“ mezi vaše?`)){ MOJE.vlastni.push(w); MOJE.vz["w:" + w.id] = Date.now(); uloz(); spojV(); kresli(); } if (ID[w.id]){ M.setView([w.lat, w.lon], 15); misto(w.id); } }
  else if (/^#s=/.test(h)){ const v = h.slice(3).split(",").map(decodeURIComponent).filter(i => ID[i] && !MOJE.chci.includes(i)); if (v.length && confirm(`Přidat ${v.length} míst do „Chceme tam“?`)){ MOJE.chci.push(...v); uloz(...v); } history.replaceState(null, "", location.pathname); ukaz("moje"); } }
async function start(){
  const p = podklady(); M = L.map("mapa", {zoomControl:false, layers:[p.osm]}).setView([dom[1], dom[2]], 10); L.control.layers({"Mapa":p.osm, "Letecká":p.orto}, null, {position:"topright"}).addTo(M);
  shluky = L.markerClusterGroup({maxClusterRadius:38, showCoverageOnHover:false, disableClusteringAtZoom:13, iconCreateFunction: c => L.divIcon({className:"", html:`<div class="shluk">${c.getChildCount()}</div>`, iconSize:[42,42]})}).addTo(M);
  M.on("moveend", () => { rail(); if (SL.size) sluzby(); }); M.on("contextmenu", e => pridejV(e.latlng.lat, e.latlng.lng)); cipy(); prepniT(); stavVyletu();
  try { const [a] = await Promise.all([fetch(API + "/api/mista").then(r => { if (!r.ok) throw 0; return r.json(); }), nacti().catch(() => 0)]); MISTA = a.mista; VZKAZY = a.vzkazy || {}; spojV(); } catch (e) { spojV(); $("#pocet").textContent = "Místa se nepodařilo načíst, obnov stránku."; return; }
  kresli(); if (innerWidth >= 960) $("#seznam").hidden = false, seznam(); zOdkazu(); addEventListener("hashchange", zOdkazu); if (Object.keys(FRONTA).length) posliN(); if (RK) sync().catch(() => 0); document.addEventListener("visibilitychange", () => { if (!document.hidden && RK) sync().catch(() => 0); });
}
/* panel: fokus dovnitř a po zavření zpátky */
$("#sheet-in").addEventListener("scroll", () => { const e = $("#sheet-in"), h = e.querySelector(".hor"), n = e.querySelector("h2"), o = e.querySelector(".hero"); if (!h) return; if (!h.querySelector("b") && n){ const b = document.createElement("b"); b.setAttribute("aria-hidden", "true"); b.textContent = n.textContent; h.prepend(b); } h.classList.toggle("pln", e.scrollTop > (o ? o.offsetHeight + 20 : 24)); }, {passive:true});
let fokZ = null; new MutationObserver(() => { const o = $("#sheet").classList.contains("on"), m = $("main"); if (o === m.inert) return; if (o) fokZ = document.activeElement; m.inert = $("#nav").inert = o; if (o){ const h = $("#sheet-in h2, #sheet-in h3"); $("#sheet").setAttribute("aria-label", h ? h.textContent : "Podrobnosti"); $("#sheet-in").focus({preventScroll:true}); } else { const f = fokZ && (fokZ.isConnected ? fokZ : kde(fokZ) && $("#filtry " + kde(fokZ))); if (f) f.focus({preventScroll:true}); } }).observe($("#sheet"), {attributes:true, attributeFilter:["class"]});
/* bez signálu */
const signal = () => { let e = $("#bezsig"); if (!e){ e = document.createElement("div"); e.id = "bezsig"; e.setAttribute("role", "status"); e.textContent = "Bez signálu. Místa a uložené věci fungují, mapa a plánování výletů ne."; document.body.append(e); } e.hidden = navigator.onLine; };
addEventListener("online", () => { signal(); posliN(); if (RK) sync().catch(() => 0); }); addEventListener("offline", signal); if (!navigator.onLine) signal();
start();
