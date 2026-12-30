import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import icon from '../assets/apps/scene-ruler.svg'
import './SceneRuler.css'

const CONTACT_EMAIL = 'sheldonlikescats@gmail.com'
const PACKAGE_NAME = 'chang.sllj.sceneruler'

type Lang = 'zh' | 'en'
type Section = { title: string; text?: string[]; list?: string[]; after?: string[]; links?: { label: string; href: string }[] }

// Checked against the app's code. If what it sends or stores changes, update this, the in-app page and the store forms.
const PAGE: Record<Lang, {
  html: string; back: string; title: string; updated: string
  lead: string; sections: Section[]; contact: string; contactText: string; developer: string; pkg: string
}> = {
  zh: {
    html: 'zh-Hant', back: '所有 App', title: '隱私政策', updated: '最後更新：2026 年 12 月 30 日',
    lead: '照片只在你的手機上分析，我們收不到。',
    sections: [
      { title: '適用範圍', text: ['這份政策適用於 Sheldon Chang 開發的 SceneRuler，包含 Android 與 iPhone 版。'] },
      { title: '相機與照片', text: ['App 會在手機上分析相機畫面和你選的照片，找出人物、餐點、建築、天空和光線，用來給構圖建議和分數。', '分析過程不連網，照片、畫面和分析結果都不會傳給我們或其他人。App 只判斷畫面裡有沒有人、在哪裡，不辨識是誰。'] },
      { title: '動作感測器', text: ['用來判斷手機有沒有拿正，只在取景時使用，不會存下來。'] },
      {
        title: '存在你手機上的資料',
        list: ['用相機拍的照片，會自動存進 App 內的收藏', '你按下收藏的照片', '每張收藏的情境、分數、地平線位置和時間'],
        after: ['收藏放在 App 專用的空間，其他 App 看不到，也不會備份到雲端。存下的照片不含拍攝地點。', '收藏會留到你刪除為止。可以在 App 裡逐張移除；移除 App 會刪掉全部收藏，請先匯出想留的照片。我們手上沒有你的照片，不需要另外向我們申請刪除。'],
      },
      { title: '匯出與相簿', text: ['按下匯出，會另存一份到你手機的相簿。之後由相簿管理，可能依你的設定同步到雲端。', '從相簿選圖時，App 只拿得到你選的那一張。如果照片放在雲端，系統可能會先下載。'] },
      {
        title: '商店與贊助',
        text: ['所有功能免費。Android 版沒有贊助，也不會連網。', 'iPhone 版可以自願贊助，由 App Store 收款，我們拿不到你的卡號。App 會連線到 App Store 讀取贊助項目和交易狀態，這是 iPhone 版唯一會用到網路的地方。', '你從 Google Play 或 App Store 安裝 App 時，商店會依自己的隱私政策處理帳號、裝置和診斷資料，也會提供我們安裝次數、當機報告這類統計，以及 iPhone 版的交易報表。'],
        links: [{ label: 'Google 隱私政策', href: 'https://policies.google.com/privacy?hl=zh-TW' }, { label: 'Apple 隱私政策', href: 'https://www.apple.com/tw/legal/privacy/' }],
      },
      { title: '沒有帳號、廣告和分析工具', text: ['不需要註冊，也沒有放廣告、追蹤或使用分析工具。我們沒有伺服器，不會販售或分享你的資料。'] },
      { title: '用到的權限', list: ['相機：取景和拍照。不允許也能從相簿選圖', '加入照片（iPhone）：匯出時存進相簿', '動作感測（iPhone）：判斷水平'], after: ['可以隨時在手機設定裡關閉相機、照片和動作權限。'] },
      { title: '寫信給我們', text: ['我們會看到你的信箱和信件內容，只用來回覆你。想刪除來信，寫信告訴我們就可以。請不要寄私人照片。'] },
      { title: '兒童', text: ['這個 App 不是專為 13 歲以下兒童設計。我們不會從 App 收到任何人的個人資料，兒童也一樣。'] },
      { title: '政策更新', text: ['內容有改時，會更新這一頁和上方的日期。'] },
    ],
    contact: '聯絡我們', contactText: '對隱私有疑問，請寫信到：', developer: '開發者', pkg: '套件名稱',
  },
  en: {
    html: 'en', back: 'All apps', title: 'Privacy Policy', updated: 'Last updated: December 30, 2026',
    lead: 'Photos are analysed on your phone only. We never receive them.',
    sections: [
      { title: 'What this covers', text: ['This policy is for SceneRuler, developed by Sheldon Chang, on Android and iPhone.'] },
      { title: 'Camera and photos', text: ['The app analyses the camera view and the photos you choose on your phone. It looks for people, food, buildings, sky and light to suggest a composition and give a score.', 'The analysis works without a connection. Photos, camera frames and results are never sent to us or anyone else. The app only finds whether and where there are people. It does not identify them.'] },
      { title: 'Motion sensors', text: ['Used to tell whether the phone is level while you frame a shot. The readings are not saved.'] },
      {
        title: 'Data stored on your phone',
        list: ['Photos taken with the app, saved automatically to its collection', 'Photos you add to the collection', 'The scene, score, horizon position and time of each saved photo'],
        after: ["The collection is kept in the app's private storage. Other apps cannot see it, and it is not backed up to the cloud. Saved photos do not include where they were taken.", 'It stays until you delete it. You can remove photos one by one in the app. Removing the app deletes the whole collection, so export anything you want to keep first. We hold none of your photos, so there is nothing to request from us.'],
      },
      { title: 'Export and photo library', text: ["Exporting saves a copy to your phone's photo library. From then on the library manages it and may sync it to the cloud, depending on your settings.", 'When you pick a photo, the app only gets the one you picked. If it is stored in the cloud, your phone may download it first.'] },
      {
        title: 'The stores and tips',
        text: ['Every feature is free. The Android app has no tips and does not use the internet.', 'The iPhone app offers optional tips paid through the App Store. We never see your card number. The app connects to the App Store to load the tip options and check purchases, and that is the only thing the iPhone app uses the internet for.', 'When you install the app from Google Play or the App Store, the store handles account, device and diagnostic data under its own privacy policy. It also gives us statistics such as install counts and crash reports, and sales reports for the iPhone app.'],
        links: [{ label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' }, { label: 'Apple Privacy Policy', href: 'https://www.apple.com/legal/privacy/' }],
      },
      { title: 'No accounts, ads or analytics', text: ['There is no sign-up, and the app contains no advertising, tracking or analytics tools. We run no servers and never sell or share your data.'] },
      { title: 'Permissions', list: ['Camera: to frame and take photos. Without it you can still pick photos from your library', 'Add to Photos (iPhone): to save exports', 'Motion (iPhone): to check the level'], after: ['You can turn off camera, photo and motion access in your phone settings at any time.'] },
      { title: 'Writing to us', text: ['We see your email address and message, and use them only to reply. To have your email deleted, just ask. Please do not send private photos.'] },
      { title: 'Children', text: ['This app is not designed specifically for children under 13. We never receive personal data from the app, whether from children or anyone else.'] },
      { title: 'Changes to this policy', text: ['If this policy changes, we will update this page and the date above.'] },
    ],
    contact: 'Contact us', contactText: 'Questions about privacy? Write to:', developer: 'Developer', pkg: 'App package',
  },
}

export default function SceneRulerPrivacyPolicy() {
  const [lang, setLang] = useState<Lang>(() => navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en')
  const t = PAGE[lang]

  useEffect(() => {
    const title = document.title
    document.title = `${t.title} — SceneRuler`
    return () => { document.title = title }
  }, [t])

  return (
    <div className="sr-page" lang={t.html}>
      <nav className="sr-bar">
        <Link to="/">{t.back}</Link>
        <div className="sr-lang">
          <button type="button" lang="zh-Hant" aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>中文</button>
          <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
        </div>
      </nav>
      <header className="sr-head">
        <img src={icon} alt="" />
        <p className="sr-name">SceneRuler</p>
        <h1>{t.title}</h1>
        <p className="sr-lead">{t.lead}</p>
        <p className="sr-date">{t.updated}</p>
      </header>
      <main className="sr-body">
        {t.sections.map(s => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <div>
              {s.text?.map(p => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map(i => <li key={i}>{i}</li>)}</ul>}
              {s.after?.map(p => <p key={p}>{p}</p>)}
              {s.links?.map(l => <p key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></p>)}
            </div>
          </section>
        ))}
        <section>
          <h2>{t.contact}</h2>
          <div>
            <p>{t.contactText} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p className="sr-date">{t.developer}: Sheldon Chang<br />{t.pkg}: {PACKAGE_NAME}</p>
          </div>
        </section>
      </main>
    </div>
  )
}
