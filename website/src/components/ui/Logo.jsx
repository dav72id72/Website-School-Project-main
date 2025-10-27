export default function Logo() {
  return (
    <>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <svg
            className="w-5 h-5 text-black"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm5.6 17.3c-.3.5-.9.7-1.4.4-3.8-2.3-8.6-2.8-14.3-1.5-.6.1-1.1-.3-1.2-.9-.1-.6.3-1.1.9-1.2 6.2-1.4 11.4-.9 15.6 1.7.5.3.7.9.4 1.5zm1.5-3.3c-.4.6-1.1.8-1.7.4-4.4-2.7-11-3.5-16.2-1.9-.6.2-1.3-.1-1.5-.7-.2-.6.1-1.3.7-1.5 5.8-1.8 13.1-.9 18.1 2.2.6.4.8 1.1.4 1.7zm.1-3.4c-5.3-3.1-14-3.4-19-1.9-.7.2-1.4-.2-1.6-.9-.2-.7.2-1.4.9-1.6 5.6-1.7 15.2-1.4 21.1 2.2.6.4.9 1.1.5 1.8-.4.6-1.1.9-1.8.5z" />
          </svg>
        </div>
        <span className="text-white font-bold text-xl">Spotify</span>
      </div>
    </>
  );
}
