export default function Owl({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}owl.svg`}
      width="120"
      height="120"
      alt=""
      className={className}
    />
  );
}
