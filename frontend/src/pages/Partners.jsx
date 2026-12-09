import { Link } from "react-router-dom";
import "../styles/partners.css";
import nwoLogo from "../assets/logos/NWO.svg";
import labLogo from "../assets/logos/environmental-data-research-lab.svg";
import spuLogo from "../assets/cgc/spu.png";
import ufsLogo from "../assets/cgc/ufs.svg";
import ufhLogo from "../assets/cgc/ufh.svg";
import ulLogo from "../assets/cgc/ul.png";
import wsuLogo from "../assets/cgc/wsu.png";
import nwuLogo from "../assets/cgc/nwu-acronym-purple.png";
import vendaLogo from "../assets/cgc/Uni_Ven.png";
import ukznLogo from "../assets/cgc/ukzn.png";

const wefUrl = import.meta.env.VITE_WEF_NEXUS_URL || "/wef-nexus/";
const dsLabUrl = import.meta.env.VITE_DSLAB_URL || "https://ds-lab.saeon.ac.za/";

const universityLogos = [
    ["Sol Plaatje University", spuLogo],
    ["University of the Free State", ufsLogo],
    ["University of Fort Hare", ufhLogo],
    ["University of Limpopo", ulLogo],
    ["Walter Sisulu University", wsuLogo],
    ["North-West University", nwuLogo],
    ["University of Venda", vendaLogo],
    ["University of KwaZulu-Natal", ukznLogo],
];

const partnerLogos = [
    ["NWO", nwoLogo],
    ["Environmental Data & Research Lab", labLogo],
    ...universityLogos,
];

export default function Partners() {
    return <div className="sarva-partners sarva-partners--landing">
        <header className="sarva-partners__heading">
            <h1>Partners &amp; Collaborators</h1>
            <p>Connecting research, shared knowledge and tools to understand risk and vulnerability in South Africa.</p>
        </header>
        <section className="sarva-partners__grid" aria-label="Collaborative projects and platforms">
            <article className="sarva-partners__card sarva-partners__card--featured">
                <span className="sarva-partners__tag">RESEARCH COLLABORATION</span>
                <h2>WEF+Health Nexus</h2>
                <p>Exploring spatial inequalities in water, energy and food security, their implications for public health, and the consequences of climate change in rural South Africa.</p>
                {wefUrl ? <a className="sarva-partners__action" href={wefUrl} target="_blank" rel="noopener noreferrer">Open WEF Nexus <span className="sarva-partners__externalIcon" aria-hidden="true">↗</span></a> : <p className="sarva-partners__pending">Project website link will be added when published.</p>}
            </article>
            <article className="sarva-partners__card sarva-partners__card--featured">
                <span className="sarva-partners__tag">LEARNING &amp; TOOLS</span>
                <h2>Environmental Data &amp; Research Lab</h2>
                <p>Tutorials, prototype applications and practical environmental data science workflows from across SAEON.</p>
                <a className="sarva-partners__action" href={dsLabUrl} target="_blank" rel="noopener noreferrer">Open EDR Lab <span className="sarva-partners__externalIcon" aria-hidden="true">↗</span></a>
            </article>
            <article className="sarva-partners__card sarva-partners__card--featured">
                <span className="sarva-partners__tag">UNIVERSITY RESEARCH NETWORK</span>
                <h2>Centres for Global Change</h2>
                <p>Sol Plaatje · Free State · Fort Hare · Limpopo · Walter Sisulu · North-West · Venda · University of KwaZulu-Natal</p>
                <Link className="sarva-partners__action" to="/partners/centres-for-global-change">Explore centres →</Link>
            </article>
        </section>
        <section className="sarva-partners__next">
            <div>
                <h2>Growing our collaborations</h2>
                <p>We are reviewing where FDS best fits within SARVA and welcome information about further collaborations.</p>
            </div>
            <Link className="sarva-partners__action" to="/contact">Contact SARVA about a collaboration →</Link>
        </section>
        <section className="sarva-partners__logoStrip" aria-labelledby="collaborating-partners-heading">
            <h2 id="collaborating-partners-heading">Our Collaborating Partners</h2>
            <ul>
                {partnerLogos.map(([name, logo]) => (
                    <li key={name}><img src={logo} alt={name} /></li>
                ))}
            </ul>
        </section>
    </div>;
}
