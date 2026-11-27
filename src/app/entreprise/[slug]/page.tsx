// src/app/entreprise/[slug]/page.tsx
// Fiche Entreprise officielle style Telecontact.ma

import FichePage, { generateMetadata } from '../../fiche/[slug]/page';

export const revalidate = 1800;

export { generateMetadata };
export default FichePage;
