export default function Loader({ loading }) {
  return (
    <div className={`loader ${loading ? '' : 'hidden'}`}>
      <div className="loader-content">
        <div className="loader-logo">AV</div>
        <div className="loader-bar">
          <div className="loader-progress" />
        </div>
        <div className="loader-text">Initializing Portfolio...</div>
      </div>
    </div>
  )
}
