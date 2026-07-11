import { Container, Row, Col,Nav,Tab, TabContainer, TabContent} from "react-bootstrap";
import projImgl from "../assets/img/project-img1.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.png";


export const Projects = ()=> {
const projects =[
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl:projImgl,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl:projImg2,
},
{  title:"Business Startup",
  description: "Design and Development",
  imgUrl:projImg3,
},

];
    return(
<section className="project" id="project">
    <Container>
        <Row>
            <Col>
            <h2>
               Projects 
            </h2>
            <p>
                hfhje kdhwgd lhwfr qwdgfj jdjsks jqhdtrb hdgwgfsh ndhdgfh jwuqtd <br></br> lohwvfw gwqgj gqfsvh hwuwwuhd hsgsgjw dgqtdywu hdgfdwue hddgfqyeu hdgdtwuwh hdgdgd
               </p>
               <Tab.Container id="projects-tab" defaultActiveKey={"first"}>
             <Nav variant="pills" className="flex-column">
            <Nav.Item>
                <Nav.Link eventKey="first">Tab1</Nav.Link>
              <Nav.Link eventKey="second">Tab2</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="third">Tab 3</Nav.Link>
            </Nav.Item>
          </Nav>
          <TabContent>
          <Tab.Pane eventKey={ "first"}>
            <Row>
               {
                projects.map(
                    (project, index)=>{
                        return(
                            <p>{project.title}</p>
                        )
                    }
                )
               } 
            </Row>

          </Tab.Pane>
          </TabContent>
          </Tab.Container>
            </Col>
        </Row>
    </Container>

</section>

    )
}