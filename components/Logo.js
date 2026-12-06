// School logo (round badge). The file lives in /public/logo.png.
export default function Logo({ className = "h-10 w-10" }) {
  return (
    <img
      src="/logo.png"
      alt="CB Mother Convent School logo"
      width={512}
      height={512}
      className={`rounded-full bg-white ${className}`}
    />
  );
}
