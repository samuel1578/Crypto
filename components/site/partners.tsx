export default function Partners() {
  return (
    <section className="car-partners car-partners--e" aria-label="Wallet provider partnership">
      <div className="car-partners__inner">
        <a
          className="car-partners__stat car-partners__stat--brand"
          href="https://www.blockchain.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <b>
            <img
              className="car-partners__wordmark"
              src="/static/cms/imagery/app-icons/blockchain-wordmark.e81a44dadd01.png"
              alt="Blockchain.com"
            />
          </b>
          <span>official recovery partner</span>
        </a>
        <span className="car-partners__rule" aria-hidden="true" />
        <span className="car-partners__stat" data-car-tip="5 of every 8 cases">
          <b>62.5%</b>
          <span>of wallets recovered</span>
        </span>
        <span className="car-partners__rule" aria-hidden="true" />
        <span className="car-partners__stat" data-car-tip="Nearly a decade of practice">
          <b>2017</b>
          <span>helping people since</span>
        </span>
      </div>
    </section>
  )
}
