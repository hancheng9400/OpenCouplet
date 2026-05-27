import React, { useState } from 'react';
import ChatPanel from './ChatPanel.jsx';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="light min-h-screen flex flex-col relative overflow-hidden bg-background text-on-background">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <img alt="Scholarly background" className="w-full h-full object-cover" src="/DSC_7995.jpg" />
      </div>
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(138, 126, 106, 0.05) 0%, transparent 70%)'
      }}></div>

      <header className="w-full top-0 sticky bg-background/80 backdrop-blur-md transition-colors duration-300 z-50 border-b border-outline-variant/30">
        <div className="flex justify-between items-center w-full px-8 py-6 max-w-screen-2xl mx-auto">
          <div className="text-2xl font-headline font-bold tracking-tighter text-black">OpenCouplet</div>
          <nav className="hidden md:flex items-center gap-10 text-lg font-medium tracking-tight" style={{ fontFamily: 'Noto Serif SC' }}>
            <a 
              href="/pages/作者产量长尾分布图.html" 
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-all duration-300 hover:text-primary hover:scale-105 text-black"
            >
              作者产量长尾分布图
            </a>
            <a 
              href="/pages/地域楹联信息分析.html" 
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-all duration-300 hover:text-primary hover:scale-105 text-black"
            >
              地域楹联信息分析
            </a>
            <a 
              href="/pages/高频意象词云图.html" 
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-all duration-300 hover:text-primary hover:scale-105 text-black"
            >
              高频意象词云图
            </a>
            <a 
              href="/pages/全国楹联聚集度分布地图.html" 
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-all duration-300 hover:text-primary hover:scale-105 text-black"
            >
              全国楹联聚集度分布地图
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:scale-95 duration-200 ease-out"
            >
              <span className="material-symbols-outlined">chat</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center px-6 relative z-10 -mt-20">

        <section id="overview" className="w-full max-w-4xl mx-auto text-center py-40">
          <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold tracking-[0.2em] mb-4 drop-shadow-sm" style={{ color: '#FFFFFF', WebkitTextStroke: '1px white' }}>
            中国名胜古迹楹联计量分析
          </h2>
          <h1 className="font-headline text-lg md:text-xl uppercase tracking-[0.5em] mb-24 opacity-80 drop-shadow-sm" style={{ color: '#FFFFFF' }}>
            Quantitative Analysis of Couplets
          </h1>
          
          <div className="relative w-full max-w-2xl mx-auto group">
            <button
              onClick={() => setChatOpen(true)}
              className="block w-full max-w-xs mx-auto py-5 text-center font-label text-lg uppercase tracking-[0.4em] font-bold transition-all duration-300 shadow-xl border rounded-full bg-transparent text-white border-white hover:bg-white/10 hover:scale-105"
            >
              Seek
            </button>
          </div>
        </section>
      </main>

      <footer className="w-full py-12 border-t border-outline-variant/30 bg-surface-container-low relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 w-full max-w-screen-2xl mx-auto">
          <div className="text-center sm:text-left">
            <p className="text-sm text-on-surface-variant font-medium" style={{ fontFamily: 'Manrope, sans-serif' }}>
              © 2024 The Imperial Archivist. Curating History through Modern Science.
            </p>
            <p className="text-[10px] text-on-surface-variant/70 mt-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Reference: 辽宁省楹联学会. 中国名胜古迹新楹联选萃 [M]. 沈阳: 辽宁大学出版社, 1991. ISBN: 9787561013243.
            </p>
          </div>
          <div className="flex gap-8">
            <a className="text-xs uppercase tracking-widest hover:text-secondary underline underline-offset-4 transition-opacity opacity-80 hover:opacity-100 text-black cursor-pointer" style={{ fontFamily: 'Manrope, sans-serif' }} onClick={() => setDisclaimerOpen(true)}>免责声明</a>
            <a className="text-xs tracking-wider hover:text-secondary underline underline-offset-4 transition-opacity opacity-80 hover:opacity-100 text-black" style={{ fontFamily: 'Manrope, sans-serif' }} href="https://github.com/hancheng9400" target="_blank" rel="noopener noreferrer">联系我们</a>
            <a className="text-xs tracking-wider hover:text-secondary underline underline-offset-4 transition-opacity opacity-80 hover:opacity-100 text-black" style={{ fontFamily: 'Manrope, sans-serif' }} href="https://info.njau.edu.cn/" target="_blank" rel="noopener noreferrer">南京农业大学信息管理学院</a>
            <a className="text-xs tracking-wider hover:text-secondary underline underline-offset-4 transition-opacity opacity-80 hover:opacity-100 text-black" style={{ fontFamily: 'Manrope, sans-serif' }} href="http://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">苏ICP备2026033378号</a>
          </div>
        </div>
      </footer>

      <div className="fixed -bottom-20 -right-20 w-96 h-96 rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: 'rgba(139, 168, 160, 0.1)' }}></div>
      <div className="fixed top-20 -left-20 w-64 h-64 rounded-full blur-[100px] pointer-events-none" style={{ backgroundColor: 'rgba(138, 126, 106, 0.1)' }}></div>

      {sidebarOpen && (
        <div className="fixed inset-y-0 right-0 w-[600px] bg-surface-container shadow-2xl z-[100] flex flex-col border-l border-outline-variant">
          <div className="flex items-center justify-between p-4 border-b border-outline-variant">
            <h3 className="text-lg font-headline font-bold text-on-surface">中国名胜古迹新楹联选萃</h3>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-surface-variant rounded-full transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="flex-grow overflow-y-auto">
            <iframe
              src="/data/book.pdf#page=1&view=FitH"
              className="w-full h-full"
              style={{ minHeight: 'calc(100vh - 80px)' }}
              title="中国名胜古迹新楹联选萃"
            />
          </div>
        </div>
      )}

      {chatOpen && <ChatPanel onClose={() => setChatOpen(false)} />}

      {disclaimerOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setDisclaimerOpen(false)}
          ></div>
          <div className="relative w-full max-w-3xl max-h-[85vh] bg-background border border-outline-variant/40 shadow-2xl flex flex-col" style={{ borderRadius: '0.25rem' }}>
            <div className="flex items-center justify-between px-8 py-5 border-b border-outline-variant/30 shrink-0">
              <div>
                <h3 className="text-xl font-headline font-bold tracking-wider text-on-surface">免责声明</h3>
                <p className="text-xs text-on-surface-variant mt-0.5" style={{ fontFamily: 'Manrope, sans-serif' }}>生效日期：2024年</p>
              </div>
              <button
                onClick={() => setDisclaimerOpen(false)}
                className="p-2 hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="overflow-y-auto px-8 py-6 text-sm leading-loose text-on-surface space-y-6" style={{ fontFamily: 'Noto Serif SC, Noto Serif, serif' }}>
              <p>欢迎访问 OpenCouplet Analytics（"联脉" / "The Imperial Archivist"）。本网站为学术研究性质的数字人文项目，致力于中国名胜古迹楹联的计量分析与可视化展示。访问和使用本网站即表示您已阅读、理解并同意本免责声明的全部条款。如您不同意本声明的任何内容，请立即停止使用本网站。</p>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">一、服务性质与免责</h4>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>本网站所提供的一切内容（包括但不限于数据分析图表、可视化作品、学术解读文字、图片及原始文献数字化副本）<strong>仅供学术研究、教育教学和个人学习参考之用</strong>，不构成任何形式的商业建议、法律意见或专业咨询。</li>
                  <li>本网站的全部数据分析结果均基于特定来源文献（详见第八条"数据来源声明"）经计算方法生成，受限于样本范围、算法选择及人工标注等因素，<strong>不保证分析结果的绝对准确性、完整性和普适性</strong>。使用者因依赖本网站内容而产生的任何决策或行为，本网站及项目维护者不承担任何法律责任。</li>
                  <li>本网站内容按"<strong>现状</strong>"（As Is）提供，项目维护者不对内容的时效性、无误性做出任何明示或默示的担保，且保留在不事先通知的情况下修改、更新或删除网站内容的权利。</li>
                </ol>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">二、知识产权与版权声明</h4>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>本网站上的<strong>原创数据分析成果、可视化图表、学术解读文字及网站整体设计</strong>的著作权归 OpenCouplet Analytics 项目团队所有，受《中华人民共和国著作权法》及相关国际知识产权条约的保护。</li>
                  <li>本网站引用的原始文献《中国名胜古迹新楹联选萃》（辽宁大学出版社，1991年，ISBN: 9787561013243）的著作权归原出版社及作者所有。本网站对该文献的数字化副本的展示<strong>严格限于学术研究与教育目的</strong>，属于《中华人民共和国著作权法》第二十四条规定的合理使用范畴。如权利人认为该使用超出合理范围，请通过本声明第九条所列联系方式通知我们，我们将在收到通知后的合理期限内予以处理。</li>
                  <li>未经本网站项目团队书面许可，<strong>禁止任何个人或机构</strong>将本网站的原创内容用于商业目的，包括但不限于复制、分发、出版、翻译、改编或在商业产品中嵌入使用。</li>
                  <li>学术引用本网站数据或图表时，须以适当方式注明来源。建议引用格式如下：<br/>
                    <span className="block bg-surface-container-low border-l-2 border-primary/40 pl-4 py-1.5 my-1 text-on-surface-variant">OpenCouplet Analytics. (2024). <em>中国名胜古迹楹联计量分析系统</em>. http://opencouplet.org.cn/</span>
                  </li>
                </ol>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">三、外部链接免责</h4>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>本网站可能包含指向第三方网站或服务的超链接（包括但不限于学术数据库、字体服务、外部对话系统等）。<strong>本网站对任何第三方网站的内容、隐私政策、服务条款或运营方式不享有控制权，亦不对其做出任何担保或承担任何责任。</strong></li>
                  <li>用户通过本网站链接访问第三方服务时，应自行阅读并遵守该第三方网站的使用条款和隐私政策。因使用第三方服务而产生的任何风险、损失或纠纷，由用户与该第三方自行解决，本网站不承担任何责任。</li>
                </ol>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">四、用户行为规范</h4>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>用户在使用本网站时，应遵守中华人民共和国法律法规，不得利用本网站从事任何违法违规活动。</li>
                  <li>禁止对本网站进行任何形式的<strong>自动化批量数据抓取、爬取或下载</strong>，除非事先获得项目团队的书面授权。</li>
                  <li>禁止以任何方式干扰、破坏或试图绕过本网站的正常运行机制和安全保护措施。</li>
                </ol>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">五、隐私保护</h4>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>本网站为纯粹的学术展示项目，<strong>不设用户注册系统，不主动收集任何用户的个人身份信息</strong>。</li>
                  <li>本网站可能使用 Google Fonts 等第三方字体服务，该等服务提供商可能根据其自身的隐私政策收集访问者的技术数据（如 IP 地址、浏览器类型等）。本网站不对第三方服务的数据收集行为承担责任，建议用户查阅相关服务商的隐私政策以了解详情。</li>
                  <li>本网站不使用 Cookie 或其他追踪技术进行用户行为分析或个性化推荐。</li>
                </ol>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">六、技术免责</h4>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>本网站基于现代 Web 技术（React、ECharts、Vite 等）构建，建议使用最新版本的主流浏览器访问以获得最佳体验。对于因浏览器兼容性、网络环境、设备性能等非本网站可控因素导致的访问异常或显示差异，本网站不承担责任。</li>
                  <li>本网站可能因系统维护、技术升级或不可抗力等原因暂时中断服务。项目维护者将尽力保障服务的连续性，但不对服务中断造成的任何损失承担责任。</li>
                </ol>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">七、未成年人保护</h4>
                <p>本网站内容涉及文学、历史及计量分析等学术主题，整体适合青少年访问。但我们建议未成年人<strong>在监护人指导下</strong>使用本网站。如您是未成年人的监护人，并对被监护人的信息保护有任何疑虑，请通过本声明第九条所列方式联系我们。</p>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">八、数据来源声明</h4>
                <p className="mb-1">本网站的全部原始数据来源于以下文献：</p>
                <p className="bg-surface-container-low border-l-2 border-primary/40 pl-4 py-1.5 my-1 text-on-surface-variant">辽宁省楹联学会 编. (1991). <em>中国名胜古迹新楹联选萃</em>. 沈阳: 辽宁大学出版社. ISBN: 9787561013243.</p>
                <p>数据分析过程中所采用的词表、地理数据及其他辅助数据均来自公开的学术资源或开源项目。如有疏漏或引用不周之处，欢迎指正，我们将及时更正。</p>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">九、联系方式</h4>
                <p className="mb-1">如您对本免责声明有任何疑问、意见或建议，或需要报告版权、内容相关问题，请通过以下方式与我们联系：</p>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li><strong>电子邮件</strong>：15390459400@163.com</li>
                  <li><strong>GitHub Issues</strong>：https://github.com/hancheng9400/OpenCouplet-.git</li>
                </ul>
                <p className="mt-2 text-on-surface-variant">我们将在收到来函后的 15 个工作日内予以回复。</p>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">十、声明的修改</h4>
                <p>本网站保留随时修改本免责声明的权利。修改后的声明将在本页面发布并更新"生效日期"，恕不另行逐一通知。建议用户定期查阅本页面以了解最新条款。继续使用本网站即视为同意并接受修改后的声明。</p>
              </div>

              <div>
                <h4 className="text-base font-headline font-bold mb-2 tracking-wide">十一、法律适用与管辖</h4>
                <p>本免责声明的订立、解释、执行及争议解决均适用<strong>中华人民共和国法律</strong>。因本声明或使用本网站所产生的任何争议，双方应首先友好协商解决；协商不成的，任何一方均有权向项目维护者所在地有管辖权的人民法院提起诉讼。</p>
              </div>

              <div className="pt-4 border-t border-outline-variant/30">
                <p className="text-xs text-on-surface-variant" style={{ fontFamily: 'Manrope, sans-serif' }}>最后更新日期：2024年</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
