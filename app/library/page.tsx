import { getPublishedStories } from '@/lib/public-data';
import StoryGrid from '@/components/StoryGrid';
export const revalidate=60;
export default async function LibraryPage(){const stories=await getPublishedStories();return <main className="wrap"><div className="pagehead"><div className="eyebrow">Tàng thư</div><h1>Thư viện truyện</h1><p className="muted">Những thế giới đang chờ được khám phá.</p></div><StoryGrid stories={stories}/></main>}