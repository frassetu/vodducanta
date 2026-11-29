-- OPTIONNEL — à lancer une seule fois dans Supabase > SQL Editor.
-- Les chansons dont tu as corrigé les paroles AVANT cette mise à jour ont une date « récente » à tort.
-- Cette commande remet, pour toutes les chansons, la date d'ajout = date de création de la chanson.
-- Effet : « Récents » = les dernières chansons créées avec des paroles.
-- Contrepartie : les paroles ajoutées plus tard à de vieilles chansons ne remontent plus dans Récents
-- (leur vraie date d'ajout n'est pas conservée). Les prochains ajouts, eux, seront bien datés.
update public.chansons
set paroles_updated_at = created_at
where paroles is not null and btrim(paroles) <> '';
