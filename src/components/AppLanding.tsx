import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { APPS, type App } from '../apps'
import './AppLanding.css'

const PER_ROW = 6

/** Splits the apps into rows of similar length, so nine apps become 5 + 4, not 6 + 3. */
function rows(apps: App[]) {
  const size = Math.ceil(apps.length / Math.ceil(apps.length / PER_ROW))
  const out: App[][] = []
  for (let i = 0; i < apps.length; i += size) out.push(apps.slice(i, i + size))
  return out
}

export default function AppLanding() {
  useEffect(() => {
    const title = document.title
    document.title = 'Privacy policies by Sheldon Chang'
    return () => { document.title = title }
  }, [])

  return (
    <div className="landing">
      <header className="landing__head">
        <h1>Privacy policies</h1>
        <p>Apps by Sheldon Chang. Choose one to read its policy.</p>
      </header>

      <main className="landing__apps">
        {rows(APPS).map(row => (
          <div className="strips" key={row[0].route}>
            {row.map(app => (
              <Link key={app.route} to={app.route} className={`strip strip--${app.look}`}>
                <div className="strip__art">{app.art}</div>
                <div className="strip__text">
                  <h2>{app.name}</h2>
                  <div className="strip__more">
                    <div>
                      <p>{app.tagline}</p>
                      <p>{app.privacy}</p>
                      <span>Read the policy</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ))}
      </main>
    </div>
  )
}
