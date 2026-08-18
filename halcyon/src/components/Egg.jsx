export default function Egg({ visible }) {
  return (
    <div id="egg" className={visible ? 'show' : ''}>
      Easter egg unlocked — this is what an unreasonably obsessive contour line looks like.
    </div>
  )
}