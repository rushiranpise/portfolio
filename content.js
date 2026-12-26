/* ============================================================
   content.js - settings for the interactive parts of the site.
   Edit this file, then the text in index.html (search for "Rushi").
   ============================================================ */
window.SITE = {
  name: 'Rushi Ashok Ranpise',
  email: 'rranpiseasu@gmail.com',          // shown on the site and used by "Ask my portfolio"
  formEmail: 'rranpiseasu@gmail.com',      // where the contact form delivers messages (FormSubmit.co)
  timezone: 'America/Phoenix',             // live clock in the contact card
  tzLabel: 'MST',

  /* The three scrolling rows of skill tags */
  marquee: [
    ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Keras', 'Hugging Face', 'OpenCV', 'NumPy', 'SciPy', 'Pandas', 'Matplotlib', 'MLflow', 'Time-Series Forecasting'],
    ['ROS2', 'Nav2', 'MoveIt2', 'Gazebo', 'RViz2', 'Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Go', 'SQL', 'MATLAB'],
    ['AWS', 'Azure', 'Docker', 'Kubernetes', 'FastAPI', 'Spring Boot', 'Node.js', 'React', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Jenkins', 'Terraform']
  ],

  /* Skill universe: 4 groups x up to 6 skills. Each skill: [name, where you used it] */
  universe: [
    { h: 'Robotics & ROS2', k: [
      ['ROS2', 'Autonomous maze robot and voice-guided mobile manipulator.'],
      ['Nav2', 'Navigation for the TurtleBot4 mobile manipulator.'],
      ['MoveIt2', 'Motion planning in the ROS2 robotics toolkit.'],
      ['Gazebo', 'Digital twin for the maze robot before hardware tests.'],
      ['OpenCV', 'Ping pong ball detection and tracking in Automatic Goalie.'],
      ['State machines', 'Control logic for 4 x 4 maze traversal.']]},
    { h: 'AI & Machine Learning', k: [
      ['PyTorch', 'Deep learning models across machine learning projects.'],
      ['TensorFlow', 'Classification and prediction models at Codsoft.'],
      ['Scikit-learn', 'Classification and prediction models at Codsoft.'],
      ['Hugging Face', 'In my AI and machine learning toolkit.'],
      ['YOLO', 'Object detection in the voice-guided manipulator.'],
      ['Forecasting', 'ARIMA, SARIMA, LSTM and Transformer weather study.']]},
    { h: 'Cloud & Data', k: [
      ['AWS', 'IoT Core, S3 and CloudWatch in IntelliCart; EC2 and Lambda at AWS re/Start.'],
      ['Azure', 'Cloud exploration at EY; App Services and Storage at Microsoft.'],
      ['SQL', 'SQL data layers at EY, including MySQL.'],
      ['MongoDB', 'NoSQL data layer connected to backend APIs at EY.'],
      ['Docker', 'Containerized services in the vaccine supply chain platform.'],
      ['Jenkins', 'CI/CD automation for the vaccine supply chain platform.']]},
    { h: 'Engineering', k: [
      ['Python', 'Classification models at Codsoft and ML pipelines.'],
      ['C++', 'Programming language in my robotics and systems toolkit.'],
      ['React', 'Monitoring dashboard for IntelliCart.'],
      ['Node.js', 'Backend for the IntelliCart dashboard.'],
      ['REST APIs', 'RESTful APIs in the blockchain platform and ML pipeline.'],
      ['Git', 'Open-source work at XDA and Git-based development at Microsoft.']]}
  ],

  /* "Ask my portfolio": questions it can answer. k = keywords, a = answer, s = [label, link] sources.
     It only answers from this list, and says so when it doesn't know. */
  askSuggestions: ['Why hire Rushi?', 'Tell me about Automatic Goalie', 'What is the tech stack?', 'Where has Rushi worked?', 'How do I get in touch?'],
  ask: [
    { q: 'Why hire Rushi?', k: 'hire fit why role strong candidate summary about who strength value best rushi built build made projects',
      a: 'Rushi combines AI and machine learning with robotics and cloud engineering, and has built complete systems from perception to deployed apps. He holds an M.S. in Robotics and Autonomous Systems (Artificial Intelligence) from ASU with a 3.87 GPA.', s: [['About', '#about']] },
    { q: 'Tell me about Automatic Goalie', k: 'automatic goalie ping pong ball trajectory robotics trajectory prediction opencv lstm project flagship case study rushi',
      a: 'Automatic Goalie is a real-time pipeline that detects and tracks a ping pong ball with OpenCV, predicts its future path with an LSTM, and drives a robotic arm to respond.', s: [['Projects', '#projects']] },
    { q: 'What is the tech stack?', k: 'stack skills tech technologies tools python sql pytorch ros2 aws azure docker language framework rushi',
      a: 'Python, C++, ROS2, PyTorch, TensorFlow, OpenCV, AWS, Azure, Docker, Kubernetes, FastAPI, React and SQL.', s: [['Skills', '#skills']] },
    { q: 'Where has Rushi worked?', k: 'experience employer job jobs history company companies career previous worked internship intern',
      a: 'Rushi has interned at Integrated Travels, InternPro, EY Global Services, Magic Bus India Foundation, Codsoft and Microsoft, and worked as a freelance Android systems developer for XDA.', s: [['Experience', '#xp']] },
    { q: 'Education and certifications?', k: 'education degree masters university certification certificate course study gpa asu mumbai rushi',
      a: 'M.S. in Robotics and Autonomous Systems (Artificial Intelligence) from Arizona State University (GPA 3.87), B.S. in Computer Science from the University of Mumbai (GPA 3.67), and the AWS Certified Cloud Practitioner certification.', s: [['Credentials', '#certifications']] },
    { q: 'How do I get in touch?', k: 'contact reach email mail phone call talk interview resume cv linkedin message get touch',
      a: 'Use the contact form or email EMAIL.', s: [['Contact', '#contact']] },
    { q: '', k: 'visa sponsorship sponsor salary compensation pay rate expected expectation',
      a: "That isn't something this site covers, and I'd rather not guess. Please ask directly: EMAIL.", s: [['Contact', '#contact']] }
  ]
};
