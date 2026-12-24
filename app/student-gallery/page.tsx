import { SiteLayout } from '../../src/App';
import { createPageMetadata } from '../../src/lib/metadata';
import { StudentGalleryPage } from '../../src/views/StudentGalleryPage';

export const metadata = createPageMetadata({ title: 'Student Gallery | Future Edu Group', description: 'Explore illustrative images representing Future Edu Group learning programs.', path: '/student-gallery' });

export default function StudentGalleryRoute() {
  return <SiteLayout><StudentGalleryPage /></SiteLayout>;
}
