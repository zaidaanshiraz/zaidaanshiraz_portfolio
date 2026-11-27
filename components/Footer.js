import SocialIcons from './SocialIcons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container flex flex-col items-center gap-3">
        <p className="text-sm text-slate-400">
          © 2026 Mohammed Zaidaan Shiraz · Data Engineering, Applied AI &amp; Full-Stack Development
        </p>
        <SocialIcons size={18} />
      </div>
    </footer>
  )
}
