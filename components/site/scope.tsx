export default function Scope() {
  return (
    <section
      id="wallet-recovery-intro"
      className="car-home-recovery-section car-home-recovery-section--editorial"
      aria-labelledby="wallet-recovery-heading"
    >
      <div className="car-rails car-home-section car-home-recovery-intro">
        <header className="car-home-recovery-hero">
          <div className="car-home-recovery-lede">
            <p className="car-home-recovery-kicker">Recovery scope</p>
            <h2
              id="wallet-recovery-heading"
              className="car-home-recovery-heading"
            >
              What we recover, and what we don&apos;t
            </h2>
            <p className="car-home-recovery-subtitle">
              Registered New Hampshire LLC · helping people back into self-custody wallets since
              2017.
            </p>
          </div>
          <figure className="car-home-recovery-visual">
            <img
              src="/static/cms/imagery/objects/section-a.png"
              alt="A padlock and key beside a handwritten note and a small wallet device"
              width={2304}
              height={1728}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </header>

        <div className="car-home-recovery-copy">
          <div className="car-home-recovery-columns">
            <div className="car-scope-group car-home-recovery-scope-card">
              <h3>We can usually help if:</h3>
              <ul>
                <li>
                  <strong>You forgot your wallet password.</strong> You still have the app, browser
                  extension, or backup file. We work from your encrypted wallet file and password
                  clues across <a href="/posts/how-to-recover-your-lost-metamask-password">MetaMask</a>, <a href="/posts/recover-phantom-wallet-lost-password">Phantom</a>, <a href="/posts/recover-lost-blockchain-password">Blockchain.com</a>, Bitcoin Core, Electrum, and more than a dozen other wallets.
                </li>
                <li>
                  <strong>Your recovery phrase is incomplete or won&apos;t import.</strong> We
                  reconstruct <a href="/posts/mnemonic-phrase-missing-word">incomplete seed phrases</a> — missing, misspelled, or out-of-order words in a 12- or 24-word phrase.
                </li>
                <li>
                  <strong>You found an old wallet or are settling an estate.</strong> We help locate
                  and unlock <a href="/posts/how-can-i-figure-out-where-i-created-my-bitcoin-wallet">wallet files stored on old drives</a> — including <code>wallet.dat</code>, legacy Blockchain.com, and Electrum backups.
                </li>
              </ul>
            </div>

            <div className="car-scope-group car-home-recovery-scope-card">
              <h3>We can&apos;t help if:</h3>
              <ul>
                <li>
                  <strong>Your crypto was stolen or sent to a scammer.</strong> Blockchain
                  transactions can&apos;t be reversed, and we don&apos;t trace stolen funds. Report it
                  at <a href="https://www.ic3.gov/" target="_blank" rel="noopener">IC3.gov</a> and to local police, check an Ethereum address with our <a href="/tools/scam-checker">free scam checker</a>, and follow our <a href="/crypto-scam-recovery">scam checklist</a>. Anyone who guarantees to recover stolen crypto is running another scam.
                </li>
                <li>
                  <strong>You&apos;re locked out of an exchange account</strong> (Coinbase.com,
                  Binance, Kraken, or similar). The exchange holds those keys, so only its support
                  team can restore access.
                </li>
                <li>
                  <strong>You have neither the wallet file nor any of the recovery phrase.</strong> Without one of them, there&apos;s nothing to test a password or phrase against.
                </li>
              </ul>
            </div>
          </div>

          <footer className="car-home-recovery-proof">
            <div className="car-home-recovery-stats" role="group" aria-label="Recovery experience">
              <div className="car-home-recovery-stat">
                <strong>3,000+</strong>
                <span>Wallets evaluated</span>
              </div>
              <div className="car-home-recovery-stat">
                <strong>~1,500</strong>
                <span>Clients</span>
              </div>
              <div className="car-home-recovery-stat">
                <strong>62.5%</strong>
                <span>Recovery rate on wallets we take on</span>
              </div>
            </div>
            <div className="car-home-recovery-fee">
              <h3>Our fee is success-based</h3>
              <p>
                Your crypto remains in your wallet while we work to recover access. Our fee is
                <strong> 20% of what we recover</strong>, taken from the wallet once it&apos;s open —
                nothing upfront and nothing if we fail.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </section>
  )
}
