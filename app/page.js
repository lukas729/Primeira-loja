const products = [
  {
    id: 1,
    name: "Nike Air Force 1",
    price: "R$ 60,00",
    image: "https://imgnike-a.akamaihd.net/360x360/024583ID.jpg",
  },
  {
    id: 2,
    name: "Adizero EVO SL",
    price: "R$ 60,00",
    image: "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/9fa4cd0dfa4b47769e8fc26be9d8fd30_9366/Tenis_Ziper_Adizero_EVO_SL_Preto_KI4797_01_00_standard.jpg",
  },
  {
    id: 3,
    name: "Mizuno Wave Prophecy LS - Azul",
    price: "R$ 120,00",
    image: "https://static.netshoes.com.br/produtos/tenis-mizuno-wave-prophecy-ls/08/SIC-00MC-008/SIC-00MC-008_zoom1.jpg?ts=1782392460&ims=1088x",
  },
  {
    id: 4,
    name: "Nike Air Max MOTO 2K",
    price: "R$ 60,00",
    image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/82d78f43-09c2-48e2-b6a4-c5c9f2f5e96e/NIKE+AIR+MAX+MOTO+2K.png",
  },
  {
    id: 5,
    name: " Nike Air Zoom Pegasus",
    price: "R$ 120,00",
    image: "https://imgnike-a.akamaihd.net/360x360/097736IDA1.jpg",
  },
  {
    id: 6,
    name: "Mizuno Neo Vortex",
    price: "R$ 60,00",
    image: "https://mizunobr.vtexassets.com/arquivos/ids/354643-800-800/101141141-030-01.jpg?v=639143989557900000&width=800&height=800",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="text-2xl font-bold uppercase">50tão Calçados</div>
          <nav className="hidden gap-6 md:flex">
            <a href="#products" className="text-foreground/70 uppercase transition hover:text-foreground">
              Produtos
            </a>
            <a href="#about" className="text-foreground/70 uppercase transition hover:text-foreground">
              Sobre
            </a>
            <a href="#contact" className="text-foreground/70 uppercase transition hover:text-foreground">
              Contato
            </a>
          </nav>
          <button className="rounded bg-primary px-4 py-2 font-semibold text-white transition hover:bg-primary/90">
            Comprar
          </button>
        </div>
      </header>

      <main>
        <section className="bg-white py-20 md:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary/70">
                Coleção 2026
              </p>
              <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                Tênis de todo tipo, para todo tipo
              </h1>
              <p className="mb-8 text-lg text-foreground/70">
                Descubra modelos premium com conforto, estilo e performance para cada momento do seu dia.
              </p>
              <a
                href="#products"
                className="inline-flex rounded bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/90"
              >
                Ver Coleção
              </a>
            </div>
          </div>
        </section>

        <section id="products" className="py-20 md:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
            <div className="mb-12 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary/70">
                  Destaques
                </p>
                <h2 className="text-3xl font-bold">Produtos em Destaque</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 ">
              {products.map((product) => (
                <article key={product.id} className="rounded-xl border border-border bg-card p-4 shadow-sm hover:scale-105">
                  <img
                    src={product.image || null}
                    alt={product.name}
                    className="mb-4 h-64 w-full rounded-lg object-cover"
                  />
                  <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>
                  <p className="mb-4 text-xl font-bold text-primary">{product.price}</p>
                  <button className="w-full rounded bg-primary px-4 py-2 font-semibold text-white transition hover:bg-primary/90">
                    Adicionar ao Carrinho
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-y border-border bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="mb-2 text-xl font-semibold uppercase tracking-[0.3em] text-primary/70">
                Sobre nós
              </p>
              <h2 className="text-3xl font-bold">Estilo e conforto para cada passo</h2>
            </div>
            <p className="text-xl text-foreground/70">
              A 50tão Tênis reúne modelos modernos, materiais de alta qualidade e atendimento especializado para quem busca performance sem abrir mão do visual.
            </p>
          </div>
        </section>

        <section id="contact" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-8 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary/70">
                Contato
              </p>
              <h2 className="mb-4 text-3xl font-bold">Fale com a nossa equipe</h2>
              <p className="mb-6 text-xl text-foreground/70">
                E-mail para contato@50tãoCalçados.com.br ou ligue para (11) 99999-9999.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h4 className="mb-4 font-bold">Sobre</h4>
              <p className="text-foreground/70">
                Loja premium de tênis para atletas, corredores e apaixonados por estilo.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-bold">Links</h4>
              <ul className="space-y-2 text-foreground/70">
                <li><a href="#products" className="transition hover:text-foreground">Produtos</a></li>
                <li><a href="#about" className="transition hover:text-foreground">Sobre</a></li>
                <li><a href="#contact" className="transition hover:text-foreground">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-bold">Contato</h4>
              <p className="text-foreground/70">
                Email: contato@50tãoCalçados.com.br<br />
                Tel: (11) 99999-9999
              </p>
              <p className="text-foreground/70">
                © Senac Minas - Lukas177585@gmail.com
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
