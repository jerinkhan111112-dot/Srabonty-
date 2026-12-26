import { useCallback, useState } from 'react';
import { AmbientBackdrop, type BackdropMode } from './components/AmbientBackdrop';
import { SceneCutenessLoader } from './components/SceneCutenessLoader';
import { SceneFinalGallery } from './components/SceneFinalGallery';
import { SceneIntroCalendar } from './components/SceneIntroCalendar';
import { SceneJustForYou } from './components/SceneJustForYou';

type SceneId = 'intro' | 'loader' | 'messages' | 'gallery';

export function App() {
  const [scene, setScene] = useState<SceneId>('intro');
  const [replayCount, setReplayCount] = useState<number>(0);

  const backdropMode: BackdropMode =
    scene === 'intro' ? 'celebration' : scene === 'gallery' ? 'hearts' : 'ambient';

  const handleToLoader = useCallback(() => setScene('loader'), []);
  const handleToMessages = useCallback(() => setScene('messages'), []);
  const handleToGallery = useCallback(() => setScene('gallery'), []);
  const handleReplay = useCallback(() => {
    setReplayCount((c) => c + 1);
    setScene('intro');
  }, []);

  return (
    <main className="velvet-bg relative min-h-screen w-full overflow-x-hidden">
      <AmbientBackdrop mode={backdropMode} />

      {scene === 'intro' && (
        <SceneIntroCalendar key={`intro-${replayCount}`} onNext={handleToLoader} />
      )}
      {scene === 'loader' && (
        <SceneCutenessLoader key={`loader-${replayCount}`} onComplete={handleToMessages} />
      )}
      {scene === 'messages' && (
        <SceneJustForYou key={`messages-${replayCount}`} onNext={handleToGallery} />
      )}
      {scene === 'gallery' && (
        <SceneFinalGallery key={`gallery-${replayCount}`} onReplay={handleReplay} />
      )}
    </main>
  );
}

export default App;
