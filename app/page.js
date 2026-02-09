import StickerDisplay from '@/shared/components/StickerDisplay/index.js';
import StickerGallery from '@/shared/components/StickerGallery/index.js';


export default function Home() {
  return (
    <div>Welcome to my app!
      <StickerDisplay />
      <StickerGallery />
    </div>
  );
}
