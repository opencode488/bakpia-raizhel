import {
  ArrowRight,
  Gift,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import heroImg from './assets/bakpia-hero.png'
import bakpiaBasahImg from './assets/products/bakpia-basah.webp'
import bakpiaPathokImg from './assets/products/bakpia-pathok.webp'
import paketUsahaImg from './assets/products/paket-usaha.webp'
import './App.css'

const whatsappNumber = '6282221688989'

const orderUrl = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

const packages = [
  {
    name: 'Bakpia Basah Premium',
    detail: 'Lembut, isi padat, cocok untuk oleh-oleh keluarga.',
    price: 'Mulai Rp17.500',
    image: bakpiaBasahImg,
  },
  {
    name: 'Bakpia Pathok Kering',
    detail: 'Lebih tahan perjalanan, cocok untuk kirim luar kota.',
    price: 'Mulai Rp13.000',
    image: bakpiaPathokImg,
  },
  {
    name: 'Paket Usaha',
    detail: 'Pilihan box banyak untuk reseller, acara, dan hampers.',
    price: 'Mulai Rp293.000',
    image: paketUsahaImg,
  },
]

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Halal dan tanpa pengawet',
    text: 'Dibuat untuk rasa yang nyaman dinikmati keluarga.',
  },
  {
    icon: PackageCheck,
    title: 'Kemasan rapi',
    text: 'Siap dibawa sebagai oleh-oleh atau dikirim ke luar kota.',
  },
  {
    icon: Truck,
    title: 'Siap kirim',
    text: 'Tersedia pilihan bakpia basah, kering, dan paket vakum.',
  },
]

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Bakpia Raizhel">
          <span>Raizhel</span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#produk">Produk</a>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#pesan">Pesan</a>
        </nav>
        <a
          className="header-link"
          href={orderUrl('Halo Admin Bakpia Raizhel, saya ingin pesan bakpia.')}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <MapPin size={16} />
            Kab. Sukoharjo
          </div>
          <h1>Bakpia Raizhel</h1>
          <p>
            Bakpia premium khas Jogja untuk oleh-oleh, hampers, acara keluarga,
            dan paket usaha. Lembut, rapi, dan siap dipesan tanpa ribet.
          </p>
          <div className="hero-actions">
            <a
              className="primary-button"
              href={orderUrl('Halo Admin Bakpia Raizhel, saya ingin pesan bakpia.')}
              target="_blank"
              rel="noreferrer"
            >
              Pesan Sekarang
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href="#produk">
              Lihat Produk
            </a>
          </div>
        </div>

        <figure className="hero-image">
          <img src={heroImg} alt="Bakpia Raizhel premium dengan isian" />
        </figure>
      </section>

      <section className="intro">
        <p>
          Raizhel menghadirkan bakpia basah yang lembut dan bakpia pathok kering
          yang praktis dibawa bepergian. Pilih satuan, bundling, atau paket usaha
          sesuai kebutuhan.
        </p>
      </section>

      <section className="product-section" id="produk" aria-labelledby="produk-title">
        <div className="section-heading">
          <span>Produk Pilihan</span>
          <h2 id="produk-title">Paket sederhana, mudah dipesan</h2>
        </div>
        <div className="package-grid">
          {packages.map((item) => (
            <article className="package-card" key={item.name}>
              <figure className="package-image">
                <img src={item.image} alt={item.name} />
              </figure>
              <div className="package-icon">
                <Gift size={20} />
              </div>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <strong>{item.price}</strong>
              <a
                href={orderUrl(`Halo Admin Bakpia Raizhel, saya ingin tanya ${item.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Tanya Paket
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="benefit-section" id="keunggulan" aria-labelledby="keunggulan-title">
        <div className="section-heading">
          <span>Keunggulan</span>
          <h2 id="keunggulan-title">Dibuat untuk dibawa pulang dengan bangga</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <article key={benefit.title}>
                <Icon size={24} />
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="order-section" id="pesan">
        <div>
          <Sparkles size={26} />
          <h2>Siap pesan Bakpia Raizhel?</h2>
          <p>
            Klik tombol WhatsApp, sebutkan produk, jumlah box, dan kota tujuan.
            Admin akan bantu cek stok, total, dan pengiriman.
          </p>
        </div>
        <a
          className="primary-button"
          href={orderUrl('Halo Admin Bakpia Raizhel, saya ingin pesan bakpia. Mohon info produk yang tersedia.')}
          target="_blank"
          rel="noreferrer"
        >
          Chat Admin
          <MessageCircle size={18} />
        </a>
      </section>

      <footer>
        <span>Bakpia Raizhel</span>
        <p>Kab. Sukoharjo - Bakpia basah, pathok kering, dan paket usaha.</p>
      </footer>
    </main>
  )
}

export default App
