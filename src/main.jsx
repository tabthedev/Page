import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Routes, Route, Link, HashRouter } from "react-router-dom";

import StickyHeader from "./templates/V1/StickyHeader/StickyHeader.jsx";

import './templates/V1/v1.css'
import { Bday2025 } from "./pages/birthday/2025/Bday2025.jsx";
import { Birthday2026 } from "./pages/birthday/2026/Birthday2026.jsx";

import { MinatoGallery } from "./pages/minato/minatoGallery/MinatoGallery.jsx";

import { MinitoBot_MainPage } from "./pages/minato/minitoBot/MainPage.jsx";
import { MinitoBot_TermsOfService } from "./pages/minato/minitoBot/TermsOfService.jsx";
import { MinitoBot_PrivacyPolicy } from "./pages/minato/minitoBot/PrivacyPolicy.jsx";
import Redirect from "./templates/designV0/Redirect.jsx";
import Portfolios from "./pages/portfolios/Portfolios.jsx";
import BirthdayPage_Hina2026 from "./pages/birthday/2026/hina/hinaBDay2026.jsx";

import './index.css'
import v1_StickyHeaderHeading from './templates/V1/StickyHeader/StickyHeaderHeading.jsx';
import Box from './templates/V1/Articles/Box.jsx';

function Home() {
  const Header = StickyHeader(v1_StickyHeaderHeading("넣을게 없다"))

  return <>
    {Header}
    <Box>
      <h3>
        프로필
        <div id="main_ProfileLinks">
        {[
          {
            src: "/brandLogos/YouTube/Digital/yt_icon_white_digital.png",
            alt: "Youtube",
            link: "https://www.youtube.com/@tabk123"
          },
          {
            src: "/brandLogos/X/logo-white.png",
            alt: "X",
            link: "https://www.x.com/tabthedev"
          },
          {
            src: "/brandLogos/Discord/Discord-Symbol-White.svg",
            alt: "Discord",
            link: "https://discordapp.com/users/694803206248726538"
          },
          {
            src: "/brandLogos/Roblox_Icon.png",
            alt: "Roblox",
            link: "https://www.roblox.com/users/261189852/profile"
          },
          {
            src: "/brandLogos/GitHub/SVG/GitHub_Invertocat_White.svg",
            alt: "Github",
            link: "https://www.github.com/tabthedev"
          },
        ].reverse().map((value)=>{
          return <Link to={value.link}><img src={value.src} alt={value.alt} /></Link>
        })}
      </div>
      </h3>
      
      <h4>김태희 | TAEHUI KIM</h4>

      <b>Common developer mainly works on Roblox.</b> <br/>
      - Birthday : Feb. 06. 2010 <br/>
      - Nationality : South Korea <br/>
    </Box>

    <h2 style={{
      marginBottom: "5px"
    }}>관상용</h2>
    <Link to="/birthday/2025-legacy">2025 생일 (레거시)</Link>
    <br />
    <Link to="/birthday/2026">2026 생일</Link>
    <br />
    <br />
    {/* <Link to="minato-my-beloved">미나토 갤러리</Link> */}
    
    {/* <h2 style={{
      marginBottom: "5px"
    }}>미니토 디스코드 봇</h2>
    <Link to="minito-bot">봇 링크</Link>
    <br />
    <Link to="minito-bot/privacy-policy">개인정보처리방침 (영문)</Link>
    <br />
    <Link to="minito-bot/terms-of-service">이용약관 (영문)</Link> */}
  </>
}

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/*" element={Redirect("./")}></Route>

        <Route path="/birthday/2025-legacy" element={<Bday2025/>}></Route>
        <Route path="/birthday/2026" element={<Birthday2026/>}></Route>
        <Route path="/birthday/hina-2026" element={<BirthdayPage_Hina2026/>}></Route>

        <Route path="/minato-my-beloved" element={<MinatoGallery/>}></Route>

        <Route path="/minito-bot" element={<MinitoBot_MainPage/>}></Route>
        <Route path="/minito-bot/privacy-policy" element={<MinitoBot_PrivacyPolicy/>}></Route>
        <Route path="/minito-bot/terms-of-service" element={<MinitoBot_TermsOfService/>}></Route>

        <Route path="/portfolios" element={<Portfolios/>}>
        
        </Route>

        <Route path="/ESC-submission" element={Redirect("https://forms.gle/zFjSqiZhqnxNwU8E9")}></Route>
      </Routes>
    </HashRouter>
  // </StrictMode>,
)