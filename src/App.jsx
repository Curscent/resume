import './App.css';


function JobEntry({ year, title, company, responsibilities }) {
  return (
    <div className="job">
      <div className="year">{year}</div>
      <div className="details">
        <h3>{title}</h3>
        <p>{company}</p>
        <ul>
          {responsibilities.map((responsibility, index) => (
            <li key={index}>{responsibility}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}


function App() {
  const jobHistory = [
    {
      year: "2016 - 2019",
      title: "Marketing Assistant",
      company: "JCP Fitness Gym Equipment and Services, Inc.",
      responsibilities: [
        "Part-time front desk manager during weeknights.",
        "Greet members and visitors, answers questions about members, classes, and facilities.",
        "Handle check-ins, sign-ups, and cancellations.",
        "Resolve complaints or escalate issues to upper management."
      ]
    },
    {
      year: "2018 - 2019",
      title: "Events Organizing Assistant",
      company: "Achi's Catering Services",
      responsibilities: [
        "Assist in preparing event plans, schedules, and task lists.",
        "Help secure permits, bookings, and event logistics.",
        "Help prepare serving stations and buffet setups."
      ]
    }
  ];


  return (
    <div className="container">
      <div className="sidebar">
        <img src="nextjspic.JPG" alt="Profile Picture" />
        <h1>Zoe<br />Pascua</h1>
        <h2>Contact</h2>
        <p><strong>Address</strong> City Of San Fernando</p>
        <p><strong>Phone</strong> +639098317409</p>
        <p><strong>Email</strong> zjbpascua.student@ua.edu.ph</p>


        <h3>Skills</h3>
        <ul>
          <li>Developed strong customer service abilities by assisting clients, handling inquiries, and resolving issues effectively.</li>
          <li>Gained organizational skills through managing event schedules, coordinating catering logistics, and ensuring timely task completion.</li>
          <li>Strengthened communication skills by greeting guests, answering questions, and collaborating with diverse team members.</li>
          <li>Learned adaptability and problem-solving while addressing unexpected challenges during events and front desk operations.</li>
        </ul>
      </div>


      <div className="content">
        <p>Passionate and committed fresh graduate eager to contribute to a dynamic software development team. I am skilled at learning new technologies quickly and applying them to build innovative solutions. I am committed to a collaborative approach and high standards of excellence, always ensuring my efforts align with organizational goals.</p>


        <h2>Education</h2>
        <div className="education">
          <div className="school">
            <div className="year"></div>
            <div className="details">
              <h3>GSC SPED Integrated School</h3>
              <p>General Santos City, South Cotabato, Philippines</p>
            </div>
          </div>


          <div className="school">
            <div className="year"></div>
            <div className="details">
              <h3>General Santos HOPE Christian School</h3>
              <p>General Santos City, South Cotabato, Philippines</p>
            </div>
          </div>


          <div className="school">
            <div className="year"></div>
            <div className="details">
              <h3>Pampanga High School</h3>
              <p>San Fernando, Pampanga, Philippines</p>
            </div>
          </div>


          <div className="school">
            <div className="year"></div>
            <div className="details">
              <h3>Bachelor of Science: Information Technology</h3>
              <p>University of the Assumption - San Fernando, Pampanga, Philippines</p>
            </div>
          </div>
        </div>


        <h2>Experience</h2>
        <div className="experience">
          {jobHistory.map((job, index) => (
            <JobEntry
              key={index}
              year={job.year}
              title={job.title}
              company={job.company}
              responsibilities={job.responsibilities}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


export default App;

