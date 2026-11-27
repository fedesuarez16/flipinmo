-- Migration: 0008_inventory_tour_360
-- Adds the Kuula 360° virtual tour link (meta.tour_360) to the Lougedo
-- properties that publish one. Non-destructive jsonb merge; idempotent.

update inventory_items set meta = meta || '{"tour_360":"https://kuula.co/share/collection/7ddGK?logo=0&info=0&fs=1&vr=1&sd=1&thumbs=1"}'::jsonb where meta->>'ref' = 'LPH14449406';
update inventory_items set meta = meta || '{"tour_360":"https://kuula.co/share/collection/7MZPv?logo=0&info=0&fs=1&vr=1&sd=1&thumbs=1"}'::jsonb where meta->>'ref' = 'LPH7573083';
update inventory_items set meta = meta || '{"tour_360":"https://kuula.co/share/collection/7TzQl?logo=0&info=0&fs=1&vr=1&sd=1&thumbs=1"}'::jsonb where meta->>'ref' = 'LHO7605051';
