-- Taisa Properties: sample data (CR-09). Generated from src/lib/listings/sample-data.ts.
-- Safe to run more than once: existing rows are left alone.

insert into public.land_listings
  (slug, kind, title, summary, description, county, town, category, size_acres, price_kes, parcel_status, publication_status, is_sample)
values
  ('sample-development-a', 'development', 'Sample Development A', 'A sample residential development with six plots.', 'This is sample content used to build and test the site. It does not describe a real property.', 'Kajiado', 'Kitengela', 'residential', null, null, null, 'published', true),
  ('sample-development-b', 'development', 'Sample Development B', 'A sample mixed-use development with five plots.', 'This is sample content used to build and test the site. It does not describe a real property.', 'Machakos', 'Athi River', 'mixed-use', null, null, null, 'published', true),
  ('sample-parcel-1', 'parcel', 'Sample Parcel 1', 'A sample agricultural parcel of five acres.', 'This is sample content used to build and test the site. It does not describe a real property.', 'Nakuru', 'Naivasha', 'agricultural', 5, 7500000, 'available', 'published', true),
  ('sample-parcel-2', 'parcel', 'Sample Parcel 2', 'A sample residential parcel of half an acre.', 'This is sample content used to build and test the site. It does not describe a real property.', 'Kilifi', 'Kilifi', 'residential', 0.5, 3500000, 'available', 'published', true),
  ('sample-parcel-3', 'parcel', 'Sample Parcel 3', 'A sample agricultural parcel of ten acres.', 'This is sample content used to build and test the site. It does not describe a real property.', 'Laikipia', 'Nanyuki', 'agricultural', 10, 12000000, 'reserved', 'published', true),
  ('sample-parcel-4', 'parcel', 'Sample Parcel 4', 'A sample commercial parcel of a quarter acre.', 'This is sample content used to build and test the site. It does not describe a real property.', 'Kajiado', 'Ongata Rongai', 'commercial', 0.25, 9000000, 'sold', 'published', true),
  ('sample-draft-hidden', 'parcel', 'Sample Draft (hidden)', 'A draft listing used to test that drafts stay private.', 'This draft must never appear on the public site.', 'Kajiado', 'Kitengela', 'residential', 1, 1000000, 'available', 'draft', true)
on conflict (slug) do nothing;

insert into public.development_plots (listing_id, plot_number, size_acres, price_kes, status)
select listing.id, plot.plot_number, plot.size_acres, plot.price_kes, plot.status::public.plot_status
from (values
  ('sample-development-a', 'A-01', 0.125, 1200000, 'available'),
  ('sample-development-a', 'A-02', 0.125, 1200000, 'available'),
  ('sample-development-a', 'A-03', 0.125, 1300000, 'reserved'),
  ('sample-development-a', 'A-04', 0.25, 2400000, 'available'),
  ('sample-development-a', 'A-05', 0.25, 2500000, 'sold'),
  ('sample-development-a', 'A-06', 0.5, 4800000, 'available'),
  ('sample-development-b', 'B-01', 0.1, 2000000, 'available'),
  ('sample-development-b', 'B-02', 0.1, 2000000, 'sold'),
  ('sample-development-b', 'B-03', 0.15, 3100000, 'sold'),
  ('sample-development-b', 'B-04', 0.2, 4000000, 'reserved'),
  ('sample-development-b', 'B-05', 0.2, 4200000, 'available')
) as plot (slug, plot_number, size_acres, price_kes, status)
join public.land_listings as listing on listing.slug = plot.slug
on conflict (listing_id, plot_number) do nothing;
