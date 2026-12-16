/* =====================================================================
   CONFIGURACIÓN — App de labores de ARÁNDANO.
   Aquí se cambian fincas, lotes, operarios, líder y labores.
   meta = rendimiento esperado POR HORA efectiva (null = sin meta aún).
   ===================================================================== */
const CONFIG = {
  EMPRESA: "Mil Colinas",
  TITULO: "🫐 Labores Arándano",
  // Pegue aquí, entre las comillas, la dirección del Apps Script de la Google Sheet de ARÁNDANO:
  SYNC_URL: "https://script.google.com/macros/s/AKfycbykJ9eEQE-0yyQVRaJUOOLE8tJuL1ge4PKwz64Q3DQsJLg6IatXLU8rgqwdi0cKYbXfeA/exec",
  // Dirección del Apps Script de PROGRAMACIÓN (la misma para aguacate y arándano). Vacío = se guarda solo en el celular.
  PROG_URL: "https://script.google.com/macros/s/AKfycbwyokxmVEdNOlhlk-JdqIxiFSXaA3ND16oXyc-4pm7y68a5AB2saj_jsIZMeaTpfK9u2Q/exec",
  JORNADA_H: 8.5,   // horas de un jornal, para estimar jornales
  UNIDADES: ["plantas","bolsas","panelas","kg","g","canastillas","camas","metros","m²","válvulas","puntos","litros","bombadas","tanques","bultos","trampas","viajes","m³"],

  LABORES: {
    "Arándano": [
      // Sustrato y siembra
      {c:"A01", n:"Lavado de sustrato",                                     u:"bolsas",   meta:null},
      {c:"A36", n:"Llenado de bolsas",                                      u:"bolsas",   meta:null},
      {c:"A02", n:"Desarmar panelas",                                       u:"panelas",  meta:null},
      {c:"A03", n:"Siembra",                                                u:"plantas",  meta:null},
      {c:"A37", n:"Resiembra",                                              u:"plantas",  meta:null},
      // Riego y fertirriego
      {c:"A04", n:"Toma de datos: CE, pH, aforos y lectura de drenajes",    u:"puntos",   meta:null},
      {c:"A05", n:"Preparar tanques",                                       u:"tanques",  meta:null},
      {c:"A06", n:"Pesaje de fertilizantes",                                u:"kg",       meta:null},
      {c:"A07", n:"Revisión de sistema de riego (goteros tapados, desconectados)", u:"camas", meta:null},
      {c:"A08", n:"Mantenimiento de sistema de riego (abrir válvulas, abrir tapones, lavado del sistema)", u:"válvulas", meta:null},
      {c:"A39", n:"Lavado de filtros y tanques",                            u:"",         meta:null},
      // Podas y manejo de planta
      {c:"A09", n:"Despunte",                                               u:"plantas",  meta:null},
      {c:"A10", n:"Poda de mesa",                                           u:"plantas",  meta:null},
      {c:"A11", n:"Poda continua",                                          u:"plantas",  meta:null},
      {c:"A12", n:"Poda de ramillas",                                       u:"plantas",  meta:null},
      {c:"A13", n:"Poda de formación",                                      u:"plantas",  meta:null},
      {c:"A14", n:"Cicatrización de podas",                                 u:"plantas",  meta:null},
      {c:"A38", n:"Recoger y sacar material de poda",                       u:"plantas",  meta:null},
      {c:"A15", n:"Desflore",                                               u:"plantas",  meta:null},
      {c:"A16", n:"Desfrute",                                               u:"plantas",  meta:null},
      // Sanidad
      {c:"A17", n:"Monitoreo de plagas y enfermedades",                     u:"plantas",  meta:null},
      {c:"A18", n:"Tanquear motobomba",                                     u:"tanques",  meta:null},
      {c:"A19", n:"Fumigar con estacionaria",                               u:"plantas",  meta:null},
      {c:"A20", n:"Fumigar con bomba de espalda",                           u:"bombadas", meta:null},
      {c:"A21", n:"Drench",                                                 u:"plantas",  meta:null},
      {c:"A22", n:"Aplicación de herbicida",                                u:"bombadas", meta:null},
      // Malezas y guadaña
      {c:"A23", n:"Desmalezar bolsas",                                      u:"bolsas",   meta:null},
      {c:"A24", n:"Desmalezar surcos y caminos",                            u:"metros",   meta:null},
      {c:"A25", n:"Guadañar camino central",                                u:"metros",   meta:null},
      {c:"A26", n:"Guadañar por parejo",                                    u:"m²",       meta:null},
      {c:"A27", n:"Guadañar caminos",                                       u:"metros",   meta:null},
      {c:"A28", n:"Guadañar zonas comunes",                                 u:"m²",       meta:null},
      {c:"A29", n:"Guadañar perímetro de invernadero",                      u:"metros",   meta:null},
      // Cosecha y poscosecha
      {c:"A30", n:"Cosecha",                                                u:"kg",       meta:null},
      {c:"A31", n:"Pesar y empacar arándano",                               u:"kg",       meta:null},
      {c:"A40", n:"Cargue y descargue de insumos o fruta",                  u:"viajes",   meta:null},
      // Infraestructura y generales
      {c:"A32", n:"Hacer zanjas",                                           u:"metros",   meta:null},
      {c:"A33", n:"Mantenimiento de vías",                                  u:"metros",   meta:null},
      {c:"A34", n:"Mantenimiento de invernadero",                           u:"",         meta:null},
      {c:"A35", n:"Orden y aseo",                                           u:"",         meta:null},
      {c:"A41", n:"Caminos en lotes (retroexcavadora)",                    u:"metros",  meta:null},
      {c:"A42", n:"Mantenimiento de vías con retroexcavadora",            u:"metros",  meta:null},
      {c:"A43", n:"Reservorios (retroexcavadora)",                        u:"m³",      meta:null},
      {c:"A99", n:"Otra (describir en observaciones)",                      u:"",         meta:null}
    ]
  },

  // San Luis Blue y Silver Own Berries (Mesopotamia) comparten operarios.
  // Rendimientos en PLANTAS por hora y por día:
  //  - plantas y bolsas cuentan 1 planta cada una.
  //  - válvulas se pasan a plantas con las plantas por válvula (o por bloque en El Carmen).
  JORNAL_H: 8.5,
  PLANTAS_VALVULA: {
    // Plantas reales por válvula o bloque (inventario dic-2026). "" = promedio, si no se indica válvula.
    "El Carmen": {"Bloque 1A":824, "Bloque 1B":916, "Bloque 2":963, "Bloque 3":147, "":713},        // 2.850 (inventario 4-5 dic)
    "Paltacs": {"Paltacs 1 - Válvula 6":1148, "Paltacs 1 - Válvula 7":948, "Paltacs 1 - Válvula 8":840,
                "Paltacs 2 - Válvula 1":683, "Paltacs 2 - Válvula 2":527, "Paltacs 2 - Válvula 3":747, "Paltacs 2 - Válvula 4":498,
                "Paltacs 2 - Válvula 5":555, "Paltacs 2 - Válvula 6":513, "Paltacs 2 - Válvula 7":345,
                "Paltacs 1":979, "Paltacs 2":553, "":680},                                      // 2.936 + 3.868
    "San Luis Blue": {"Válvula 1":1371, "Válvula 2":1388, "Válvula 3":1419, "Válvula 4":1298, "Válvula 5":1107,
                      "Válvula 6":1314, "Válvula 7":1492, "Válvula 8":1321, "Válvula 9":659, "Válvula 10":596, "":1197},   // 11.965
    "Silver Own Berries": {"Válvula 1":1189, "Válvula 2":1210, "Válvula 3":1140, "Válvula 4":1016, "Válvula 5":1257,
                           "Válvula 6":1044, "Válvula 7":1187, "Válvula 8":880, "Válvula 9":1050, "Válvula 10":734, "":1071} // 10.707
  },


  // Programación conjunta de Paltacs: labores y lotes del OTRO cultivo (para programar los dos en una sola semana).
  OTRO_CULTIVO: {"cultivo":"Aguacate Hass","labores":[{"c":"H01","n":"Herbicida en plateo","u":"árboles"},{"c":"H02","n":"Herbicida por surco","u":"árboles"},{"c":"H03","n":"Herbicida en área completa","u":"m²"},{"c":"H04","n":"Deshierba manual de platos","u":"árboles"},{"c":"H05","n":"Guadaña por parejo","u":"árboles"},{"c":"H06","n":"Guadaña en bandas","u":"árboles"},{"c":"H07","n":"Guadaña de vías, bordes y zonas comunes","u":"metros"},{"c":"H08","n":"Fertilización granulada","u":"árboles"},{"c":"H09","n":"Enmiendas (cal)","u":"árboles"},{"c":"H10","n":"Materia orgánica","u":"árboles"},{"c":"H30","n":"Descompactación","u":"árboles"},{"c":"H11","n":"Mulch","u":"árboles"},{"c":"H12","n":"Despunte","u":"árboles"},{"c":"H13","n":"Poda (realce, abrir centro, altura, sanitaria)","u":"árboles"},{"c":"H14","n":"Poda sencilla (una rama)","u":"árboles"},{"c":"H15","n":"Sellado y cicatrización","u":"árboles"},{"c":"H29","n":"Recolección de madera de podas","u":"árboles"},{"c":"H27","n":"Drench","u":"árboles"},{"c":"H28","n":"Control de hormiga arriera","u":"hormigueros"},{"c":"H16","n":"Monitoreo de plagas y enfermedades","u":"árboles"},{"c":"H17","n":"Tanqueo de dron","u":"ha"},{"c":"H31","n":"Piloto de dron","u":"ha"},{"c":"H18","n":"Aspersión / fumigación con estacionaria","u":"árboles"},{"c":"H19","n":"Cosecha","u":"canastillas"},{"c":"H20","n":"Cargue y descargue de canastillas o fruta","u":"canastillas"},{"c":"H21","n":"Ahoyado","u":"hoyos"},{"c":"H22","n":"Mecanización por punto","u":"puntos"},{"c":"H23","n":"Siembra","u":"árboles"},{"c":"H24","n":"Mantenimiento de vías (cunetas, embalastrado, zanjas)","u":"metros"},{"c":"H25","n":"Mantenimiento de drenajes","u":"metros"},{"c":"H26","n":"Infraestructura","u":""},{"c":"H32","n":"Caminos en lotes (retroexcavadora)","u":"metros"},{"c":"H33","n":"Mantenimiento de vías con retroexcavadora","u":"metros"},{"c":"H34","n":"Reservorios (retroexcavadora)","u":"m³"},{"c":"H99","n":"Otra (describir en observaciones)","u":""}],"paltacs":{"lotes":["Lote 1","Lote 2","Lote 3","Lote 4"],"operarios":["John","Marta","Diana Herrera","Edwin","James","Don José"],"lider":"Felipe"}},

  FINCAS: [
    {nombre:"El Carmen", cultivo:"Arándano", lider:"Juliana",
     lotes:["Bloque 1A","Bloque 1B","Bloque 2","Bloque 3"],
     operarios:["Guillermo","Don José"]},
    {nombre:"Paltacs", cultivo:"Arándano", lider:"Juliana",
     lotes:["Paltacs 1 - Válvula 6","Paltacs 1 - Válvula 7","Paltacs 1 - Válvula 8",
            "Paltacs 2 - Válvula 1","Paltacs 2 - Válvula 2","Paltacs 2 - Válvula 3","Paltacs 2 - Válvula 4",
            "Paltacs 2 - Válvula 5","Paltacs 2 - Válvula 6","Paltacs 2 - Válvula 7"],
     operarios:["Marta","John","Diana Herrera","Don José"]},
    {nombre:"San Luis Blue", cultivo:"Arándano", lider:"Juliana",
     lotes:["Válvula 1","Válvula 2","Válvula 3","Válvula 4","Válvula 5","Válvula 6","Válvula 7","Válvula 8","Válvula 9","Válvula 10"],
     operarios:["Lina","Diana","Neobadis","Fabián","Santiago","Juan Camilo","Don José"]},
    {nombre:"Silver Own Berries", cultivo:"Arándano", lider:"Juliana",
     lotes:["Válvula 1","Válvula 2","Válvula 3","Válvula 4","Válvula 5","Válvula 6","Válvula 7","Válvula 8","Válvula 9","Válvula 10"],
     operarios:["Lina","Diana","Neobadis","Fabián","Santiago","Juan Camilo","Don José"]}
  ]
};
/* ===================================================================== */
