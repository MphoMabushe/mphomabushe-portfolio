import { Container, Row, Col,Nav,Tab} from "react-bootstrap";
import colorShap2 from "../assets/img/color-sharp2.png";
import { ProjectCards } from "./ProjectCards";
import projImgl from "../assets/img/project-img1.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.png";


export const Projects = () => {
const projects =[
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl: projImgl,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl: projImg2,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl: projImg3,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl: projImgl,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl: projImg2,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl: projImg3,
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
                hfhje kdhwgd lhwfr qwdgfj jdjsks jqhdtrb hdgwgfsh ndhdgfh jwuqtd <br></br> lohwvfw gwqgj gqfsvh hwuwwuhd hsgsgjw dgqtdywu hdgfdwue hddgfqyeu hdgdtwuwh hdgdgd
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
            <Row>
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
          </Tab.Pane>
          <Tab.Pane eventKey="second"><p>usahnjdkvn hbjcafushij hfdksjjgodihorsfiueabw</p></Tab.Pane>
          <Tab.Pane eventKey="third"><p>usahnjdkvn hbjcafushij hfdksjjgodihorsfiueabw</p></Tab.Pane>
          </Tab.Content>
          </Tab.Container>
            </Col>
        </Row>
    </Container>
<img className="background-image-right" src={colorShap2} alt=""></img>
</section>

    )
}