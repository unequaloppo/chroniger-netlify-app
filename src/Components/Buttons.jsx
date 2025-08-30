export default function Buttons({ color, message, onPress }) {
  return (
    <button style={{ background: color }} onClick={onPress}>
      {message}
    </button>
  );
}
