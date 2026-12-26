export function GetHelp() {
  return (
    <div id="help" className="scroll-mt-24">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Being attacked right now?</h2>
      <p className="mt-3 max-w-prose text-white/80">
        If money has moved, call your bank first. In Australia, the Cyber
        Security Hotline is open 24 hours a day.
      </p>
      <a
        href="tel:1300292371"
        className="mt-3 inline-block text-2xl font-extrabold text-signal underline-offset-4 hover:underline"
      >
        1300 CYBER1 (1300 292 371)
      </a>
      <p className="mt-3">
        <a
          href="https://www.cyber.gov.au/submit-a-report"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-4"
        >
          Report it online at cyber.gov.au
        </a>
      </p>
    </div>
  );
}
