import { useEffect } from 'react';
import PhonicsApp from '../../phonic/src/App';
import { audioEngine } from '../../phonic/src/audio/audioEngine';
import type { LinkedStudentAccount } from '../../phonic/src/store/AppContext';
import '../styles/phonics-scoped.css';

interface PhonicsViewProps {
  onBackEnglish: () => void;
  studentAccount?: LinkedStudentAccount | null;
}

export function PhonicsView({ onBackEnglish, studentAccount }: PhonicsViewProps) {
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
    <div className="edtechra-phonics-root min-h-screen w-full">
      <PhonicsApp
        onExitToAcademy={onBackEnglish}
        studentAccount={studentAccount}
      />
    </div>
  );
}
