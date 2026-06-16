const heroSlides = [
  "/assets/hero-reception.png",
  "/assets/hero-cut.png",
  "/assets/hero-wash.png",
  "/assets/hero-care.png",
];

const services = [
  {
    icon: "剪",
    title: "男士精剪",
    description: "根据头型、发量和日常习惯设计适合你的轮廓。",
    price: "¥68 起",
  },
  {
    icon: "渐",
    title: "渐变修剪",
    description: "低渐变、中渐变、高渐变，线条自然干净。",
    price: "¥88 起",
  },
  {
    icon: "须",
    title: "胡须修整",
    description: "剃须、修边、轮廓整理，让脸部线条更利落。",
    price: "¥48 起",
  },
  {
    icon: "型",
    title: "洗剪造型",
    description: "洗护、修剪、吹整，一次完成出门状态。",
    price: "¥108 起",
  },
];

const barbers = [
  {
    image: "/assets/barber-aze.png",
    alt: "理发师阿泽的真实风格肖像",
    name: "阿泽",
    description: "线条干净，擅长把硬发质剪出自然层次。",
    tags: ["渐变", "寸头", "硬发质"],
  },
  {
    image: "/assets/barber-lin.png",
    alt: "理发师林师傅的真实风格肖像",
    name: "林师傅",
    description: "稳重细腻，适合商务短发、油头和面部轮廓整理。",
    tags: ["商务短发", "油头", "胡须修整"],
  },
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="锋度理发店首页">
          <span className="brand-mark">✂</span>
          <span>锋度理发店</span>
        </a>
        <nav aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#location">位置</a>
          <a href="#barbers">理发师</a>
          <a href="#booking" className="nav-cta">
            预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="锋度理发店">
          <div className="hero-gallery" aria-hidden="true">
            {heroSlides.map((slide) => (
              <div className="hero-slide" key={slide}>
                <img src={slide} alt="" />
              </div>
            ))}
          </div>
          <div className="hero-content">
            <p className="eyebrow">Classic Cut · Modern Grooming</p>
            <h1>剪出干净利落的每一天</h1>
            <p>
              锋度理发店专注男士理发、渐变、胡须修整与日常造型。进店坐下，喝杯热茶，把头发交给手稳的人。
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#booking">
                立即预约
              </a>
              <a className="ghost-btn" href="#services">
                查看价目
              </a>
            </div>
          </div>
          <div className="hero-scenes" aria-label="门店场景">
            <div className="scene-pill">
              <strong>前台</strong>预约接待
            </div>
            <div className="scene-pill">
              <strong>理发</strong>专注修剪
            </div>
            <div className="scene-pill">
              <strong>洗头</strong>放松清洁
            </div>
            <div className="scene-pill">
              <strong>护理</strong>头皮养护
            </div>
          </div>
        </section>

        <div className="quick-info" aria-label="营业信息">
          <div className="info-item">
            <strong>营业时间</strong>
            <span>周一至周日 10:00 - 21:30</span>
          </div>
          <div className="info-item">
            <strong>门店地址</strong>
            <span>广州市白云区黄石路天云街 37 号高尔夫花园朗月 113 铺</span>
          </div>
          <div className="info-item">
            <strong>预约电话</strong>
            <span>138-0000-8888</span>
          </div>
        </div>

        <section className="location" id="location">
          <div className="location-panel">
            <div className="location-copy">
              <p className="eyebrow">Visit The Shop</p>
              <h2>藏在街区里的艺术理发店</h2>
              <p>
                按你给的位置生成了这张门店风格图：玻璃门头、暖色灯光、理发灯柱和可见的店内座椅，让顾客在到店前就能感受到空间气质。
              </p>
              <ul className="location-list">
                <li>
                  <strong>门店</strong>
                  <span>古贝 3G 联盟旗舰店</span>
                </li>
                <li>
                  <strong>地址</strong>
                  <span>中国广东省广州市白云区黄石路天云街 37 号高尔夫花园朗月 113 铺</span>
                </li>
                <li>
                  <strong>营业时间</strong>
                  <span>每天 10:00 - 22:00</span>
                </li>
              </ul>
              <a className="primary-btn" href="#booking">
                预约到店
              </a>
            </div>
            <div className="location-image">
              <img
                src="/assets/barbershop-location.png"
                alt="根据广州白云区黄石路天云街位置生成的艺术理发店门店风格图"
              />
              <div className="location-badge">
                <strong>黄石路 · 天云街</strong>
                <span>温暖灯光、街区门头、可见的专业理发空间。</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-head">
            <h2>常用服务</h2>
            <p>从快速修剪到完整造型，每一项都包含发型沟通、清洁收尾和简单打理建议。</p>
          </div>
          <div className="services">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <b>{service.price}</b>
              </article>
            ))}
          </div>
        </section>

        <section className="barbers" id="barbers">
          <div className="split">
            <div>
              <div className="section-head">
                <h2>理发师团队</h2>
                <p>我们不追求夸张变化，更看重比例、层次和你第二天自己能不能打理好。</p>
              </div>
              <div className="price-list" aria-label="精选价目">
                <div className="price-row">
                  <span>学生清爽剪</span>
                  <strong>¥58</strong>
                </div>
                <div className="price-row">
                  <span>商务短发</span>
                  <strong>¥78</strong>
                </div>
                <div className="price-row">
                  <span>油头整理</span>
                  <strong>¥98</strong>
                </div>
                <div className="price-row">
                  <span>烫发 / 染发咨询</span>
                  <strong>到店报价</strong>
                </div>
              </div>
            </div>
            <div className="portrait-grid">
              {barbers.map((barber) => (
                <article className="barber-tile" key={barber.name}>
                  <img src={barber.image} alt={barber.alt} />
                  <div className="barber-info">
                    <h3>{barber.name}</h3>
                    <p>{barber.description}</p>
                    <div className="barber-tags" aria-label={`${barber.name}擅长项目`}>
                      {barber.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a className="barber-book" href="#booking">
                      预约{barber.name}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="booking-wrap">
            <div>
              <h2>预留你的时间</h2>
              <p>填写基础信息后，到店报手机号即可。高峰时段建议提前一天预约，临时到店也欢迎先电话确认。</p>
            </div>
            <form className="booking-box">
              <label htmlFor="name">姓名</label>
              <input id="name" name="name" type="text" placeholder="请输入姓名" />

              <label htmlFor="service">服务项目</label>
              <select id="service" name="service" defaultValue="男士精剪">
                <option>男士精剪</option>
                <option>渐变修剪</option>
                <option>胡须修整</option>
                <option>洗剪造型</option>
              </select>

              <label htmlFor="time">预约时间</label>
              <input id="time" name="time" type="datetime-local" />

              <button type="button">提交预约</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 锋度理发店</span>
        <span>干净、准时、好打理</span>
      </footer>
    </>
  );
}
