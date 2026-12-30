import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import PrivacyPolicy from './components/PrivacyPolicy'
import KoreanCoachPrivacyPolicy from './components/KoreanCoachPrivacyPolicy'
import KnockedOutPrivacyPolicy from './components/KnockedOutPrivacyPolicy'
import SceneRulerPrivacyPolicy from './components/SceneRulerPrivacyPolicy'
import AppLanding from './components/AppLanding'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<AppLanding />} />
        <Route path="/home-asset-keeper" element={<PrivacyPolicy />} />
        <Route path="/korean-coach" element={<KoreanCoachPrivacyPolicy />} />
        <Route path="/knocked-out" element={<KnockedOutPrivacyPolicy />} />
        <Route path="/scene-ruler" element={<SceneRulerPrivacyPolicy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
