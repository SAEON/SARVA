import CgcShowcase from "../components/CgcShowcase";
import { Link } from "react-router-dom";
import "../styles/partners.css";
import spuLogo from "../assets/cgc/spu.png";
import ufsLogo from "../assets/cgc/ufs.svg";
import ufhLogo from "../assets/cgc/ufh.svg";
import ulLogo from "../assets/cgc/ul.png";
import wsuLogo from "../assets/cgc/wsu.png";
import nwuLogo from "../assets/cgc/nwu-acronym-purple.png";
import vendaLogo from "../assets/cgc/Uni_Ven.png";
import ukznLogo from "../assets/cgc/ukzn.png";

const centres = [
    {name:"Sol Plaatje University", location:"Kimberley · Northern Cape", logo:spuLogo, text:"Research on global-change risks and vulnerabilities in arid landscapes, with postgraduate training and locally relevant research.", href:"https://www.spu.ac.za/index.php/centre-for-global-change/", action:"Visit the centre"},
    {name:"University of the Free State", location:"Qwaqwa Campus · Free State", logo:ufsLogo, text:"Research and community engagement connecting science and society, sustainable resource use and climate adaptation around Qwaqwa.", href:"https://www.ufs.ac.za/research/research/research-collaboration-and-services/centre-for-global-change", action:"Visit the centre"},
    {name:"University of Fort Hare", location:"Eastern Cape", logo:ufhLogo, text:"Global-change research and postgraduate development, supporting students to contribute knowledge and solutions for society.", href:"https://www.ufh.ac.za/news/ufhs-centre-for-global-change-champions-student-development-in-dsti-nrf-global-change-grand-challenge-research-programme", action:"Read about the centre"},
    {name:"University of Limpopo", location:"Limpopo", logo:ulLogo, text:"Global-change research and capacity building, including climate-change training through the School of Agriculture and Environmental Sciences.", href:"https://www.ul.ac.za/first-cohort-of-graduates-equipped-to-tackle-climate-change-challenges/", action:"Read about the centre"},
    {name:"Walter Sisulu University", location:"Eastern Cape", logo:wsuLogo, text:"Research and knowledge sharing on food and water security, climate change, environmental management and biodiversity for communities and municipalities.", href:"https://wsu.ac.za/en/risk-vulnerability-science-centre", action:"Visit the centre", note:"The university page retains the earlier Risk & Vulnerability Science Centre heading."},
    {name:"North-West University", location:"North West", logo:nwuLogo, text:"Research and postgraduate development in global change, supporting knowledge and solutions for environmental and societal challenges.", href:"https://www.nwu.ac.za/", action:"Visit the university"},
    {name:"University of Venda", location:"Limpopo", logo:vendaLogo, text:"Research and postgraduate development in global change, with a focus on environmental sustainability and community needs.", href:"https://www.univen.ac.za/", action:"Visit the university"},
    {name:"University of KwaZulu-Natal", location:"KwaZulu-Natal", logo:ukznLogo, text:"Explore the University of KwaZulu-Natal's research, postgraduate training and collaboration across environmental and global-change topics.", href:"https://ukzn.ac.za/", action:"Visit the university"},
];

export default function CentresGlobalChange() {
    return <div className="sarva-partners sarva-cgc">
        <Link className="sarva-cgc__back" to="/partners">← Partners &amp; Collaborators</Link>
        <header className="sarva-partners__heading sarva-cgc__heading">
            <h1>Centres for Global Change</h1>
        </header>

        <section className="sarva-cgc__intro">
            <h2>Research with local relevance</h2>
            <p>The Centres for Global Change are supported through the DSTI–NRF Global Change programme. They bring together research, postgraduate training and knowledge sharing to help communities respond to environmental change.</p>
        </section>
        <CgcShowcase />
        <section aria-labelledby="cgc-centres-heading">
            <h2 className="sarva-cgc__sectionTitle" id="cgc-centres-heading">Participating universities</h2>
            <div className="sarva-cgc__grid">
                {centres.map(centre => (
                    <article className="sarva-partners__card sarva-cgc__centre" key={centre.name}>
                        <div className="sarva-cgc__logo"><img src={centre.logo} alt={centre.name + " logo"} /></div>
                        <span className="sarva-partners__tag">{centre.location}</span>
                        <h3>{centre.name}</h3>
                        <p>{centre.text}</p>
                        {centre.note && <p className="sarva-cgc__note">{centre.note}</p>}
                        <a className="sarva-partners__action" href={centre.href} target="_blank" rel="noopener noreferrer">
                            {centre.action} <span className="sarva-partners__externalIcon" aria-hidden="true">↗</span>
                        </a>
                    </article>
                ))}
            </div>
        </section>
        <section className="sarva-partners__next sarva-cgc__sources">
            <h2>Sources and updates</h2>
            <p>The original five entries were checked in October 2026. North-West University and the University of Venda were added following team confirmation in November 2026. This page introduces participating institutions; it is not a complete directory of projects or staff.</p>
            <div className="sarva-cgc__sourceLinks">
                <a href="https://www.nrf.ac.za/core-mandate-business-divisions/riisa-directorates/strategic-science-missions-ssm/" target="_blank" rel="noopener noreferrer">NRF programme information <span className="sarva-partners__externalIcon" aria-hidden="true">↗</span></a>
                <Link to="/contact">Suggest an update or share centre information →</Link>
            </div>
        </section>
    </div>;
}
