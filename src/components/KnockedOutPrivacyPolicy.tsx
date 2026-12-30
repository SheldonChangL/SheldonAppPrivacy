import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import cast from '../assets/knocked-out/cast.webp'
import logoZh from '../assets/knocked-out/logo-zh.webp'
import logoEn from '../assets/knocked-out/logo-en.webp'
import './KnockedOut.css'

const CONTACT_EMAIL = 'sheldonlikescats@gmail.com'
const PACKAGE_NAME = 'chang.sllj.knockedout'

type Lang = 'zh' | 'en'
type Section = { title: string; text?: string[]; list?: string[]; after?: string[]; link?: { label: string; href: string } }

// Checked against the game's code. If what it sends or stores changes, update this and the in-game page.
const PAGE: Record<Lang, {
  html: string; back: string; name: string; title: string; updated: string
  lead: string; sections: Section[]; contact: string; contactText: string; developer: string; pkg: string
}> = {
  zh: {
    html: 'zh-Hant', back: '所有 App', name: '一言不合就X', title: '隱私政策', updated: '最後更新：2026 年 12 月 30 日',
    lead: '我們不會從遊戲收到你的個人資料。',
    sections: [
      { title: '適用範圍', text: ['這份政策適用於 Sheldon Chang 開發的手機遊戲《一言不合就X》（英文名 Knocked Out of Nowhere）。'] },
      { title: '沒有帳號、廣告和分析工具', text: ['遊戲不會把資料傳到網際網路，也沒有放第三方的廣告或追蹤工具。我們沒有伺服器，收不到你的遊戲資料，也不會賣給任何人。'] },
      { title: '找房間', text: ['會向同一個 Wi-Fi 或熱點的裝置詢問有沒有房間，詢問內容不含你的資料。'] },
      {
        title: '多人對戰',
        text: ['手機之間會直接傳遞這些資料，只在同一個 Wi-Fi 或熱點內：'],
        list: ['遊戲資料：選的角色、操作、對戰狀態', '裝置名稱（手機型號），讓附近的人認得是誰開的房間', '區域網路位址和隨機產生的座位代碼，用來連線和斷線後接回來'],
        after: ['開房或加入房間，就會把這些資料傳給同房的玩家。開房時，同一個網路上的其他裝置也看得到你的裝置名稱。', '房主的手機會把戰況備份給同房的手機，房主離開才能接著打。備份只暫存在記憶體，離開房間或關掉遊戲就消失。'],
      },
      {
        title: '資料安全',
        text: ['存在手機上的資料放在遊戲專用的空間，不會備份到雲端。', '手機之間的連線沒有加密，請在信任的 Wi-Fi 或熱點上玩。'],
      },
      {
        title: '存在你手機上的資料',
        list: ['設定、語言、戰績', '上次加入的房間位址', '還沒打完的對戰：單人暫停時的戰況，或多人對戰的重新連線資料。打完或離開就刪'],
        after: ['設定、戰績和房間位址會留到你刪除為止。沒打完的對戰，單人保留一天，多人保留五分鐘，過期的會在下次開遊戲時刪除。', '想全部刪除，清除 App 資料或移除 App 就可以。我們手上沒有你的遊戲資料，不需要另外向我們申請。'],
      },
      {
        title: 'Google Play 與來信',
        text: ['從 Google Play 下載時，Google 會依它自己的隱私政策處理資料，也可能提供我們安裝次數、當機報告這類統計，內容不會指出你是誰。', '你寫信給我們時，我們會看到你的信箱和信件內容，只用來回覆你。想刪除來信，寫信告訴我們就可以。'],
        link: { label: 'Google 隱私政策', href: 'https://policies.google.com/privacy?hl=zh-TW' },
      },
      { title: '用到的權限', list: ['網路：連附近的手機', '震動'] },
      { title: '兒童', text: ['這款遊戲不是專為 13 歲以下兒童設計。我們不會從遊戲收到任何人的個人資料，兒童也一樣。'] },
      { title: '政策更新', text: ['內容有改時，會更新這一頁和上方的日期。'] },
    ],
    contact: '聯絡我們', contactText: '對隱私有疑問，請寫信到：', developer: '開發者', pkg: '套件名稱',
  },
  en: {
    html: 'en', back: 'All apps', name: 'Knocked Out of Nowhere', title: 'Privacy Policy', updated: 'Last updated: December 30, 2026',
    lead: 'We never receive your personal data from the game.',
    sections: [
      { title: 'What this covers', text: ['This policy is for the mobile game Knocked Out of Nowhere (一言不合就X), developed by Sheldon Chang.'] },
      { title: 'No accounts, ads or analytics', text: ["The game sends nothing over the internet and contains no third-party ad or tracking tools. We run no servers, so we never receive your game data and never sell it."] },
      { title: 'Finding rooms', text: ['The game asks devices on the same Wi-Fi or hotspot whether they have a room open. The question contains nothing about you.'] },
      {
        title: 'Multiplayer',
        text: ['Phones send this directly to each other, only on the same Wi-Fi or hotspot:'],
        list: ['Game data: your fighter, your inputs and the state of the match', 'Your device name (phone model), so people nearby can tell whose room it is', 'Local network addresses and a random seat code, used to connect and to get back in after a drop'],
        after: ['Opening or joining a room shares this with the players in it. When you open a room, other devices on the same network can also see your device name.', "The host's phone backs up the match to the other phones in the room, so play can go on if the host leaves. The backup is kept in memory only and is gone once you leave the room or close the game."],
      },
      {
        title: 'Security',
        text: ["Data on your phone is kept in the game's private storage and is not backed up to the cloud.", 'Connections between phones are not encrypted. Play on Wi-Fi or hotspots you trust.'],
      },
      {
        title: 'Data stored on your phone',
        list: ['Settings, language and your record', 'The address of the last room you joined', 'An unfinished match: the state of a paused solo match, or the details needed to rejoin a multiplayer one. Removed once it ends or you leave'],
        after: ['Settings, records and the room address stay until you delete them. An unfinished solo match is kept for one day and a multiplayer one for five minutes. Expired ones are deleted the next time you open the game.', "To delete everything, clear the app's data or remove the app. We hold none of your game data, so there is nothing to request from us."],
      },
      {
        title: 'Google Play and email',
        text: ['When you download from Google Play, Google handles data under its own privacy policy. It may give us statistics such as install counts and crash reports, which do not tell us who you are.', 'If you write to us, we see your email address and message, and use them only to reply. To have your email deleted, just ask.'],
        link: { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' },
      },
      { title: 'Permissions', list: ['Network: to reach nearby phones', 'Vibration'] },
      { title: 'Children', text: ["This game is not designed specifically for children under 13. We never receive personal data from the game, whether from children or anyone else."] },
      { title: 'Changes to this policy', text: ['If this policy changes, we will update this page and the date above.'] },
    ],
    contact: 'Contact us', contactText: 'Questions about privacy? Write to:', developer: 'Developer', pkg: 'App package',
  },
}

export default function KnockedOutPrivacyPolicy() {
  const [lang, setLang] = useState<Lang>(() => navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en')
  const t = PAGE[lang]

  useEffect(() => {
    const title = document.title
    document.title = `${t.title} — ${t.name}`
    return () => { document.title = title }
  }, [t])

  return (
    <div className="ko-page" lang={t.html}>
      <header className="ko-hero">
        <nav className="ko-bar">
          <Link className="ko-back" to="/">{t.back}</Link>
          <div className="ko-lang">
            <button type="button" lang="zh-Hant" aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>中文</button>
            <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
          </div>
        </nav>
        <img className="ko-logo" src={lang === 'zh' ? logoZh : logoEn} alt={t.name} />
        <img className="ko-cast" src={cast} alt="" width="1613" height="681" />
        <div className="ko-deck" />
      </header>

      <main className="ko-panel">
        <div className="ko-head">
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <p className="ko-date">{t.updated}</p>
        </div>
        {t.sections.map(s => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <div>
              {s.text?.map(p => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map(i => <li key={i}>{i}</li>)}</ul>}
              {s.after?.map(p => <p key={p}>{p}</p>)}
              {s.link && <p><a href={s.link.href} target="_blank" rel="noopener noreferrer">{s.link.label}</a></p>}
            </div>
          </section>
        ))}
        <section>
          <h2>{t.contact}</h2>
          <div>
            <p>{t.contactText} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p className="ko-meta">{t.developer}: Sheldon Chang<br />{t.pkg}: {PACKAGE_NAME}</p>
          </div>
        </section>
      </main>
    </div>
  )
}
