import React from "react";

export default function Pages() {
  return (
    <div className="min-h-screen font-sans text-slate-800 antialiased bg-slate-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="font-black text-2xl tracking-tight text-slate-900">
                Neitabond<span className="text-brand-600">.</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <a
                href="#about"
                className="text-slate-600 hover:text-brand-600 font-medium transition-colors"
              >
                关于我们
              </a>
              <a
                href="#advantages"
                className="text-slate-600 hover:text-brand-600 font-medium transition-colors"
              >
                核心优势
              </a>
              <a
                href="#contact"
                className="bg-brand-600 text-white px-6 py-2 rounded-full font-medium hover:bg-brand-800 transition-colors shadow-lg shadow-brand-500/30"
              >
                联系我们
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="hero-pattern text-white py-24 sm:py-32 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full glass-card text-brand-100 text-sm font-semibold tracking-wider">
            领先的工贸一体化铝塑板制造商
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            卓越品质，
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              铸就全球信赖
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg sm:text-xl text-slate-300 mx-auto mb-10 leading-relaxed">
            24年专注铝塑板（ACP）研发与制造，20年深耕国际市场。
            <br className="hidden sm:block" />
            Neitabond 为全球建筑与装饰行业提供高品质、定制化的材料解决方案。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#advantages"
              className="bg-white text-slate-900 px-8 py-3.5 rounded-full font-bold text-lg hover:bg-slate-100 transition-transform hover:-translate-y-0.5 shadow-xl"
            >
              了解我们的实力
            </a>
            <a
              href="#contact"
              className="glass-card text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-white/10 transition-transform hover:-translate-y-0.5"
            >
              获取报价
            </a>
          </div>
        </div>
      </div>

      <div
        id="advantages"
        className="py-20 bg-white relative -mt-10 mx-4 sm:mx-auto max-w-7xl rounded-2xl shadow-xl z-10"
      >
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">用数据证明实力</h2>
          <div className="w-16 h-1 bg-brand-600 mx-auto rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8 lg:px-12">
          <div className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="w-16 h-16 mx-auto bg-blue-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-2">
              24<span className="text-xl text-slate-500 font-bold ml-1">年</span>
            </h3>
            <p className="text-lg font-semibold text-brand-600 mb-2">铝塑板生产经验</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              二十余载行业沉淀，工艺成熟，品质稳定，是您值得信赖的制造专家。
            </p>
          </div>

          <div className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="w-16 h-16 mx-auto bg-blue-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-2">
              20<span className="text-xl text-slate-500 font-bold ml-1">年</span>
            </h3>
            <p className="text-lg font-semibold text-brand-600 mb-2">国际出口经验</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              产品远销全球，深谙各国质量标准与清关流程，提供无忧的国际贸易服务。
            </p>
          </div>

          <div className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="w-16 h-16 mx-auto bg-blue-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5"
                />
              </svg>
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-2">
              8<span className="text-xl text-slate-500 font-bold ml-1">条</span>
            </h3>
            <p className="text-lg font-semibold text-brand-600 mb-2">先进生产线</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              规模化智能产线与严格质检流程，保障交期稳定，满足大批量与定制化需求。
            </p>
          </div>
        </div>
      </div>

      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">关于 Neitabond</h2>
            <p className="text-slate-600 leading-relaxed">
              我们专注铝塑板（ACP）研发与制造，提供从原材料、涂装、复合到检验出厂的一站式能力，
              支持多规格、多颜色、多表面处理的定制交付，服务全球建筑幕墙与室内装饰项目。
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-brand-50 to-white border border-slate-100 p-8 shadow-sm">
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-white border border-slate-100">
                <div className="text-sm text-slate-500">质量体系</div>
                <div className="text-lg font-bold text-slate-900">稳定可追溯</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-100">
                <div className="text-sm text-slate-500">交付能力</div>
                <div className="text-lg font-bold text-slate-900">准时可扩产</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-100">
                <div className="text-sm text-slate-500">产品支持</div>
                <div className="text-lg font-bold text-slate-900">OEM/ODM</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-100">
                <div className="text-sm text-slate-500">国际经验</div>
                <div className="text-lg font-bold text-slate-900">流程更顺畅</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-extrabold">获取样品与报价</h2>
              <p className="text-slate-300 mt-2">
                告诉我们需求规格、数量与目的地，我们会尽快给出专业建议与报价。
              </p>
            </div>
            <a
              href="mailto:sales@example.com"
              className="bg-brand-600 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-brand-800 transition-colors shadow-lg shadow-brand-500/30"
            >
              发送邮件咨询
            </a>
          </div>
          <div className="mt-10 text-sm text-slate-400">
            © {new Date().getFullYear()} Neitabond. All rights reserved.
          </div>
        </div>
      </section>
    </div>
  );
}