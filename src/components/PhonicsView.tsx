import { useEffect } from 'react';
import PhonicsApp from '../../phonic/src/App';
import type { AppRoute } from '../../phonic/src/components/layout/AppShell';
import { audioEngine } from '../../phonic/src/audio/audioEngine';
import type { LinkedStudentAccount } from '../../phonic/src/store/AppContext';
import '../styles/phonics-scoped.css';

interface PhonicsViewProps {
  onBackEnglish: () => void;
  studentAccount?: LinkedStudentAccount | null;
  initialRoute?: AppRoute;
  backLabel?: string;
}

export function PhonicsView({
  onBackEnglish,
  studentAccount,
  initialRoute,
  backLabel = 'Back to Library',
}: PhonicsViewProps) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'EdTechra Phonics Adventures — EdTechra Kids Academy';
    return () => {
      document.title = prevTitle;
      try {
        audioEngine.stopSpeech();
        audioEngine.stopTraceBrushSound();
      } catch {
        // Ignore audio cleanup issues when leaving route
      }
    };
  }, []);

  return (
    <div className="edtechra-phonics-root w-full">
      <PhonicsApp
        onExitToAcademy={onBackEnglish}
        studentAccount={studentAccount}
        initialRoute={initialRoute}
        backLabel={backLabel}
      />
    </div>
  );
}
