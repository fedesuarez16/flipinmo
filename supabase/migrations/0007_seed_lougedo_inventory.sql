-- Migration: 0007_seed_lougedo_inventory
-- Replaces the demo inventory with the 5 properties published on
-- https://lougedoprop.com/propiedades (scraped 2026-11-27). All are sales in USD.
--
-- How to apply: paste into the Supabase SQL Editor and run.
-- DESTRUCTIVE: wipes inventory_items before inserting.

begin;

delete from inventory_items;

insert into inventory_items
  (type, title, location, zona, price, currency, bedrooms, bathrooms, area_m2, description, features, status, meta)
values
(
  'ph',
  'Venta PH dúplex 3 ambientes con cochera, patio y parrilla — Islas Malvinas al 3700',
  'Islas Malvinas al 3700, Carapachay, Vicente López, Zona Norte GBA',
  'Zona Norte',
  158000, 'USD', 2, 1, 128,
  'Dúplex de 3 ambientes en Carapachay. PB: cochera descubierta al frente para un vehículo grande, living amplio con guardado bajo escalera y toilette, cocina con comedor diario, barra desayunadora (conexiones para lavavajillas y freezer), mesada de granito. Galería con lavadero y cuarto de herramientas; patio con parrilla grande y conexión de gas. PA: 2 dormitorios con placares empotrados y baño completo. Altillo amplio que puede ser 3er dormitorio o escritorio. A 3 cuadras de los centros comerciales de Villa Adelina y Carapachay, acceso a Panamericana por Rafael Obligado, cerca de la estación Villa Adelina (Belgrano Norte). Terreno 80 m², cubierta 80 m², descubierta 40 m², semicubierta 8 m². 15 años de antigüedad, estado muy bueno, habitada, orientación este, al frente, zonificación R2. Apto crédito. Tour 360° disponible.',
  array['apto crédito','cochera','patio','parrilla','jardín','galería','lavadero','altillo','toilette','aire acondicionado','calefacción individual','apto mascotas','luminoso','gas natural','cloaca','tour 360'],
  'available',
  '{"ref":"LPH14449406","ambientes":3,"toilettes":1,"cocheras":1,"plantas":2,"antiguedad":"15 años","condicion":"Muy bueno","situacion":"Habitada","orientacion":"Este","apto_credito":true,"operacion":"venta","url":"https://lougedoprop.com/propiedades/ph-carapachay-islas-malvinas-al-3700-14449406/","image":"https://www.lougedoprop.com/_astro/a792ab06c319.Bcj_BHsh_Zo0DTY.jpg"}'::jsonb
),
(
  'house',
  'Venta casa dúplex 5 ambientes a estrenar — Belisario Roldán al 3600',
  'Belisario Roldán al 3600, Carapachay, Vicente López, Zona Norte GBA',
  'Zona Norte',
  239000, 'USD', 4, 3, 175,
  'Dúplex de 5 ambientes a estrenar en Carapachay, terreno 4 x 27,5 con 155 m² cubiertos. PB: cochera, living, toilette, cocina con comedor diario, galería y jardín al fondo. Planta intermedia: 3 dormitorios (1 en suite con vestidor) y baño compartido. Planta superior: playroom o 4to dormitorio con baño completo y terrazas al frente y contrafrente. Losas de hormigón, calefacción por radiadores con caldera dual, vidrios DVH, porcelanato símil madera, grifería de primera. Terreno 112 m², cubierta 155 m², descubierta 55 m², semicubierta 20 m². 3 plantas, vacía, orientación oeste. Imágenes ilustrativas (render).',
  array['a estrenar','cochera','jardín','terraza','galería','vestidor','suite','playroom','lavadero','toilette','calefacción por radiadores','vidrios DVH','gas natural','cloaca'],
  'available',
  '{"ref":"LHO7678623","ambientes":5,"toilettes":1,"cocheras":1,"plantas":3,"antiguedad":"A estrenar","condicion":"Excelente","situacion":"Vacía","orientacion":"Oeste","apto_credito":false,"operacion":"venta","url":"https://lougedoprop.com/propiedades/casa-carapachay-belisario-roldan-al-3600-7678623/","image":"https://www.lougedoprop.com/_astro/00a-frente.BiskI8IU_fCO7d.jpg"}'::jsonb
),
(
  'apartment',
  'Venta departamento 3 ambientes con terraza y cochera — Maure al 3300, Piso 3',
  'Maure al 3300, Piso 3, Colegiales, CABA',
  'CABA',
  380000, 'USD', 2, 1, 145,
  'Departamento de 3 ambientes en Colegiales, piso 3 al frente, orientación noroeste. Living comedor, cocina con comedor diario, 2 dormitorios, baño y toilette, balcón y terraza. Cochera subterránea. Aire acondicionado individual, calefacción por aire, muy luminoso. Cubierta 100 m², descubierta 45 m². 5 años de antigüedad, estado excelente. Actualmente con inquilino. Expensas $150.000.',
  array['cochera subterránea','balcón','terraza','toilette','aire acondicionado','luminoso','al frente','cloaca'],
  'available',
  '{"ref":"LAP7643970","ambientes":3,"toilettes":1,"cocheras":1,"antiguedad":"5 años","condicion":"Excelente","situacion":"Con inquilino","orientacion":"Noroeste","expensas":"$150.000","apto_credito":false,"operacion":"venta","url":"https://lougedoprop.com/propiedades/departamento-colegiales-maure-al-3300-7643970/","image":"https://www.lougedoprop.com/_astro/01.BZozgvId_Z2rXuKj.jpg"}'::jsonb
),
(
  'house',
  'Venta casa dúplex 5 ambientes a estrenar — Joaquín V. González al 1400',
  'Joaquín V. González al 1400, Villa Adelina, San Isidro, Zona Norte GBA',
  'Zona Norte',
  295000, 'USD', 4, 3, 160,
  'Dúplex de 5 ambientes a estrenar en Villa Adelina, construcción categoría AAA, terreno 5 x 27,4. PB: cochera con portón levadizo automático, living, toilette, cocina con comedor diario, galería y jardín. Planta intermedia: 3 dormitorios (1 en suite con vestidor) y baño compartido. Planta superior: playroom o 4to dormitorio con baño y terrazas al frente y contrafrente. Losas de hormigón, radiadores con caldera dual, vidrios DVH, porcelanato símil madera, aire acondicionado. Terreno 137,5 m², cubierta 150 m², descubierta 100 m², semicubierta 10 m². Vacía, orientación oeste. Apto crédito. Tour 360° disponible.',
  array['a estrenar','apto crédito','cochera','jardín','terraza','galería','vestidor','suite','playroom','lavadero','toilette','aire acondicionado','calefacción por radiadores','vidrios DVH','luminoso','gas natural','cloaca','tour 360'],
  'available',
  '{"ref":"LHO7605051","ambientes":5,"toilettes":1,"cocheras":1,"plantas":3,"antiguedad":"A estrenar","condicion":"Excelente","situacion":"Vacía","orientacion":"Oeste","apto_credito":true,"operacion":"venta","url":"https://lougedoprop.com/propiedades/casa-villa-adelina-joaquin-v-gonzalez-al-1400-7605051/","image":"https://www.lougedoprop.com/_astro/1fb7b271ceea.BW1m70sc_Z109WY4.jpg"}'::jsonb
),
(
  'ph',
  'Venta PH dúplex 3 ambientes con jardín — Islas Malvinas al 3700',
  'Islas Malvinas al 3700, Carapachay, Vicente López, Zona Norte GBA',
  'Zona Norte',
  139500, 'USD', 2, 1, 80,
  'Dúplex de 3 ambientes en Carapachay. Living con toilette bajo escalera, cocina con bajo mesada y comedor diario, galería semicubierta con conexión para lavarropas, jardín. Planta alta: 2 dormitorios con placares completos y baño completo. Altillo y baulera. Cerca de las estaciones Carapachay y Villa Adelina (Belgrano Norte), Panamericana y General Paz. Terreno 75 m², cubierta 70 m², descubierta 50 m², semicubierta 10 m². 15 años, estado excelente, vacía, orientación este, al frente. Apto crédito. Gastos: ABL $25.000, AYSA $22.000, ARBA anual 2026 $45.000. Tour 360° y videos disponibles.',
  array['apto crédito','cochera','jardín','galería','altillo','baulera','toilette','calefacción individual','luminoso','gas natural','cloaca','tour 360'],
  'available',
  '{"ref":"LPH7573083","ambientes":3,"toilettes":1,"cocheras":1,"plantas":2,"antiguedad":"15 años","condicion":"Excelente","situacion":"Vacía","orientacion":"Este","apto_credito":true,"operacion":"venta","url":"https://lougedoprop.com/propiedades/ph-carapachay-islas-malvinas-al-3700-7573083/","image":"https://www.lougedoprop.com/_astro/02.BvH8t99t_hmRNu.jpg"}'::jsonb
);

commit;
