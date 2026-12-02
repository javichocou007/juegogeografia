import type { ConcelloId } from "./concellos";

export const PROVINCIAS = [
    "A Coruña",
    "Lugo",
    "Ourense",
    "Pontevedra",
] as const;

export type Provincia = (typeof PROVINCIAS)[number];

export const COMARCAS = [
    // A Coruña (18)
    "Arzúa",
    "O Barbanza",
    "A Barcala",
    "Bergantiños",
    "Betanzos",
    "A Coruña",
    "O Eume",
    "Ferrol",
    "Fisterra",
    "Muros",
    "Noia",
    "Ordes",
    "O Ortegal",
    "Santiago",
    "O Sar",
    "Terra de Melide",
    "Terra de Soneira",
    "O Xallas",
    // Lugo (13)
    "Os Ancares",
    "Chantada",
    "A Fonsagrada",
    "Lugo",
    "A Mariña Central",
    "A Mariña Occidental",
    "A Mariña Oriental",
    "Meira",
    "Quiroga",
    "Sarria",
    "Terra Chá",
    "Terra de Lemos",
    "A Ulloa",
    // Ourense (12)
    "Allariz - Maceda",
    "A Baixa Limia",
    "O Carballiño",
    "A Limia",
    "Ourense",
    "O Ribeiro",
    "Terra de Caldelas",
    "Terra de Celanova",
    "Terra de Trives",
    "Valdeorras",
    "Verín",
    "Viana",
    // Pontevedra (10)
    "O Baixo Miño",
    "Caldas",
    "O Condado",
    "Deza",
    "O Morrazo",
    "A Paradanta",
    "Pontevedra",
    "O Salnés",
    "Tabeirós - Terra de Montes",
    "Vigo",
] as const;

export type Comarca = (typeof COMARCAS)[number];

export interface ConcelloInfo {
    readonly comarca: Comarca;
    readonly provincia: Provincia;
}

export const INFO_CONCELLO: Record<ConcelloId, ConcelloInfo> = {
    // =========================================================================
    // A Coruña (93 concellos · 18 comarcas)
    // =========================================================================

    // Arzúa (4)
    "Arzúa": { comarca: "Arzúa", provincia: "A Coruña" },
    "Boimorto": { comarca: "Arzúa", provincia: "A Coruña" },
    "O Pino": { comarca: "Arzúa", provincia: "A Coruña" },
    "Touro": { comarca: "Arzúa", provincia: "A Coruña" },

    // O Barbanza (4)
    "Boiro": { comarca: "O Barbanza", provincia: "A Coruña" },
    "A Pobra do Caramiñal": { comarca: "O Barbanza", provincia: "A Coruña" },
    "Rianxo": { comarca: "O Barbanza", provincia: "A Coruña" },
    "Ribeira": { comarca: "O Barbanza", provincia: "A Coruña" },

    // A Barcala (2)
    "A Baña": { comarca: "A Barcala", provincia: "A Coruña" },
    "Negreira": { comarca: "A Barcala", provincia: "A Coruña" },

    // Bergantiños (7)
    "Cabana de Bergantiños": { comarca: "Bergantiños", provincia: "A Coruña" },
    "Carballo": { comarca: "Bergantiños", provincia: "A Coruña" },
    "Coristanco": { comarca: "Bergantiños", provincia: "A Coruña" },
    "A Laracha": { comarca: "Bergantiños", provincia: "A Coruña" },
    "Laxe": { comarca: "Bergantiños", provincia: "A Coruña" },
    "Malpica de Bergantiños": { comarca: "Bergantiños", provincia: "A Coruña" },
    "Ponteceso": { comarca: "Bergantiños", provincia: "A Coruña" },

    // Betanzos (10)
    "Aranga": { comarca: "Betanzos", provincia: "A Coruña" },
    "Betanzos": { comarca: "Betanzos", provincia: "A Coruña" },
    "Coirós": { comarca: "Betanzos", provincia: "A Coruña" },
    "Curtis": { comarca: "Betanzos", provincia: "A Coruña" },
    "Irixoa": { comarca: "Betanzos", provincia: "A Coruña" },
    "Miño": { comarca: "Betanzos", provincia: "A Coruña" },
    "Oza-Cesuras": { comarca: "Betanzos", provincia: "A Coruña" },
    "Paderne": { comarca: "Betanzos", provincia: "A Coruña" },
    "Vilarmaior": { comarca: "Betanzos", provincia: "A Coruña" },
    "Vilasantar": { comarca: "Betanzos", provincia: "A Coruña" },

    // A Coruña (9)
    "Abegondo": { comarca: "A Coruña", provincia: "A Coruña" },
    "Arteixo": { comarca: "A Coruña", provincia: "A Coruña" },
    "Bergondo": { comarca: "A Coruña", provincia: "A Coruña" },
    "Cambre": { comarca: "A Coruña", provincia: "A Coruña" },
    "Carral": { comarca: "A Coruña", provincia: "A Coruña" },
    "A Coruña": { comarca: "A Coruña", provincia: "A Coruña" },
    "Culleredo": { comarca: "A Coruña", provincia: "A Coruña" },
    "Oleiros": { comarca: "A Coruña", provincia: "A Coruña" },
    "Sada": { comarca: "A Coruña", provincia: "A Coruña" },

    // O Eume (5)
    "Cabanas": { comarca: "O Eume", provincia: "A Coruña" },
    "A Capela": { comarca: "O Eume", provincia: "A Coruña" },
    "Monfero": { comarca: "O Eume", provincia: "A Coruña" },
    "Pontedeume": { comarca: "O Eume", provincia: "A Coruña" },
    "As Pontes de García Rodríguez": { comarca: "O Eume", provincia: "A Coruña" },

    // Ferrol (11)
    "Ares": { comarca: "Ferrol", provincia: "A Coruña" },
    "Cedeira": { comarca: "Ferrol", provincia: "A Coruña" },
    "Fene": { comarca: "Ferrol", provincia: "A Coruña" },
    "Ferrol": { comarca: "Ferrol", provincia: "A Coruña" },
    "Moeche": { comarca: "Ferrol", provincia: "A Coruña" },
    "Mugardos": { comarca: "Ferrol", provincia: "A Coruña" },
    "Narón": { comarca: "Ferrol", provincia: "A Coruña" },
    "Neda": { comarca: "Ferrol", provincia: "A Coruña" },
    "San Sadurniño": { comarca: "Ferrol", provincia: "A Coruña" },
    "As Somozas": { comarca: "Ferrol", provincia: "A Coruña" },
    "Valdoviño": { comarca: "Ferrol", provincia: "A Coruña" },

    // Fisterra (5)
    "Cee": { comarca: "Fisterra", provincia: "A Coruña" },
    "Corcubión": { comarca: "Fisterra", provincia: "A Coruña" },
    "Dumbría": { comarca: "Fisterra", provincia: "A Coruña" },
    "Fisterra": { comarca: "Fisterra", provincia: "A Coruña" },
    "Muxía": { comarca: "Fisterra", provincia: "A Coruña" },

    // Muros (2)
    "Carnota": { comarca: "Muros", provincia: "A Coruña" },
    "Muros": { comarca: "Muros", provincia: "A Coruña" },

    // Noia (4)
    "Lousame": { comarca: "Noia", provincia: "A Coruña" },
    "Noia": { comarca: "Noia", provincia: "A Coruña" },
    "Outes": { comarca: "Noia", provincia: "A Coruña" },
    "Porto do Son": { comarca: "Noia", provincia: "A Coruña" },

    // Ordes (7)
    "Cerceda": { comarca: "Ordes", provincia: "A Coruña" },
    "Frades": { comarca: "Ordes", provincia: "A Coruña" },
    "Mesía": { comarca: "Ordes", provincia: "A Coruña" },
    "Ordes": { comarca: "Ordes", provincia: "A Coruña" },
    "Oroso": { comarca: "Ordes", provincia: "A Coruña" },
    "Tordoia": { comarca: "Ordes", provincia: "A Coruña" },
    "Trazo": { comarca: "Ordes", provincia: "A Coruña" },

    // O Ortegal (4)
    "Cariño": { comarca: "O Ortegal", provincia: "A Coruña" },
    "Cerdido": { comarca: "O Ortegal", provincia: "A Coruña" },
    "Mañón": { comarca: "O Ortegal", provincia: "A Coruña" },
    "Ortigueira": { comarca: "O Ortegal", provincia: "A Coruña" },

    // Santiago (7)
    "Ames": { comarca: "Santiago", provincia: "A Coruña" },
    "Boqueixón": { comarca: "Santiago", provincia: "A Coruña" },
    "Brión": { comarca: "Santiago", provincia: "A Coruña" },
    "Santiago de Compostela": { comarca: "Santiago", provincia: "A Coruña" },
    "Teo": { comarca: "Santiago", provincia: "A Coruña" },
    "Val do Dubra": { comarca: "Santiago", provincia: "A Coruña" },
    "Vedra": { comarca: "Santiago", provincia: "A Coruña" },

    // O Sar (3)
    "Dodro": { comarca: "O Sar", provincia: "A Coruña" },
    "Padrón": { comarca: "O Sar", provincia: "A Coruña" },
    "Rois": { comarca: "O Sar", provincia: "A Coruña" },

    // Terra de Melide (4)
    "Melide": { comarca: "Terra de Melide", provincia: "A Coruña" },
    "Santiso": { comarca: "Terra de Melide", provincia: "A Coruña" },
    "Sobrado": { comarca: "Terra de Melide", provincia: "A Coruña" },
    "Toques": { comarca: "Terra de Melide", provincia: "A Coruña" },

    // Terra de Soneira (3)
    "Camariñas": { comarca: "Terra de Soneira", provincia: "A Coruña" },
    "Vimianzo": { comarca: "Terra de Soneira", provincia: "A Coruña" },
    "Zas": { comarca: "Terra de Soneira", provincia: "A Coruña" },

    // O Xallas (2)
    "Mazaricos": { comarca: "O Xallas", provincia: "A Coruña" },
    "Santa Comba": { comarca: "O Xallas", provincia: "A Coruña" },

    // =========================================================================
    // Lugo (67 concellos · 13 comarcas)
    // =========================================================================

    // Os Ancares (6)
    "Baralla": { comarca: "Os Ancares", provincia: "Lugo" },
    "Becerreá": { comarca: "Os Ancares", provincia: "Lugo" },
    "Cervantes": { comarca: "Os Ancares", provincia: "Lugo" },
    "Navia de Suarna": { comarca: "Os Ancares", provincia: "Lugo" },
    "As Nogais": { comarca: "Os Ancares", provincia: "Lugo" },
    "Pedrafita do Cebreiro": { comarca: "Os Ancares", provincia: "Lugo" },

    // Chantada (3)
    "Carballedo": { comarca: "Chantada", provincia: "Lugo" },
    "Chantada": { comarca: "Chantada", provincia: "Lugo" },
    "Taboada": { comarca: "Chantada", provincia: "Lugo" },

    // A Fonsagrada (3)
    "Baleira": { comarca: "A Fonsagrada", provincia: "Lugo" },
    "A Fonsagrada": { comarca: "A Fonsagrada", provincia: "Lugo" },
    "Negueira de Muñiz": { comarca: "A Fonsagrada", provincia: "Lugo" },

    // Lugo (8)
    "Castroverde": { comarca: "Lugo", provincia: "Lugo" },
    "O Corgo": { comarca: "Lugo", provincia: "Lugo" },
    "Friol": { comarca: "Lugo", provincia: "Lugo" },
    "Guntín": { comarca: "Lugo", provincia: "Lugo" },
    "Lugo": { comarca: "Lugo", provincia: "Lugo" },
    "Outeiro de Rei": { comarca: "Lugo", provincia: "Lugo" },
    "Portomarín": { comarca: "Lugo", provincia: "Lugo" },
    "Rábade": { comarca: "Lugo", provincia: "Lugo" },

    // A Mariña Central (6)
    "Alfoz": { comarca: "A Mariña Central", provincia: "Lugo" },
    "Burela": { comarca: "A Mariña Central", provincia: "Lugo" },
    "Foz": { comarca: "A Mariña Central", provincia: "Lugo" },
    "Lourenzá": { comarca: "A Mariña Central", provincia: "Lugo" },
    "Mondoñedo": { comarca: "A Mariña Central", provincia: "Lugo" },
    "O Valadouro": { comarca: "A Mariña Central", provincia: "Lugo" },

    // A Mariña Occidental (5)
    "Cervo": { comarca: "A Mariña Occidental", provincia: "Lugo" },
    "Ourol": { comarca: "A Mariña Occidental", provincia: "Lugo" },
    "O Vicedo": { comarca: "A Mariña Occidental", provincia: "Lugo" },
    "Viveiro": { comarca: "A Mariña Occidental", provincia: "Lugo" },
    "Xove": { comarca: "A Mariña Occidental", provincia: "Lugo" },

    // A Mariña Oriental (4)
    "Barreiros": { comarca: "A Mariña Oriental", provincia: "Lugo" },
    "A Pontenova": { comarca: "A Mariña Oriental", provincia: "Lugo" },
    "Ribadeo": { comarca: "A Mariña Oriental", provincia: "Lugo" },
    "Trabada": { comarca: "A Mariña Oriental", provincia: "Lugo" },

    // Meira (4)
    "Meira": { comarca: "Meira", provincia: "Lugo" },
    "Pol": { comarca: "Meira", provincia: "Lugo" },
    "Ribeira de Piquín": { comarca: "Meira", provincia: "Lugo" },
    "Riotorto": { comarca: "Meira", provincia: "Lugo" },

    // Quiroga (3)
    "Folgoso do Courel": { comarca: "Quiroga", provincia: "Lugo" },
    "Quiroga": { comarca: "Quiroga", provincia: "Lugo" },
    "Ribas de Sil": { comarca: "Quiroga", provincia: "Lugo" },

    // Sarria (7)
    "O Incio": { comarca: "Sarria", provincia: "Lugo" },
    "Láncara": { comarca: "Sarria", provincia: "Lugo" },
    "Paradela": { comarca: "Sarria", provincia: "Lugo" },
    "O Páramo": { comarca: "Sarria", provincia: "Lugo" },
    "Samos": { comarca: "Sarria", provincia: "Lugo" },
    "Sarria": { comarca: "Sarria", provincia: "Lugo" },
    "Triacastela": { comarca: "Sarria", provincia: "Lugo" },

    // Terra Chá (9)
    "Abadín": { comarca: "Terra Chá", provincia: "Lugo" },
    "Begonte": { comarca: "Terra Chá", provincia: "Lugo" },
    "Castro de Rei": { comarca: "Terra Chá", provincia: "Lugo" },
    "Cospeito": { comarca: "Terra Chá", provincia: "Lugo" },
    "Guitiriz": { comarca: "Terra Chá", provincia: "Lugo" },
    "Muras": { comarca: "Terra Chá", provincia: "Lugo" },
    "A Pastoriza": { comarca: "Terra Chá", provincia: "Lugo" },
    "Vilalba": { comarca: "Terra Chá", provincia: "Lugo" },
    "Xermade": { comarca: "Terra Chá", provincia: "Lugo" },

    // Terra de Lemos (6)
    "Bóveda": { comarca: "Terra de Lemos", provincia: "Lugo" },
    "Monforte de Lemos": { comarca: "Terra de Lemos", provincia: "Lugo" },
    "Pantón": { comarca: "Terra de Lemos", provincia: "Lugo" },
    "A Pobra do Brollón": { comarca: "Terra de Lemos", provincia: "Lugo" },
    "O Saviñao": { comarca: "Terra de Lemos", provincia: "Lugo" },
    "Sober": { comarca: "Terra de Lemos", provincia: "Lugo" },

    // A Ulloa (3)
    "Antas de Ulla": { comarca: "A Ulloa", provincia: "Lugo" },
    "Monterroso": { comarca: "A Ulloa", provincia: "Lugo" },
    "Palas de Rei": { comarca: "A Ulloa", provincia: "Lugo" },

    // =========================================================================
    // Ourense (92 concellos · 12 comarcas)
    // =========================================================================

    // Allariz - Maceda (6)
    "Allariz": { comarca: "Allariz - Maceda", provincia: "Ourense" },
    "Baños de Molgas": { comarca: "Allariz - Maceda", provincia: "Ourense" },
    "Maceda": { comarca: "Allariz - Maceda", provincia: "Ourense" },
    "Paderne de Allariz": { comarca: "Allariz - Maceda", provincia: "Ourense" },
    "Xunqueira de Ambía": { comarca: "Allariz - Maceda", provincia: "Ourense" },
    "Xunqueira de Espadanedo": { comarca: "Allariz - Maceda", provincia: "Ourense" },

    // A Baixa Limia (5)
    "Bande": { comarca: "A Baixa Limia", provincia: "Ourense" },
    "Entrimo": { comarca: "A Baixa Limia", provincia: "Ourense" },
    "Lobeira": { comarca: "A Baixa Limia", provincia: "Ourense" },
    "Lobios": { comarca: "A Baixa Limia", provincia: "Ourense" },
    "Muíños": { comarca: "A Baixa Limia", provincia: "Ourense" },

    // O Carballiño (9)
    "Beariz": { comarca: "O Carballiño", provincia: "Ourense" },
    "Boborás": { comarca: "O Carballiño", provincia: "Ourense" },
    "O Carballiño": { comarca: "O Carballiño", provincia: "Ourense" },
    "O Irixo": { comarca: "O Carballiño", provincia: "Ourense" },
    "Maside": { comarca: "O Carballiño", provincia: "Ourense" },
    "Piñor": { comarca: "O Carballiño", provincia: "Ourense" },
    "Punxín": { comarca: "O Carballiño", provincia: "Ourense" },
    "San Amaro": { comarca: "O Carballiño", provincia: "Ourense" },
    "San Cristovo de Cea": { comarca: "O Carballiño", provincia: "Ourense" },

    // A Limia (11)
    "Baltar": { comarca: "A Limia", provincia: "Ourense" },
    "Os Blancos": { comarca: "A Limia", provincia: "Ourense" },
    "Calvos de Randín": { comarca: "A Limia", provincia: "Ourense" },
    "Porqueira": { comarca: "A Limia", provincia: "Ourense" },
    "Rairiz de Veiga": { comarca: "A Limia", provincia: "Ourense" },
    "Sandiás": { comarca: "A Limia", provincia: "Ourense" },
    "Sarreaus": { comarca: "A Limia", provincia: "Ourense" },
    "Trasmiras": { comarca: "A Limia", provincia: "Ourense" },
    "Vilar de Barrio": { comarca: "A Limia", provincia: "Ourense" },
    "Vilar de Santos": { comarca: "A Limia", provincia: "Ourense" },
    "Xinzo de Limia": { comarca: "A Limia", provincia: "Ourense" },

    // Ourense (12)
    "Amoeiro": { comarca: "Ourense", provincia: "Ourense" },
    "Barbadás": { comarca: "Ourense", provincia: "Ourense" },
    "Coles": { comarca: "Ourense", provincia: "Ourense" },
    "Esgos": { comarca: "Ourense", provincia: "Ourense" },
    "Nogueira de Ramuín": { comarca: "Ourense", provincia: "Ourense" },
    "Ourense": { comarca: "Ourense", provincia: "Ourense" },
    "O Pereiro de Aguiar": { comarca: "Ourense", provincia: "Ourense" },
    "A Peroxa": { comarca: "Ourense", provincia: "Ourense" },
    "San Cibrao das Viñas": { comarca: "Ourense", provincia: "Ourense" },
    "Taboadela": { comarca: "Ourense", provincia: "Ourense" },
    "Toén": { comarca: "Ourense", provincia: "Ourense" },
    "Vilamarín": { comarca: "Ourense", provincia: "Ourense" },

    // O Ribeiro (10)
    "A Arnoia": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Avión": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Beade": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Carballeda de Avia": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Castrelo de Miño": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Cenlle": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Cortegada": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Leiro": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Melón": { comarca: "O Ribeiro", provincia: "Ourense" },
    "Ribadavia": { comarca: "O Ribeiro", provincia: "Ourense" },

    // Terra de Caldelas (4)
    "Castro Caldelas": { comarca: "Terra de Caldelas", provincia: "Ourense" },
    "Montederramo": { comarca: "Terra de Caldelas", provincia: "Ourense" },
    "Parada de Sil": { comarca: "Terra de Caldelas", provincia: "Ourense" },
    "A Teixeira": { comarca: "Terra de Caldelas", provincia: "Ourense" },

    // Terra de Celanova (10)
    "A Bola": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Cartelle": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Celanova": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Gomesende": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "A Merca": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Padrenda": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Pontedeva": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Quintela de Leirado": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Ramirás": { comarca: "Terra de Celanova", provincia: "Ourense" },
    "Verea": { comarca: "Terra de Celanova", provincia: "Ourense" },

    // Terra de Trives (4)
    "Chandrexa de Queixa": { comarca: "Terra de Trives", provincia: "Ourense" },
    "Manzaneda": { comarca: "Terra de Trives", provincia: "Ourense" },
    "A Pobra de Trives": { comarca: "Terra de Trives", provincia: "Ourense" },
    "San Xoán de Río": { comarca: "Terra de Trives", provincia: "Ourense" },

    // Valdeorras (9)
    "O Barco de Valdeorras": { comarca: "Valdeorras", provincia: "Ourense" },
    "O Bolo": { comarca: "Valdeorras", provincia: "Ourense" },
    "Carballeda de Valdeorras": { comarca: "Valdeorras", provincia: "Ourense" },
    "Larouco": { comarca: "Valdeorras", provincia: "Ourense" },
    "Petín": { comarca: "Valdeorras", provincia: "Ourense" },
    "A Rúa": { comarca: "Valdeorras", provincia: "Ourense" },
    "Rubiá": { comarca: "Valdeorras", provincia: "Ourense" },
    "A Veiga": { comarca: "Valdeorras", provincia: "Ourense" },
    "Vilamartín de Valdeorras": { comarca: "Valdeorras", provincia: "Ourense" },

    // Verín (8)
    "Castrelo do Val": { comarca: "Verín", provincia: "Ourense" },
    "Cualedro": { comarca: "Verín", provincia: "Ourense" },
    "Laza": { comarca: "Verín", provincia: "Ourense" },
    "Monterrei": { comarca: "Verín", provincia: "Ourense" },
    "Oímbra": { comarca: "Verín", provincia: "Ourense" },
    "Riós": { comarca: "Verín", provincia: "Ourense" },
    "Verín": { comarca: "Verín", provincia: "Ourense" },
    "Vilardevós": { comarca: "Verín", provincia: "Ourense" },

    // Viana (4)
    "A Gudiña": { comarca: "Viana", provincia: "Ourense" },
    "A Mezquita": { comarca: "Viana", provincia: "Ourense" },
    "Viana do Bolo": { comarca: "Viana", provincia: "Ourense" },
    "Vilariño de Conso": { comarca: "Viana", provincia: "Ourense" },

    // =========================================================================
    // Pontevedra (61 concellos · 10 comarcas)
    // =========================================================================

    // O Baixo Miño (5)
    "A Guarda": { comarca: "O Baixo Miño", provincia: "Pontevedra" },
    "Oia": { comarca: "O Baixo Miño", provincia: "Pontevedra" },
    "O Rosal": { comarca: "O Baixo Miño", provincia: "Pontevedra" },
    "Tomiño": { comarca: "O Baixo Miño", provincia: "Pontevedra" },
    "Tui": { comarca: "O Baixo Miño", provincia: "Pontevedra" },

    // Caldas (7)
    "Caldas de Reis": { comarca: "Caldas", provincia: "Pontevedra" },
    "Catoira": { comarca: "Caldas", provincia: "Pontevedra" },
    "Cuntis": { comarca: "Caldas", provincia: "Pontevedra" },
    "Moraña": { comarca: "Caldas", provincia: "Pontevedra" },
    "Pontecesures": { comarca: "Caldas", provincia: "Pontevedra" },
    "Portas": { comarca: "Caldas", provincia: "Pontevedra" },
    "Valga": { comarca: "Caldas", provincia: "Pontevedra" },

    // O Condado (5)
    "Mondariz": { comarca: "O Condado", provincia: "Pontevedra" },
    "Mondariz-Balneario": { comarca: "O Condado", provincia: "Pontevedra" },
    "As Neves": { comarca: "O Condado", provincia: "Pontevedra" },
    "Ponteareas": { comarca: "O Condado", provincia: "Pontevedra" },
    "Salvaterra de Miño": { comarca: "O Condado", provincia: "Pontevedra" },

    // Deza (6)
    "Agolada": { comarca: "Deza", provincia: "Pontevedra" },
    "Dozón": { comarca: "Deza", provincia: "Pontevedra" },
    "Lalín": { comarca: "Deza", provincia: "Pontevedra" },
    "Rodeiro": { comarca: "Deza", provincia: "Pontevedra" },
    "Silleda": { comarca: "Deza", provincia: "Pontevedra" },
    "Vila de Cruces": { comarca: "Deza", provincia: "Pontevedra" },

    // O Morrazo (4)
    "Bueu": { comarca: "O Morrazo", provincia: "Pontevedra" },
    "Cangas": { comarca: "O Morrazo", provincia: "Pontevedra" },
    "Marín": { comarca: "O Morrazo", provincia: "Pontevedra" },
    "Moaña": { comarca: "O Morrazo", provincia: "Pontevedra" },

    // A Paradanta (4)
    "Arbo": { comarca: "A Paradanta", provincia: "Pontevedra" },
    "A Cañiza": { comarca: "A Paradanta", provincia: "Pontevedra" },
    "Covelo": { comarca: "A Paradanta", provincia: "Pontevedra" },
    "Crecente": { comarca: "A Paradanta", provincia: "Pontevedra" },

    // Pontevedra (8) — Cerdedo-Cotobade adscrito a Pontevedra (fusión de Cotobade y Cerdedo)
    "Barro": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "Campo Lameiro": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "Cerdedo-Cotobade": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "A Lama": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "Poio": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "Ponte Caldelas": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "Pontevedra": { comarca: "Pontevedra", provincia: "Pontevedra" },
    "Vilaboa": { comarca: "Pontevedra", provincia: "Pontevedra" },

    // O Salnés (9)
    "Cambados": { comarca: "O Salnés", provincia: "Pontevedra" },
    "O Grove": { comarca: "O Salnés", provincia: "Pontevedra" },
    "A Illa de Arousa": { comarca: "O Salnés", provincia: "Pontevedra" },
    "Meaño": { comarca: "O Salnés", provincia: "Pontevedra" },
    "Meis": { comarca: "O Salnés", provincia: "Pontevedra" },
    "Ribadumia": { comarca: "O Salnés", provincia: "Pontevedra" },
    "Sanxenxo": { comarca: "O Salnés", provincia: "Pontevedra" },
    "Vilagarcía de Arousa": { comarca: "O Salnés", provincia: "Pontevedra" },
    "Vilanova de Arousa": { comarca: "O Salnés", provincia: "Pontevedra" },

    // Tabeirós - Terra de Montes (2)
    "A Estrada": { comarca: "Tabeirós - Terra de Montes", provincia: "Pontevedra" },
    "Forcarei": { comarca: "Tabeirós - Terra de Montes", provincia: "Pontevedra" },

    // Vigo (11)
    "Baiona": { comarca: "Vigo", provincia: "Pontevedra" },
    "Fornelos de Montes": { comarca: "Vigo", provincia: "Pontevedra" },
    "Gondomar": { comarca: "Vigo", provincia: "Pontevedra" },
    "Mos": { comarca: "Vigo", provincia: "Pontevedra" },
    "Nigrán": { comarca: "Vigo", provincia: "Pontevedra" },
    "Pazos de Borbén": { comarca: "Vigo", provincia: "Pontevedra" },
    "O Porriño": { comarca: "Vigo", provincia: "Pontevedra" },
    "Redondela": { comarca: "Vigo", provincia: "Pontevedra" },
    "Salceda de Caselas": { comarca: "Vigo", provincia: "Pontevedra" },
    "Soutomaior": { comarca: "Vigo", provincia: "Pontevedra" },
    "Vigo": { comarca: "Vigo", provincia: "Pontevedra" },
};

const concelloEntries = Object.entries(INFO_CONCELLO) as [ConcelloId, ConcelloInfo][];

export const COMARCA_POR_CONCELLO = Object.fromEntries(
    concelloEntries.map(([id, info]) => [id, info.comarca])
) as Record<ConcelloId, Comarca>;

export const PROVINCIA_POR_CONCELLO = Object.fromEntries(
    concelloEntries.map(([id, info]) => [id, info.provincia])
) as Record<ConcelloId, Provincia>;

export const CONCELLOS_POR_COMARCA: Record<Comarca, readonly ConcelloId[]> = (() => {
    const mapa = Object.fromEntries(
        COMARCAS.map((comarca) => [comarca, [] as ConcelloId[]])
    ) as Record<Comarca, ConcelloId[]>;

    for (const [id, info] of concelloEntries) {
        mapa[info.comarca].push(id);
    }

    return mapa;
})();

export const CONCELLOS_POR_PROVINCIA: Record<Provincia, readonly ConcelloId[]> = (() => {
    const mapa = Object.fromEntries(
        PROVINCIAS.map((provincia) => [provincia, [] as ConcelloId[]])
    ) as Record<Provincia, ConcelloId[]>;

    for (const [id, info] of concelloEntries) {
        mapa[info.provincia].push(id);
    }

    return mapa;
})();

export const COMARCAS_POR_PROVINCIA: Record<Provincia, readonly Comarca[]> = (() => {
    const mapa = Object.fromEntries(
        PROVINCIAS.map((provincia) => [provincia, [] as Comarca[]])
    ) as Record<Provincia, Comarca[]>;

    for (const comarca of COMARCAS) {
        const primerConcello = CONCELLOS_POR_COMARCA[comarca][0];
        if (primerConcello) {
            mapa[INFO_CONCELLO[primerConcello].provincia].push(comarca);
        }
    }

    return mapa;
})();

export function getConcelloInfo(id: ConcelloId): ConcelloInfo {
    return INFO_CONCELLO[id];
}

export function isConcelloId(value: string): value is ConcelloId {
    return Object.prototype.hasOwnProperty.call(INFO_CONCELLO, value);
}
