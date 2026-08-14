import { Container, Row, Col,Nav,Tab} from "react-bootstrap";
import colorShap2 from "../assets/img/color-sharp2.png";
import { ProjectCards } from "./ProjectCards";
import projImgl from "../assets/img/weatherapp-javascript.png";
import projImg2 from "../assets/img/weather-reactapp.png";
import projImg3 from "../assets/img/dictionery-app.png";
import projImg4 from "../assets/img/portfoli-responsiveapp.png";
import projImg5 from "../assets/img/portfolio-reactapp.png";



export const Projects = () => {
const projects =[
{  title:"Weather App",
  description: "Responsive Java script weather app",
  imgUrl: projImgl,
},
{  title:"Weather App",
  description: "React  weather app",
  imgUrl: projImg2,
},

];
const projects2 =[
{  title:"Dictionery",
  description: "AI powered dictionery app",
  imgUrl: projImg3,
}
];
const projects3 =[
{  title:"Portfolio",
  description: "Java Script Built Portfolio",
  imgUrl: projImg4,
},
{  title:"Portfolio",
  description: "React Portfolion Website",
  imgUrl: projImg5,
},
];


    return(
<section className="project" id="projects">
    <Container>
        <Row>
            <Col>
            <h2>
               Projects 
            </h2>
            <p>
               These are a selection of my recent work ,showcasing my ability to build dynamic and responsive websites
               </p>
               <Tab.Container id="projects-tabs" defaultActiveKey="first">
             <Nav variant="pills"  className="nav-pills mb-5 justify-content align-items-center" id="pills-tab">
            <Nav.Item>
                <Nav.Link eventKey="first">Tab1</Nav.Link>
                </Nav.Item>
                <Nav.Item>
              <Nav.Link eventKey="second">Tab2</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="third">Tab 3</Nav.Link>
            </Nav.Item>
          </Nav>
          <Tab.Content>
          <Tab.Pane eventKey="first">
            <Row className="justify-content-center">
               {
                projects.map(
                    (project, index) => {
                        return(
                            <ProjectCards key={index}{...project}/>
                        )
                    }
                )
               } 
            </Row>
            <p>A weather app built twice,first with vanilla JavaScript to fetch and display live weather data, current conditions, and a 5-day forecast for any searched city, then rebuilt in React for cleaner component structure and state management.</p>
            <button className="proj-link-button"><a href="https://mphoweatherapp.netlify.app/">Java Script Website</a></button><button className="proj-link"><a href="https://reatrapp.netlify.app/">React Weather App</a></button>
          </Tab.Pane>
          <Tab.Pane eventKey="second">
            <Row className="justify-content-center">
               {
                projects2.map(
                    (project, index) => {
                        return(
                            <ProjectCards key={index}{...project}/>
                        )
                    }
                )
               } 
            </Row>
            <p>Built with an AI language model at its core, this dictionary app takes any word a user submits and returns a clean, easy-to-read definition alongside a real-world example sentence — combining the simplicity of a search bar with the flexibility of AI-generated language.</p>
            <button className="proj-link-button"><a href="https://dictionary-mpho.netlify.app/">Dictionery Website</a></button>
            </Tab.Pane>
          <Tab.Pane eventKey="third">
            <Row className="justify-content-center">
               {
                projects3.map(
                    (project, index) => {
                        return(
                            <ProjectCards key={index}{...project}/>
                        )
                    }
                )
               } 
            </Row>
            <p>This portfolio was built twice.First with  JavaScript, HTML, and CSS to master responsive design fundamentals, then rebuilt in React to practice component-based architecture and cleaner state management, resulting in a more refined, modern site with dedicated Home, Projects, and Resume pages.</p>
            <button className="proj-link-button"><a href="https://mpho-portfolio-d9f5d1.netlify.app/">Responsive Portfolio Website</a></button><button className="proj-link"><a href="https://mphomabushe.netlify.app/projects">React Portfolio Website</a></button>
            </Tab.Pane>
          </Tab.Content>
          </Tab.Container>
            </Col>
        </Row>
    </Container>
<img className="background-image-right" src={colorShap2} alt=""></img>
</section>

    )
}