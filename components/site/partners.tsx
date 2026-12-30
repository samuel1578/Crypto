export default function Partners() {
  return (
    <section className="car-partners car-partners--e" aria-label="Wallet provider partnership">
      <div className="car-partners__inner" data-motion-group="cascade">
        <a
          className="car-partners__stat car-partners__stat--brand"
          href="https://trezor.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <b>
            <img
              className="car-partners__logo"
              src="/static/cms/imagery/objects/trezor.avif"
              alt="Trezor"
            />
          </b>
          <span>official recovery partner</span>
        </a>
        <span className="car-partners__stat" data-car-tip="5 of every 8 cases">
          <b>62.5%</b>
          <span>of wallets recovered</span>
        </span>
        <span className="car-partners__stat" data-car-tip="Pay only if funds are recovered">
          <b>No upfront</b>
          <span>fee · pay only on success</span>
        </span>
      </div>
    </section>
  )
}
