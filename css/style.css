:root{
  --bg:#050304; --bg2:#0b0809; --ink:#f5f3f2; --muted:rgba(245,243,242,.76);
  --red:#d4202d; --line:rgba(255,255,255,.13);
  --ease:cubic-bezier(.22,.8,.2,1);
  --nav-h:72px; --pad:clamp(20px,5vw,72px);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--ink);font:300 16px/1.65 Montserrat,system-ui,sans-serif;overflow-x:clip}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input,textarea{font:inherit;color:inherit}
button{background:none;border:0;cursor:pointer}
ul{list-style:none}
:focus-visible{outline:2px solid #fff;outline-offset:3px}
.ico{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
section{position:relative}
.eyebrow{font:700 11px/1 Montserrat,sans-serif;letter-spacing:.34em;text-transform:uppercase;color:var(--red);margin-bottom:8px}
.eyebrow--light{color:var(--muted);margin-bottom:12px}

.progress{position:fixed;inset:0 auto auto 0;height:3px;width:100%;background:var(--red);transform:scaleX(0);transform-origin:left;z-index:60}

/* NAV */
.nav{position:fixed;inset:0 0 auto 0;height:var(--nav-h);display:flex;align-items:center;justify-content:space-between;padding:0 var(--pad);z-index:50}
.nav::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(5,3,4,.94),rgba(5,3,4,.72));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:0;transition:opacity .4s var(--ease)}
.nav.is-scrolled::before{opacity:1}
.nav__logo{font:400 28px/1 Anton,sans-serif;letter-spacing:.02em}
.nav__logo span{color:var(--red)}
.nav__links{display:flex;gap:2px;padding:4px;border:1px solid var(--line);border-radius:999px;background:rgba(5,3,4,.55)}
.nav__links a{padding:9px 13px;border-radius:999px;font:600 10.5px/1 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;color:var(--muted);transition:background .35s var(--ease),color .35s}
.nav__links a.is-active{background:var(--red);color:#fff}
@media (hover:hover){.nav__links a:not(.is-active):hover{color:#fff}}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 26px;border-radius:999px;font:700 12px/1 Montserrat,sans-serif;letter-spacing:.18em;text-transform:uppercase;transition:transform .35s var(--ease)}
.btn--red{background:var(--red);box-shadow:0 10px 28px rgba(212,32,45,.4)}
.btn--line{border:1px solid rgba(255,255,255,.35)}
@media (hover:hover){.btn:hover{transform:translateY(-3px)}}

/* HERO */
.hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;padding:calc(var(--nav-h) + 6px) var(--pad) 0;overflow:hidden;isolation:isolate}
.hero__bg{position:absolute;inset:-4%;z-index:-2;background:url(img/silk.jpg) center top/cover no-repeat;transform:translate3d(var(--mx,0),var(--my,0),0) scale(1.06);transition:transform .9s var(--ease);will-change:transform}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(5,3,4,.25) 0%,rgba(5,3,4,.55) 60%,var(--bg) 100%)}
.hero__stage{position:relative;height:min(62svh,560px)}
.hero__word{position:absolute;inset:6% 0 auto;display:flex;justify-content:center;font:400 min(22.5vw,380px)/.85 Anton,sans-serif;text-transform:uppercase;white-space:nowrap;z-index:1}
.hero__word .out{color:transparent;-webkit-text-stroke:2px rgba(255,255,255,.75)}
.hero__word .fill{color:rgba(255,255,255,.14)}
.hero__star{position:absolute;z-index:2;right:14%;top:2%;width:clamp(44px,9vw,84px);height:auto}
.hero__flourish{position:absolute;z-index:2;left:12%;top:52%;width:clamp(110px,22vw,210px);color:var(--red);opacity:.85}
.hero__portrait{position:absolute;z-index:2;left:50%;bottom:0;height:94%;width:auto;max-width:none;transform:translate3d(calc(-50% + var(--px,0px)),var(--py,0px),0);filter:drop-shadow(0 24px 40px rgba(0,0,0,.55));transition:opacity 1.1s var(--ease) .2s,transform .9s var(--ease)}
.hero__intro{position:relative;z-index:3;padding:28px 0 8px;max-width:560px;margin-bottom:32px}
.hero__hello{font:500 12px/1 Montserrat,sans-serif;letter-spacing:.4em;text-transform:uppercase;color:var(--muted)}
.hero__name{font:400 clamp(96px,28vw,200px)/.88 Anton,sans-serif;text-transform:uppercase;margin-top:10px}
.hero__first,.hero__last{display:block}
.hero__last{font:400 clamp(44px,12.5vw,92px)/1 Playball,cursive;text-transform:none;color:var(--red);margin-top:-.42em;padding-left:.2em;position:relative}
.hero__quote{margin-top:26px;padding-left:18px;border-left:2px solid var(--red);font:italic 400 clamp(17px,4.4vw,22px)/1.45 Fraunces,Georgia,serif;max-width:30ch}
.hero__cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.hero__connect{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:26px}
.hero__connect p{font:500 11px/1 Montserrat,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:var(--muted);margin-right:6px}
.hero__connect a{width:44px;height:44px;border:1px solid rgba(255,255,255,.28);border-radius:50%;display:grid;place-items:center;transition:background .3s,border-color .3s}
@media (hover:hover){.hero__connect a:hover{background:var(--red);border-color:var(--red)}}
.hero__foot{position:relative;z-index:3;margin-top:auto;padding:16px 0 18px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;font:500 9.5px/1.4 Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}

/* one page-load moment */
.is-loading .hero__portrait{opacity:0;transform:translate3d(-50%,40px,0)}
.is-loading .hero__word,.is-loading .hero__star,.is-loading .hero__flourish{opacity:0}
.hero__word,.hero__star,.hero__flourish{transition:opacity 1.2s var(--ease)}
.hero__intro>*{transition:opacity .9s var(--ease),transform .9s var(--ease)}
.is-loading .hero__intro>*{opacity:0;transform:translateY(26px)}
.hero__intro>:nth-child(2){transition-delay:.1s}.hero__intro>:nth-child(3){transition-delay:.2s}
.hero__intro>:nth-child(4){transition-delay:.3s}.hero__intro>:nth-child(5){transition-delay:.4s}
.is-loading .nav{opacity:0}
.nav{transition:opacity 1s ease .6s}

/* BIG TITLES (About / Contact) */
.big{font:400 clamp(84px,24vw,260px)/.92 Anton,sans-serif;text-transform:uppercase;letter-spacing:.005em}
.big__2{display:inline-block;padding-left:.6em}
.dot{display:inline-block;width:.16em;height:.16em;background:var(--red);margin-left:.05em}

/* ABOUT */
.about{background:var(--bg2)}
.about__head{padding:calc(var(--nav-h) + 11vh) var(--pad) 32px;background:linear-gradient(180deg,rgba(5,3,4,.35),var(--bg2) 96%),url(img/silk.jpg) center top/cover no-repeat}
.hint{display:flex;align-items:center;gap:10px;margin-top:22px;font-size:14px;color:var(--muted)}
.hint .ico{color:var(--red);width:16px;height:16px}

/* sticky chapter bar */
.chapters{position:sticky;top:calc(var(--nav-h) - 8px);z-index:40;padding:8px var(--pad)}
.chapters__bar{display:flex;gap:6px;overflow-x:auto;padding:6px;border:1px solid var(--line);border-radius:999px;background:rgba(8,5,6,.88);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);scrollbar-width:none}
.chapters__bar::-webkit-scrollbar{display:none}
.chapters__bar a{flex:none;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;font:700 11px/1 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);transition:background .35s var(--ease),color .35s}
.chapters__bar b{font:400 13px/1 Anton,sans-serif;letter-spacing:.04em}
.chapters__bar a.is-active{background:var(--red);color:#fff}
@media (hover:hover){.chapters__bar a:not(.is-active):hover{color:#fff}}

/* chapters */
.chapter{padding:clamp(56px,9vh,100px) var(--pad);border-top:1px solid var(--line);scroll-margin-top:calc(var(--nav-h) + 56px)}
.chapter__head{display:flex;align-items:flex-end;gap:clamp(12px,3vw,28px);margin-bottom:28px}
.num{font:400 clamp(64px,17vw,130px)/.85 Anton,sans-serif;color:transparent;-webkit-text-stroke:2px rgba(255,255,255,.7)}
.chapter h3{font:400 clamp(40px,11vw,96px)/.95 Anton,sans-serif;text-transform:uppercase;overflow-wrap:anywhere}
.chapter__grid{display:grid;grid-template-columns:minmax(0,1fr);gap:32px;align-items:center}
.chapter__text p{max-width:58ch;font-size:clamp(16px,1.3vw,19px);color:var(--muted)}

.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:560px;margin-top:32px}
.stats div{padding:14px 18px;border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.03)}
.stats dt{font:700 10px/1 Montserrat,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
.stats dd{font:400 28px/1.1 Anton,sans-serif}

/* arch photos */
.arches{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(12px,3vw,28px)}
.pic{display:flex;flex-direction:column;gap:12px;min-width:0}
.pic--now{flex:1.5;max-width:380px}
.pic--then{flex:1;max-width:270px}
.arch{position:relative;overflow:hidden;border-radius:999px 999px 0 0}
.arch img{position:absolute;inset:auto 0 0;width:100%;height:82%;object-fit:contain;object-position:center bottom}
.pic--now .arch{aspect-ratio:.8;background:linear-gradient(180deg,#8a0f1c,#5c0911)}
.pic--then .arch{aspect-ratio:.72;background:linear-gradient(180deg,#3a3a3d,#242426)}
.pic figcaption{display:flex;align-items:center;gap:10px;font:500 clamp(13px,3.4vw,16px)/1 Montserrat,sans-serif;white-space:nowrap}
.pic figcaption::before{content:"";width:22px;height:2px;background:var(--red);flex:none}
.arches__star{position:absolute;right:0;top:14%;width:clamp(36px,8vw,56px)}

/* plaid frame */
.frame{position:relative;padding:clamp(12px,2.4vw,26px);border-radius:8px;background:url(img/plaid.webp) center/cover,#a8213a;box-shadow:0 24px 60px rgba(0,0,0,.5)}
.frame__img{width:100%;border:2px solid rgba(90,8,18,.9);border-radius:2px}
.frame__img--crop{aspect-ratio:4/3;object-fit:cover}
.frame--wide{margin-top:32px}
.frame__bow{position:absolute;right:-4px;top:-22px;width:clamp(80px,14vw,130px);color:var(--red);z-index:2}

/* memories */
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:32px}
.cards li{position:relative;overflow:hidden;border-radius:14px;aspect-ratio:3/4;border:1px solid var(--line)}
.cards img{width:100%;height:100%;object-fit:cover}
.cards li::after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(180deg,transparent,rgba(5,3,4,.9))}
.cards span{position:absolute;left:14px;right:14px;bottom:12px;z-index:1;font:italic 400 clamp(16px,4vw,20px)/1.2 Fraunces,Georgia,serif}

/* goals */
.chapter--goals{background:linear-gradient(rgba(8,6,10,.84),rgba(8,6,10,.92)),url(img/goal.jpg) center/cover no-repeat}
.code{border:1px solid var(--line);border-radius:14px;background:rgba(5,5,10,.72);padding:18px 22px;overflow-x:auto;font:13.5px/1.85 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.code__bar{display:flex;align-items:center;gap:7px;margin-bottom:14px;color:var(--muted);font-size:12px}
.code__bar i{width:11px;height:11px;border-radius:50%;background:#444}
.code__bar i:first-child{background:var(--red)}
.code__bar span{margin-left:8px}
.code pre{font:inherit;white-space:pre;color:#ece8e6}
.code .k{color:var(--red)}.code .s{color:#f2d58a}.code .c{color:#8b8588}

/* lets connect */
.letsconnect{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;padding:44px var(--pad);border-top:1px solid var(--line)}
.letsconnect p{font:400 clamp(36px,9vw,64px)/1 Anton,sans-serif;text-transform:uppercase}
.letsconnect em{font:400 .8em/1 Playball,cursive;color:var(--red);text-transform:none}

/* CONTACT */
.contact{padding:calc(var(--nav-h) + 8vh) var(--pad) 48px;background:linear-gradient(180deg,var(--bg2),rgba(5,3,4,.9) 25%,var(--bg) 100%),url(img/silk.jpg) center/cover no-repeat}
.reach{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin-top:40px}
.reach a,.reach li>div{display:flex;align-items:center;gap:16px;height:100%;padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.03);transition:border-color .3s}
@media (hover:hover){.reach a:hover{border-color:var(--red)}}
.reach__ico{flex:none;width:48px;height:48px;border-radius:50%;background:var(--red);display:grid;place-items:center}
.reach__txt{flex:1;min-width:0;font:500 16px/1.3 Montserrat,sans-serif;overflow-wrap:anywhere}
.reach small{display:block;margin-bottom:4px;font:700 10px/1 Montserrat,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:var(--muted)}
.reach__out{color:var(--muted);width:16px;height:16px}

.msg{margin-top:24px;padding:clamp(22px,4vw,44px);border:1px solid var(--line);border-radius:22px;background:rgba(5,3,4,.55);display:grid;gap:18px}
.msg h3{font:400 clamp(34px,8vw,56px)/1 Anton,sans-serif;text-transform:uppercase}
.msg h3 em{font:400 .85em/1 Playball,cursive;color:var(--red);text-transform:none}
.msg__sub{color:var(--muted);margin-top:-8px}
.msg__row{display:grid;grid-template-columns:minmax(0,1fr);gap:18px}
.msg label{display:grid;gap:8px;font:500 14px/1 Montserrat,sans-serif}
.msg input,.msg textarea{width:100%;padding:14px 16px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,.04);font-size:15px;font-weight:300;resize:vertical}
.msg input::placeholder,.msg textarea::placeholder{color:rgba(245,243,242,.4)}
.msg input:focus,.msg textarea:focus{outline:none;border-color:var(--red)}
.msg .btn{justify-self:start}
.msg .btn:disabled{opacity:.6;pointer-events:none}
.msg__status{min-height:1.4em;font-size:14px;color:var(--muted)}
.trap{position:absolute;left:-9999px}
.contact__foot{margin-top:36px;font-size:13px;opacity:.6}

/* TABLET + DESKTOP */
@media (min-width:600px){
  .reach{grid-template-columns:repeat(2,minmax(0,1fr))}
  .msg__row{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cards{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media (min-width:900px){
  :root{--nav-h:84px}
  .nav__links a{padding:11px 22px;font-size:11.5px}
  .nav__logo{font-size:34px}

  .hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:1fr auto}
  .hero__stage{position:absolute;inset:0;height:auto}
  .hero__word{inset:calc(var(--nav-h) + 3vh) 0 auto;font-size:min(21vw,360px)}
  .hero__portrait{left:66%;height:min(88svh,920px)}
  .hero__star{right:10%;top:calc(var(--nav-h) + 6vh)}
  .hero__flourish{left:38%;top:58%}
  .hero__intro{grid-area:1/1;align-self:end;padding:0 0 30px;margin-bottom:0}
  .hero__name{font-size:min(13vw,200px)}
  .hero__last{font-size:min(6.2vw,96px)}
  .hero__foot{grid-area:2/1/3/3;font-size:10.5px;letter-spacing:.24em}

  .about__head{padding-top:calc(var(--nav-h) + 14vh)}
  .big{font-size:clamp(120px,15vw,260px)}
  .chapters{padding-left:max(var(--pad),calc((100% - 1200px)/2));padding-right:max(var(--pad),calc((100% - 1200px)/2))}
  .chapters__bar{justify-content:center}
  .chapter{padding-left:max(var(--pad),calc((100% - 1200px)/2));padding-right:max(var(--pad),calc((100% - 1200px)/2))}
  .chapter__grid{grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px)}
  .chapter__grid--flip .frame{order:-1}
  .stats{grid-template-columns:repeat(4,minmax(0,1fr));max-width:none}
  .arches{justify-content:flex-end}
  .cards{gap:16px}

  .contact{padding-left:max(var(--pad),calc((100% - 1200px)/2));padding-right:max(var(--pad),calc((100% - 1200px)/2))}
  .letsconnect{padding-left:max(var(--pad),calc((100% - 1200px)/2));padding-right:max(var(--pad),calc((100% - 1200px)/2))}
}
@media (max-width:380px){
  .nav__links a{padding:8px 10px;letter-spacing:.08em}
  .nav__logo{font-size:24px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition-duration:.01s!important;transition-delay:0s!important}
}


/* ===== ABOUT: third arch photo ===== */
.pic--college{flex:1;max-width:270px}
.pic--college .arch{aspect-ratio:.72;background:linear-gradient(180deg,#e58aa0,#b84a66)}
.pic--college .arch img{inset:0;height:100%;object-fit:cover;object-position:center top}
@media (max-width:599px){
  .arches{flex-wrap:wrap;row-gap:22px}
  .pic--now{flex:1 1 55%}
  .pic--then{flex:1 1 34%}
  .pic--college{flex:0 0 min(60%,250px);margin-right:auto}
}

/* ===== GALLERY (scrapbook / polaroids) ===== */
.gallery{--cream:#fff6ee;--pink:#ffb6c8;--butter:#ffe29a;position:relative;overflow:hidden;padding:calc(var(--nav-h) + 6vh) var(--pad) 90px;border-top:1px solid var(--line);background:radial-gradient(circle at 12% 8%,rgba(255,182,200,.12),transparent 38%),radial-gradient(circle at 90% 40%,rgba(212,32,45,.14),transparent 42%),var(--bg)}
.gallery__head{position:relative;z-index:1;margin-bottom:clamp(36px,7vh,70px)}
.gallery__sub{margin-top:14px;max-width:44ch;color:var(--muted);font:italic 400 clamp(17px,4.4vw,21px)/1.5 Fraunces,Georgia,serif}
.gallery__sub span{color:var(--pink)}
.gallery__deco{position:absolute;z-index:0;pointer-events:none;color:var(--pink);opacity:.55;animation:float 5s ease-in-out infinite}
.gallery__deco--1{top:90px;right:9%;font-size:44px}
.gallery__deco--2{top:46%;left:3%;font-size:30px;color:var(--red);animation-delay:-1.6s}
.gallery__deco--3{bottom:90px;right:6%;font-size:38px;color:var(--butter);animation-delay:-3s}
@keyframes float{50%{transform:translateY(-14px) rotate(8deg)}}

.polaroids{position:relative;z-index:1;columns:2;column-gap:16px;max-width:1200px;margin:0 auto}
.polaroid{break-inside:avoid;margin-bottom:22px;--r:calc((var(--i) % 3 - 1) * 2.2deg);transform:rotate(var(--r));transition:transform .45s var(--ease)}
.polaroid:nth-child(4n+2){--r:2.6deg}.polaroid:nth-child(4n+3){--r:-2.8deg}
.polaroid__btn{position:relative;display:block;width:100%;text-align:left;padding:9px 9px 0;background:var(--cream);color:#2a1a1d;border-radius:6px;box-shadow:0 14px 30px rgba(0,0,0,.45);transition:box-shadow .45s var(--ease)}
.polaroid__btn img{width:100%;height:auto;border-radius:3px;background:#222}
.polaroid__cap{display:block;padding:10px 4px 14px}
.polaroid__cap b{display:block;font:400 clamp(19px,4.8vw,24px)/1.1 Playball,cursive;color:var(--red)}
.polaroid__cap small{display:block;margin-top:2px;font:500 11px/1.3 Montserrat,sans-serif;letter-spacing:.04em;color:#7a6a6c}
.polaroid__tape{position:absolute;z-index:2;top:-11px;left:50%;width:74px;height:22px;transform:translateX(-50%) rotate(-3deg);background:repeating-linear-gradient(45deg,rgba(255,182,200,.85) 0 8px,rgba(255,226,154,.85) 8px 16px);opacity:.92;border-radius:2px;box-shadow:0 2px 4px rgba(0,0,0,.2)}
.polaroid:nth-child(even) .polaroid__tape{background:repeating-linear-gradient(45deg,rgba(212,32,45,.8) 0 8px,rgba(255,246,238,.85) 8px 16px);transform:translateX(-50%) rotate(4deg)}
.polaroid__btn::after{content:"♥";position:absolute;right:12px;bottom:12px;font-size:16px;color:var(--pink);opacity:0;transform:scale(.4);transition:.35s var(--ease)}
@media (hover:hover){
  .polaroid:hover{transform:rotate(0) translateY(-8px) scale(1.03);z-index:3}
  .polaroid:hover .polaroid__btn{box-shadow:0 26px 46px rgba(0,0,0,.55)}
  .polaroid:hover .polaroid__btn::after{opacity:1;transform:scale(1)}
}
.polaroid__btn:focus-visible{outline:2px solid var(--pink);outline-offset:4px}

.js .polaroid{opacity:0;translate:0 34px;transition:transform .45s var(--ease),opacity .8s var(--ease),translate .8s var(--ease)}
.js .polaroid.is-in{opacity:1;translate:0 0}

@media (min-width:600px){.polaroids{columns:3;column-gap:24px}.polaroid{margin-bottom:30px}}
@media (min-width:900px){
  .gallery{padding-left:max(var(--pad),calc((100% - 1200px)/2));padding-right:max(var(--pad),calc((100% - 1200px)/2))}
  .polaroids{columns:4;column-gap:28px}
}

/* lightbox */
.lightbox{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;gap:8px;padding:56px 12px 24px;background:rgba(5,3,4,.93);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.lightbox[hidden]{display:none}
.lightbox figure{max-width:min(92vw,
