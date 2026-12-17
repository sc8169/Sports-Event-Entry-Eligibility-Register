import React, { useState, useEffect, useRef } from "react";
import "./App.css";

// EMAIL VALIDATION
function isValidEmail(email) {
  return /^[A-Za-z0-9._%+-]{6,}@gmail\.com$/i.test(email.trim());
}

// MOBILE NUMBER VALIDATION
function isValidMobile(mobile) {
  return /^[6-9][0-9]{9}$/.test(mobile);
}

// MOBILE NUMBER INPUT CLEANING
function cleanMobile(value) {
  return value.replace(/\D/g, "").slice(0, 10);
}

// PASSWORD VALIDATION
function isStrongPassword(password) {
  return /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{8,}$/.test(password);
}

// LOGIN COMPONENT
const LoginForm = React.memo(function LoginForm({ onLogin, onCreateAccount }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submitLogin(e) {
    e.preventDefault();
    onLogin(e, email, password);
  }

  return (
    <div className="login-card">
      <h2 className="login-heading">Student Login</h2>
      <form onSubmit={submitLogin}>
        <div className="input-box">
          <span>📧</span>
          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </div>

        <div className="input-box">
          <span>🔒</span>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        <button type="submit" className="login-button">LOGIN</button>

        <div className="login-bottom">
          <button
            type="button"
            className="register-button"
            onClick={onCreateAccount}
          >
            Create New Account
          </button>
        </div>
      </form>
    </div>
  );
});

function App() {
  const [page, setPage] = useState("home");
  const [photoIndex, setPhotoIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [registrationDetails, setRegistrationDetails] = useState(null);
  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [adminRecords, setAdminRecords] = useState([]);

  // SPORTS COORDINATOR SEARCH AND FILTER
  const [adminSearch, setAdminSearch] = useState("");
  const [adminStatusFilter, setAdminStatusFilter] = useState("All");

  const [student, setStudent] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const [selectedCollege, setSelectedCollege] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [eventType, setEventType] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [agreed, setAgreed] = useState(false);

  const emptyParticipant = {
    name: "",
    dateOfBirth: "",
    age: "",
    gender: "",
    mobile: "",
    email: "",
    address: "",
    institutionId: "",
    schoolName: "",
    schoolClass: "",
    collegeName: "",
    course: "",
    semester: "",
    academicYear: "",
    sportsCategory: "",
    eventFormat: "",
    previousParticipation: "",
    idCard: null,
    permissionLetter: null,
    medicalCertificate: null
  };

  const [participant, setParticipant] = useState(emptyParticipant);

  // LIVE CAMERA
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const cameraStreamRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState("");

  // SPORTS PHOTOS
  const photos = [
    "/images/spart 2.jpeg",
    "/images/sparts 3.jpeg",
    "/images/sparts 4.jpeg"
  ];

  // COLLEGE DETAILS
  const colleges = [
    {
      name: "KLE Technological University",
      location: "Dr. M.S. Sheshagiri Campus, Belagavi",
      image: "/images/kle.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=KLE+Technological+University+Belagavi"
    },
    {
      name: "Gogte Institute of Technology",
      location: "GIT, Belagavi",
      image: "/images/git.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=Gogte+Institute+of+Technology+Belagavi"
    }
  ];

  // EVENT DATE SCHEDULE - JANUARY 2027
  const eventSchedule = {
    "KLE Technological University": {
      "2027-01-03": "college",
      "2027-01-06": "school"
    },
    "Gogte Institute of Technology": {
      "2027-01-05": "college",
      "2027-01-09": "school"
    }
  };

  // SCHOOL SPORTS EVENTS
  const schoolEvents = [
    {
      name: "Running Race",
      image: "/images/school-running.jpg",
      description: "A track event in which students run a fixed distance and try to reach the finish line first.",
      rules: [
        "Start only after the referee's signal.",
        "Stay in the assigned lane.",
        "Do not push or obstruct other runners.",
        "The first eligible runner to cross the finish line wins."
      ]
    },
    {
      name: "Relay Race",
      image: "/images/school-relay.jpg",
      description: "A team race in which each runner completes part of the distance and passes a baton.",
      rules: [
        "Each team must have the required number of runners.",
        "Pass the baton inside the exchange zone.",
        "Do not obstruct another team.",
        "The team completing the race first wins."
      ]
    },
    {
      name: "Long Jump",
      image: "/images/school-long-jump.jpg",
      description: "An athletics event in which a student jumps as far as possible into a sand pit.",
      rules: [
        "Take off before crossing the take-off line.",
        "Land inside the sand pit.",
        "A jump beyond the take-off line is a foul.",
        "The longest valid jump wins."
      ]
    },
    {
      name: "High Jump",
      image: "/images/school-high-jump.jpg",
      description: "An athletics event in which a student jumps over a horizontal bar.",
      rules: [
        "Jump over the bar.",
        "The bar must remain in position for a valid attempt.",
        "Follow the judge's instructions.",
        "The highest successful jump wins."
      ]
    },
    {
      name: "Kho-Kho",
      image: "/images/school-kho-kho.jpg",
      description: "A team game involving chasing, dodging, speed and teamwork.",
      rules: [
        "Follow the referee's instructions.",
        "Give kho according to the game rules.",
        "Avoid illegal physical contact.",
        "The team scoring more valid dismissals wins."
      ]
    },
    {
      name: "Kabaddi",
      image: "/images/school-kabaddi.jpg",
      description: "A team sport requiring strength, speed, breath control and teamwork.",
      rules: [
        "A raider must follow the raid rules.",
        "Remain within the playing area.",
        "Avoid dangerous or illegal holds.",
        "Points are awarded for valid touches and tackles."
      ]
    },
    {
      name: "Football",
      image: "/images/school-football.jpg",
      description: "A team game in which players try to score goals.",
      rules: [
        "Do not deliberately handle the ball.",
        "Follow the referee's decisions.",
        "Avoid dangerous tackles.",
        "The team scoring more goals wins."
      ]
    }
  ];

  // COLLEGE SPORTS EVENTS
  const collegeEvents = [
    {
      name: "Chess",
      image: "/images/college-chess.jpg",
      description: "An indoor board game that develops concentration and strategic thinking.",
      rules: [
        "Move pieces according to their legal moves.",
        "Do not move an opponent's pieces.",
        "Follow the time control announced by the organizer.",
        "Checkmate wins the game."
      ]
    },
    {
      name: "Carrom",
      image: "/images/college-carrom.jpg",
      description: "An indoor board game played by striking and pocketing carrom coins.",
      rules: [
        "Strike the coins according to the rules.",
        "Pocket coins into the board pockets.",
        "Follow the queen-cover rule.",
        "Fouls are handled according to organizer rules."
      ]
    },
    {
      name: "Table Tennis",
      image: "/images/college-table-tennis.jpg",
      description: "A racket sport played on a table divided by a net.",
      rules: [
        "Serve the ball correctly.",
        "The ball must bounce on the opponent's side.",
        "Follow the umpire's decisions.",
        "A standard game is usually played to 11 points."
      ]
    },
    {
      name: "Badminton",
      image: "/images/college-badminton.jpg",
      description: "A racket sport in which players hit a shuttlecock over a net.",
      rules: [
        "Serve diagonally into the correct service court.",
        "Do not touch the net during play.",
        "The shuttle must land inside the court boundaries.",
        "A standard game is usually played to 21 points."
      ]
    },
    {
      name: "Cricket",
      image: "/images/college-cricket.jpg",
      description: "A team sport played with a bat and ball.",
      rules: [
        "Teams must follow the announced number of overs.",
        "Bowlers must follow the permitted bowling rules.",
        "Follow the umpire's decisions.",
        "The team scoring more runs wins."
      ]
    },
    {
      name: "Football",
      image: "/images/college-football.jpg",
      description: "A team sport in which players work together to score goals.",
      rules: [
        "Do not deliberately handle the ball.",
        "Follow the referee's decisions.",
        "Avoid fouls and dangerous tackles.",
        "The team scoring more goals wins."
      ]
    },
    {
      name: "Volleyball",
      image: "/images/college-volleyball.jpg",
      description: "A team sport in which players send the ball over a net.",
      rules: [
        "A team may use up to three touches.",
        "Do not catch or hold the ball.",
        "Follow rotation and service rules.",
        "A standard set is usually played to 25 points."
      ]
    },
    {
      name: "Kabaddi",
      image: "/images/college-kabaddi.jpg",
      description: "A team sport combining raiding, defending and teamwork.",
      rules: [
        "A raider must follow the raid rules.",
        "Remain within the playing area.",
        "Avoid dangerous or illegal holds.",
        "Points are awarded for valid touches and tackles."
      ]
    },
    {
      name: "Basketball",
      image: "/images/college-basketball.jpg",
      description: "A team sport in which players score by shooting into the basket.",
      rules: [
        "Dribble while moving with the ball.",
        "Do not push or illegally contact opponents.",
        "Follow the referee's decisions.",
        "The team scoring more points wins."
      ]
    }
  ];

  const currentEvents = eventType === "school" ? schoolEvents : collegeEvents;
  const selectedEventDetails = currentEvents.find(
    event => event.name === selectedEvent
  );

  // SLIDESHOW
  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex(oldIndex => (oldIndex + 1) % photos.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  function goTo(pageName) {
    setMessage("");
    setPage(pageName);
  }

  // LOGIN
  function handleLogin(e, email, password) {
    e.preventDefault();

    // SPORTS COORDINATOR LOGIN
    if (
      email.trim().toLowerCase() === "sportscoordinator@gmail.com" &&
      password === "sports@123"
    ) {
      setLoggedInEmail("sportscoordinator@gmail.com");
      setAdminRecords(
        JSON.parse(localStorage.getItem("sportsRegistrations") || "[]")
      );
      setAdminSearch("");
      setAdminStatusFilter("All");
      setMessage("Sports Coordinator login successful!");
      setPage("admin");
      return;
    }

    const accounts = JSON.parse(
      localStorage.getItem("sportsAccounts") || "[]"
    );

    const user = accounts.find(account =>
      account.email.toLowerCase() === email.trim().toLowerCase() &&
      account.password === password
    );

    if (user) {
      setLoggedInEmail(user.email);

      const mine = JSON.parse(
        localStorage.getItem("sportsRegistrations") || "[]"
      ).filter(
        record =>
          (record.email || "").toLowerCase() === user.email.toLowerCase()
      );

      setMessage("Login successful!");
      setPage(mine.length ? "studentStatus" : "college");
    } else {
      setMessage("Invalid email or password. Please create an account first.");
    }
  }

  // CREATE ACCOUNT
  function handleCreateAccount(e) {
    e.preventDefault();

    const email = student.email.trim().toLowerCase();

    if (!isValidEmail(email)) {
      setMessage(
        "Invalid Email! Enter a Gmail address with at least 6 characters before @gmail.com."
      );
      return;
    }

    if (!isValidMobile(student.mobile)) {
      setMessage(
        "Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9."
      );
      return;
    }

    if (!isStrongPassword(student.password)) {
      setMessage(
        "Password must contain at least 8 characters, one capital letter, one small letter, one number and one special character."
      );
      return;
    }

    if (student.password !== student.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const accounts = JSON.parse(
      localStorage.getItem("sportsAccounts") || "[]"
    );

    const alreadyExists = accounts.some(
      account => account.email.toLowerCase() === email
    );

    if (alreadyExists) {
      setMessage("This email is already registered.");
      return;
    }

    accounts.push({
      name: student.name,
      email: email,
      mobile: student.mobile,
      password: student.password
    });

    localStorage.setItem("sportsAccounts", JSON.stringify(accounts));

    setStudent({
      name: "",
      email: "",
      mobile: "",
      password: "",
      confirmPassword: ""
    });

    setMessage("Account created successfully. Please login.");
    setPage("home");
  }

  // LIVE CAMERA
  async function openCamera() {
    try {
      setMessage("Opening camera...");

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setMessage(
          "Camera not supported. Please open website using localhost or HTTPS."
        );
        return;
      }

      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach(track => track.stop());
        cameraStreamRef.current = null;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 }
        },
        audio: false
      });

      cameraStreamRef.current = stream;
      setCameraActive(true);
      setMessage("Camera started successfully!");
    } catch (error) {
      console.error("Camera Error:", error);
      setCameraActive(false);

      if (error.name === "NotAllowedError") {
        setMessage(
          "Camera permission denied. Please allow camera access in Chrome and Windows settings."
        );
      } else if (error.name === "NotFoundError") {
        setMessage("No camera found on this device.");
      } else if (error.name === "NotReadableError") {
        setMessage(
          "Camera is already being used by another application. Close it and try again."
        );
      } else {
        setMessage("Camera Error: " + error.message);
      }
    }
  }

  // ATTACH CAMERA STREAM
  useEffect(() => {
    if (cameraActive && videoRef.current && cameraStreamRef.current) {
      const video = videoRef.current;
      video.srcObject = cameraStreamRef.current;

      video.play().catch(error => {
        console.error("Video play error:", error);
        setMessage("Unable to display camera. Please try again.");
      });
    }
  }, [cameraActive]);

  function stopCamera() {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach(track => track.stop());
      cameraStreamRef.current = null;
    }

    setCameraActive(false);
  }

  function capturePhoto() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.videoWidth === 0) {
      setMessage("Camera is not ready. Please wait until camera starts.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setMessage("Unable to capture photo.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const photo = canvas.toDataURL("image/jpeg", 0.85);

    setCapturedImage(photo);
    stopCamera();
    setMessage("Photo captured successfully!");
  }

  function retakePhoto() {
    setCapturedImage("");
    openCamera();
  }

  useEffect(() => {
    return () => {
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // CALCULATE AGE
  function calculateAge(dateOfBirth) {
    if (!dateOfBirth) return "";

    const today = new Date();
    const birth = new Date(dateOfBirth + "T00:00:00");

    let age = today.getFullYear() - birth.getFullYear();
    const monthDifference = today.getMonth() - birth.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return age;
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);

      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read " + file.name));

      reader.readAsDataURL(file);
    });
  }

  // STUDENT REGISTRATION
  async function handleParticipantRegistration(e) {
    e.preventDefault();

    if (!isValidEmail(participant.email)) {
      setMessage(
        "Invalid Email! Enter a Gmail address with at least 6 characters before @gmail.com."
      );
      return;
    }

    if (!isValidMobile(participant.mobile)) {
      setMessage(
        "Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9."
      );
      return;
    }

    const age = Number(participant.age);
    const calculatedAge = calculateAge(participant.dateOfBirth);

    if (!participant.dateOfBirth || calculatedAge === "") {
      setMessage("Please select your Date of Birth.");
      return;
    }

    if (calculatedAge < 0 || calculatedAge > 120) {
      setMessage("Please enter a valid Date of Birth.");
      return;
    }

    if (age !== calculatedAge) {
      setMessage(
        "Age does not match Date of Birth. Please check your details."
      );
      return;
    }

    if (eventType === "school" && age >= 18) {
      setMessage(
        "Not Eligible: School Games participants must be below 18 years."
      );
      return;
    }

    if (eventType === "college" && age < 18) {
      setMessage(
        "Not Eligible: College Games participants must be 18 years or above."
      );
      return;
    }

    if (!selectedEvent || !selectedDate || !selectedCollege) {
      setMessage("Please complete the event selection.");
      return;
    }

    if (!participant.permissionLetter) {
      setMessage("Please upload the School / College Permission Letter.");
      return;
    }

    if (!participant.medicalCertificate) {
      setMessage("Please upload your Medical Certificate.");
      return;
    }

    if (!capturedImage) {
      setMessage("Please capture your live photo before submitting.");
      return;
    }

    if (!participant.idCard) {
      setMessage("Please upload your School / College ID Card.");
      return;
    }

    const registrations = JSON.parse(
      localStorage.getItem("sportsRegistrations") || "[]"
    );

    const eligibilityStatus =
      ((eventType === "school" && age < 18) ||
        (eventType === "college" && age >= 18))
        ? "Eligible"
        : "Not Eligible";

    try {
      const [
        idCardData,
        permissionLetterData,
        medicalCertificateData
      ] = await Promise.all([
        readFileAsDataURL(participant.idCard),
        readFileAsDataURL(participant.permissionLetter),
        readFileAsDataURL(participant.medicalCertificate)
      ]);

      const registration = {
        registrationId: "SER" + Date.now(),
        name: participant.name,
        dateOfBirth: participant.dateOfBirth,
        age,
        gender: participant.gender,
        mobile: participant.mobile,
        email: participant.email.trim().toLowerCase(),
        address: participant.address,
        institutionId: participant.institutionId,
        college: selectedCollege,
        eventDate: selectedDate,
        eventType,
        event: selectedEvent,
        schoolName: eventType === "school" ? participant.schoolName : "",
        schoolClass: eventType === "school" ? participant.schoolClass : "",
        collegeName: eventType === "college" ? selectedCollege : "",
        course: eventType === "college" ? participant.course : "",
        semester: eventType === "college" ? participant.semester : "",
        academicYear: participant.academicYear,
        sportsCategory: participant.sportsCategory,
        eventFormat: participant.eventFormat,
        previousParticipation: participant.previousParticipation,
        idCard: idCardData,
        idCardName: participant.idCard.name,
        permissionLetter: permissionLetterData,
        permissionLetterName: participant.permissionLetter.name,
        medicalCertificate: medicalCertificateData,
        medicalCertificateName: participant.medicalCertificate.name,
        studentMessage:
          "Your registration is submitted. Approval is pending until the event organizer verifies your documents and live photo.",
        documentVerification: "Pending",
        photoVerification: "Pending",
        eligibilityStatus,
        rejectionReason:
          eligibilityStatus === "Not Eligible"
            ? "Age does not satisfy the selected category."
            : "No age-related rejection.",
        finalApprovalStatus: "Pending",
        capturedImage,
        registrationDate: new Date().toLocaleDateString("en-GB")
      };

      registrations.push(registration);

      localStorage.setItem(
        "sportsRegistrations",
        JSON.stringify(registrations)
      );

      setRegistrationDetails(registration);
      setMessage("Sports Eligibility Register submitted successfully!");

      stopCamera();
      setCapturedImage("");
      setSelectedEvent("");
      setAgreed(false);
      setParticipant({
        ...emptyParticipant,
        collegeName: selectedCollege
      });

      setPage("success");
    } catch (error) {
      console.error(error);
      setMessage("Unable to save documents. Try smaller files or images.");
    }
  }

  // BACK BUTTON
  function BackButton({ target, text }) {
    return (
      <button
        type="button"
        className="register-button"
        onClick={() => goTo(target)}
      >
        {text}
      </button>
    );
  }

  // HOME PAGE
  function HomePage() {
    return (
      <div className="main-layout">
        <div className="left-menu">
          <h1 className="menu-title">SPORTS MENU</h1>

          <div className="menu-link active" onClick={() => goTo("home")}>
            🏠 Home
          </div>

          <div className="menu-link" onClick={() => goTo("photos")}>
            🏫 Sport Photo
          </div>

          <div className="menu-link" onClick={() => goTo("allSports")}>
            🏆 Sports Events List
          </div>

          <div className="sports-logo">
            <h2>🏆 SPORTS</h2>
            <h3>PLAY WITH PASSION</h3>
          </div>
        </div>

        <div className="center-area">
          <div className="photo-card">
            <h2 className="card-heading">Sports Activities</h2>

            <div className="slider">
              <img
                src={photos[photoIndex]}
                alt="Sports activity"
                className="sports-photo"
              />
            </div>

            <div className="slider-dots">
              {photos.map((photo, index) => (
                <span
                  key={photo}
                  className={
                    photoIndex === index ? "dot active-dot" : "dot"
                  }
                  onClick={() => setPhotoIndex(index)}
                />
              ))}
            </div>
          </div>

          <LoginForm
            onLogin={handleLogin}
            onCreateAccount={() => goTo("account")}
          />
        </div>

        <div className="right-area">
          <div className="video-card">
            <h2>Sports Video</h2>

            <video className="sports-video" controls autoPlay muted loop>
              <source src="/videos/sports.mp4" type="video/mp4" />
              Your browser does not support video.
            </video>

            <div className="sports-activities">
              <h2>PLAY • LEARN • WIN</h2>
              <p>Sports build strength and teamwork.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SPORT PHOTO PAGE
  function SportPhotoPage() {
    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>Sports Photo Gallery</h1>
          <p className="photo-gallery-intro">
            View the sports activities and photographs.
          </p>

          <div className="sports-photo-gallery">
            {photos.map((photo, index) => (
              <div className="sports-photo-item" key={photo}>
                <img src={photo} alt={`Sports activity ${index + 1}`} />
                <h2>Sports Photo {index + 1}</h2>
              </div>
            ))}
          </div>

          <BackButton target="home" text="Back to Home" />
        </div>
      </div>
    );
  }

  // CREATE ACCOUNT PAGE
  function AccountPage() {
    return (
      <div className="new-page">
        <div className="page-card">
          <h1>Create New Account</h1>

          <form onSubmit={handleCreateAccount}>
            <input
              type="text"
              placeholder="Student Name"
              value={student.name}
              onChange={e =>
                setStudent(old => ({ ...old, name: e.target.value }))
              }
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={student.email}
              onChange={e =>
                setStudent(old => ({ ...old, email: e.target.value }))
              }
              pattern="[A-Za-z0-9._%+-]{6,}@gmail\.com"
              title="Enter a Gmail address with at least 6 characters before @gmail.com"
              required
            />

            {/* MOBILE NUMBER - FIXED */}
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              name="mobile"
              placeholder="Enter 10 Digit Mobile Number"
              value={student.mobile}
              maxLength={10}
              onChange={e => {
                const mobile = cleanMobile(e.target.value);
                setStudent(old => ({ ...old, mobile }));
              }}
              required
            />

            <input
              type="password"
              placeholder="Password"
              minLength="8"
              value={student.password}
              onChange={e =>
                setStudent(old => ({ ...old, password: e.target.value }))
              }
              title="Minimum 8 characters with uppercase, lowercase, number and special character"
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
              minLength="8"
              value={student.confirmPassword}
              onChange={e =>
                setStudent(old => ({ ...old, confirmPassword: e.target.value }))
              }
              required
            />

            <button className="login-button" type="submit">
              CREATE ACCOUNT
            </button>
          </form>

          <BackButton target="home" text="Back to Login" />
        </div>
      </div>
    );
  }

  // ALL SPORTS EVENTS LIST
  function AllSportsPage() {
    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>All Sports Events List</h1>

          <h2>🏫 School Sports Games</h2>

          <div className="event-info-grid">
            {schoolEvents.map(event => (
              <div className="event-info-card" key={event.name}>
                <img
                  src={event.image}
                  alt={event.name}
                  style={{
                    width: "100%",
                    height: 180,
                    objectFit: "cover",
                    borderRadius: 10,
                    marginBottom: 12
                  }}
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <h3>🏅 {event.name}</h3>
                <p>{event.description}</p>
              </div>
            ))}
          </div>

          <h2>🎓 College Sports Games</h2>

          <div className="event-info-grid">
            {collegeEvents.map(event => (
              <div className="event-info-card" key={event.name}>
                <img
                  src={event.image}
                  alt={event.name}
                  style={{
                    width: "100%",
                    height: 180,
                    objectFit: "cover",
                    borderRadius: 10,
                    marginBottom: 12
                  }}
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <h3>🏅 {event.name}</h3>
                <p>{event.description}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="login-button"
            onClick={() => goTo("home")}
          >
            GO TO HOME
          </button>
        </div>
      </div>
    );
  }

  // COLLEGE PAGE
  function CollegePage() {
    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>Select Your College</h1>

          <div className="college-container">
            {colleges.map(college => (
              <div className="college-card" key={college.name}>
                <img src={college.image} alt={college.name} />

                <h2>{college.name}</h2>
                <p>{college.location}</p>

                <a href={college.map} target="_blank" rel="noreferrer">
                  View Google Map
                </a>

                <button
                  type="button"
                  className="login-button"
                  onClick={() => {
                    setSelectedCollege(college.name);
                    setSelectedDate("");
                    setEventType("");
                    setSelectedEvent("");
                    setAgreed(false);
                    setParticipant({
                      ...emptyParticipant,
                      collegeName: college.name
                    });
                    goTo("eventDate");
                  }}
                >
                  SELECT COLLEGE
                </button>
              </div>
            ))}
          </div>

          <BackButton target="home" text="Back to Home" />
        </div>
      </div>
    );
  }

  // EVENT DATE PAGE
  function EventDatePage() {
    const dates = Object.keys(eventSchedule[selectedCollege] || {});

    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>Select Sports Event Date</h1>
          <h3>Selected College: {selectedCollege}</h3>
          <p>Click one date to open the Rules Page.</p>

          <div className="event-info-grid">
            {dates.map(date => {
              const gameType = eventSchedule[selectedCollege][date];

              return (
                <div className="event-info-card" key={date}>
                  <h2>
                    {new Date(date + "T00:00:00").toLocaleDateString("en-GB")}
                  </h2>

                  <h3>
                    {gameType === "school"
                      ? "🏫 School Games Available"
                      : "🎓 College Games Available"}
                  </h3>

                  <button
                    type="button"
                    className="login-button"
                    onClick={() => {
                      setSelectedDate(date);
                      setEventType(gameType);
                      setSelectedEvent("");
                      setAgreed(false);
                      setMessage("");
                      goTo("rules");
                    }}
                  >
                    SELECT DATE - NEXT
                  </button>
                </div>
              );
            })}
          </div>

          <BackButton target="college" text="Back to Colleges" />
        </div>
      </div>
    );
  }

  // RULES PAGE
  function RulesPage() {
    const isSchool = eventType === "school";

    const rules = isSchool
      ? [
          "School ID card is compulsory.",
          "School Permission Letter is compulsory.",
          "Medical Certificate is compulsory.",
          "Participants must be below 18 years of age (0–17).",
          "Students must report 30 minutes before the event.",
          "Follow the instructions given by the event organizers.",
          "Bring the required sports equipment.",
          "Maintain discipline throughout the competition.",
          "Late arrival may not be allowed.",
          "Duplicate registration is not allowed.",
          "Enter correct personal and school details.",
          "Year-back students are not eligible to participate in selection trials."
        ]
      : [
          "College ID card is compulsory.",
          "College Permission Letter is compulsory.",
          "Medical Certificate is compulsory.",
          "Participants must be between 18 to 22 years of age.",
          "Students must report 30 minutes before the event.",
          "Follow the instructions given by the event organizers.",
          "Bring the required sports equipment.",
          "Maintain discipline throughout the competition.",
          "Late arrival may not be allowed.",
          "Duplicate registration is not allowed.",
          "Enter correct personal and college details.",
          "Year-back students are not eligible to participate in selection trials."
        ];

    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>Sports Event Rules and Regulations</h1>
          <h2>{isSchool ? "School Games Rules" : "College Games Rules"}</h2>
          <h3>College: {selectedCollege}</h3>

          <h3>
            Event Date:{" "}
            {selectedDate
              ? new Date(selectedDate + "T00:00:00").toLocaleDateString("en-GB")
              : ""}
          </h3>

          <h3>Category: {isSchool ? "School Games" : "College Games"}</h3>

          <div className="event-info-card" style={{ textAlign: "left" }}>
            <h2>Important Rules</h2>

            <ol>
              {rules.map((rule, index) => (
                <li key={index} style={{ marginBottom: 10 }}>
                  {rule}
                </li>
              ))}
            </ol>
          </div>

          <label
            style={{
              display: "block",
              margin: "20px 0",
              fontWeight: "bold"
            }}
          >
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              style={{ width: "auto", marginRight: 10 }}
            />
            I have read and agree to all the rules and regulations.
          </label>

          <button
            type="button"
            className="login-button"
            disabled={!agreed}
            onClick={() => {
              if (agreed) goTo("events");
            }}
          >
            I AGREE - NEXT
          </button>

          <BackButton target="eventDate" text="Back to Event Date" />
        </div>
      </div>
    );
  }

  // SPORTS EVENTS PAGE
  function EventsPage() {
    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>
            {eventType === "school"
              ? "School Sports Events"
              : "College Sports Events"}
          </h1>

          <h3>Selected College: {selectedCollege}</h3>

          <h3>
            Event Date:{" "}
            {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-GB")}
          </h3>

          <p>Select one sports game to continue.</p>

          <div className="event-info-grid">
            {currentEvents.map(event => (
              <div className="event-info-card" key={event.name}>
                <img
                  src={event.image}
                  alt={event.name}
                  style={{
                    width: "100%",
                    height: 180,
                    objectFit: "cover",
                    borderRadius: 10,
                    marginBottom: 12
                  }}
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <h3>🏅 {event.name}</h3>
                <p>{event.description}</p>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedEvent(event.name);
                    goTo("gameDetails");
                  }}
                >
                  SELECT GAME
                </button>
              </div>
            ))}
          </div>

          <BackButton target="rules" text="Back to Rules" />
        </div>
      </div>
    );
  }

  // SELECTED GAME DETAILS PAGE
  function GameDetailsPage() {
    if (!selectedEventDetails) {
      return (
        <div className="new-page">
          <div className="page-card">
            <h2>Please select a game first.</h2>
            <BackButton target="events" text="Back to Games" />
          </div>
        </div>
      );
    }

    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>Selected Game Details</h1>
          <h2>{selectedEventDetails.name}</h2>

          <img
            src={selectedEventDetails.image}
            alt={selectedEventDetails.name}
            style={{
              width: "min(100%, 400px)",
              height: 230,
              objectFit: "cover",
              borderRadius: 10
            }}
            onError={e => {
              e.currentTarget.style.display = "none";
            }}
          />

          <p>{selectedEventDetails.description}</p>
          <h3>Game Rules</h3>

          <ol style={{ textAlign: "left" }}>
            {selectedEventDetails.rules.map((rule, index) => (
              <li key={index} style={{ marginBottom: 8 }}>
                {rule}
              </li>
            ))}
          </ol>

          <button
            type="button"
            className="login-button"
            onClick={() => {
              setParticipant({
                ...emptyParticipant,
                collegeName: selectedCollege
              });
              goTo("register");
            }}
          >
            NEXT - ELIGIBILITY REGISTER
          </button>

          <BackButton target="events" text="Back to Games" />
        </div>
      </div>
    );
  }

  // REGISTRATION PAGE
  function RegistrationPage() {
    const isSchool = eventType === "school";

    function updateParticipant(field, value) {
      setParticipant(old => ({ ...old, [field]: value }));
    }

    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>Sports Event Eligibility Register</h1>
          <h3>Selected College: {selectedCollege}</h3>

          <h3>
            Event Date:{" "}
            {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-GB")}
          </h3>

          <h3>Selected Game: {selectedEvent}</h3>

          <form onSubmit={handleParticipantRegistration}>
            <h2>1. Student Personal Details</h2>

            <input
              type="text"
              placeholder="Student Full Name"
              value={participant.name}
              onChange={e => updateParticipant("name", e.target.value)}
              required
            />

            <label>Date of Birth</label>

            <input
              type="date"
              max={new Date().toISOString().split("T")[0]}
              value={participant.dateOfBirth}
              onChange={e => {
                const dob = e.target.value;
                const calculated = calculateAge(dob);

                setParticipant(old => ({
                  ...old,
                  dateOfBirth: dob,
                  age: calculated === "" ? "" : String(calculated)
                }));
              }}
              required
            />

            <input
              type="number"
              placeholder="Age (calculated from Date of Birth)"
              min="0"
              max="120"
              value={participant.age}
              readOnly
              required
            />

            <p>
              {isSchool
                ? "School eligibility: Age 0–17 years."
                : "College eligibility: Age 19–22 years."}
            </p>

            <select
              value={participant.gender}
              onChange={e => updateParticipant("gender", e.target.value)}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            {/* MOBILE NUMBER - FIXED */}
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              name="mobile"
              placeholder="Enter 10 Digit Mobile Number"
              value={participant.mobile}
              maxLength={10}
              onChange={e => {
                const mobile = cleanMobile(e.target.value);
                updateParticipant("mobile", mobile);
              }}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={participant.email}
              onChange={e => updateParticipant("email", e.target.value)}
              pattern="[A-Za-z0-9._%+-]{6,}@gmail\.com"
              title="Enter a Gmail address with at least 6 characters before @gmail.com"
              required
            />

            <textarea
              placeholder="Full Residential Address"
              rows="3"
              value={participant.address}
              onChange={e => updateParticipant("address", e.target.value)}
              required
            />

            <hr />
            <h2>2. School / College Details</h2>

            {isSchool ? (
              <>
                <input
                  type="text"
                  placeholder="School Name"
                  value={participant.schoolName}
                  onChange={e =>
                    updateParticipant("schoolName", e.target.value)
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Class / Standard"
                  value={participant.schoolClass}
                  onChange={e =>
                    updateParticipant("schoolClass", e.target.value)
                  }
                  required
                />
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="College Name"
                  value={selectedCollege}
                  readOnly
                  required
                />

                <input
                  type="text"
                  placeholder="Course (e.g. BCA)"
                  value={participant.course}
                  onChange={e =>
                    updateParticipant("course", e.target.value)
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Semester"
                  value={participant.semester}
                  onChange={e =>
                    updateParticipant("semester", e.target.value)
                  }
                  required
                />
              </>
            )}

            <input
              type="text"
              placeholder="Student ID / Register Number"
              value={participant.institutionId}
              onChange={e =>
                updateParticipant("institutionId", e.target.value)
              }
              required
            />

            <input
              type="text"
              placeholder="Academic Year (e.g. 2026-2027)"
              value={participant.academicYear}
              onChange={e =>
                updateParticipant("academicYear", e.target.value)
              }
              required
            />

            <hr />
            <h2>3. Sports Event Details</h2>

            <input
              type="text"
              value={selectedEvent}
              readOnly
              placeholder="Selected Sports Event"
            />

            <select
              value={participant.sportsCategory}
              onChange={e =>
                updateParticipant("sportsCategory", e.target.value)
              }
              required
            >
              <option value="">Select Sports Category</option>
              <option value="Indoor">Indoor</option>
              <option value="Outdoor">Outdoor</option>
            </select>

            <select
              value={participant.eventFormat}
              onChange={e =>
                updateParticipant("eventFormat", e.target.value)
              }
              required
            >
              <option value="">Select Event Type</option>
              <option value="Individual">Individual Event</option>
              <option value="Team">Team Event</option>
            </select>

            <textarea
              placeholder="Previous Sports Participation Details (if any)"
              rows="3"
              value={participant.previousParticipation}
              onChange={e =>
                updateParticipant("previousParticipation", e.target.value)
              }
            />

            <hr />
            <h2>4. Eligibility Verification</h2>

            <p>
              <b>Age Eligibility:</b>{" "}
              {participant.age !== ""
                ? isSchool
                  ? Number(participant.age) < 18
                    ? "Eligible by age"
                    : "Not Eligible by age"
                  : Number(participant.age) >= 18
                    ? "Eligible by age"
                    : "Not Eligible by age"
                : "Enter Date of Birth"}
            </p>

            <p>
              <b>Date of Birth Verification:</b> Date of Birth and age are
              checked automatically.
            </p>

            <p>
              <b>Student Identity Verification:</b> Student ID / Register
              Number is required.
            </p>

            <label style={{ display: "block", marginTop: 12, fontWeight: "bold" }}>
              Upload {isSchool ? "School" : "College"} ID Card (Required)
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={e =>
                updateParticipant("idCard", e.target.files[0] || null)
              }
              required
            />

            <label style={{ display: "block", marginTop: 12, fontWeight: "bold" }}>
              Upload {isSchool ? "School" : "College"} Permission Letter (Required)
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={e =>
                updateParticipant(
                  "permissionLetter",
                  e.target.files[0] || null
                )
              }
              required
            />

            <label style={{ display: "block", marginTop: 12, fontWeight: "bold" }}>
              Upload Medical Certificate (Required)
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={e =>
                updateParticipant(
                  "medicalCertificate",
                  e.target.files[0] || null
                )
              }
              required
            />

            <p><b>Document Verification:</b> Pending organizer verification.</p>
            <p><b>Photo Verification:</b> Pending organizer verification.</p>

            <hr />
            <h2>5. Live Photo Verification</h2>

            <div
              className="camera-section"
              style={{
                marginTop: 20,
                padding: 15,
                border: "1px solid #ccc",
                borderRadius: 10,
                textAlign: "center"
              }}
            >
              <h2>Live Student Photo</h2>

              {!capturedImage && (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{
                      width: "min(100%, 320px)",
                      height: 220,
                      objectFit: "cover",
                      borderRadius: 10,
                      background: "#222",
                      display: cameraActive ? "block" : "none",
                      margin: "10px auto"
                    }}
                  />

                  <button
                    type="button"
                    className="login-button"
                    onClick={openCamera}
                  >
                    OPEN CAMERA
                  </button>

                  <button
                    type="button"
                    className="login-button"
                    onClick={capturePhoto}
                    disabled={!cameraActive}
                  >
                    CAPTURE PHOTO
                  </button>
                </>
              )}

              {capturedImage && (
                <>
                  <h3>Captured Student Photo</h3>

                  <img
                    src={capturedImage}
                    alt="Captured student"
                    style={{
                      width: "min(100%, 320px)",
                      height: 220,
                      objectFit: "cover",
                      borderRadius: 10,
                      display: "block",
                      margin: "10px auto"
                    }}
                  />

                  <button
                    type="button"
                    className="register-button"
                    onClick={retakePhoto}
                  >
                    RETAKE PHOTO
                  </button>
                </>
              )}

              <canvas ref={canvasRef} style={{ display: "none" }} />

              <p>Please capture your photo using the device camera.</p>
            </div>

            <hr />
            <h2>6. Eligibility Declaration</h2>

            <p>
              I confirm that the information and documents submitted by me
              are correct. I understand that the organizer will verify my
              eligibility and documents before final approval.
            </p>

            <label
              style={{
                display: "block",
                margin: "15px 0",
                fontWeight: "bold"
              }}
            >
              <input
                type="checkbox"
                required
                style={{ width: "auto", marginRight: 10 }}
              />
              I confirm that all details and uploaded documents are correct.
            </label>

            <button className="login-button" type="submit">
              SUBMIT ELIGIBILITY REGISTER
            </button>
          </form>

          <BackButton target="gameDetails" text="Back to Game Details" />
        </div>
      </div>
    );
  }

  // SUCCESS PAGE
  function RegistrationSuccessPage() {
    if (!registrationDetails) {
      return (
        <div className="new-page">
          <div className="page-card">
            <h2>No eligibility details found.</h2>
            <BackButton target="college" text="Back to Colleges" />
          </div>
        </div>
      );
    }

    const data = registrationDetails;

    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <div style={{ textAlign: "center", color: "green" }}>
            <h1>✅ Eligibility Register Submitted!</h1>
            <h3>Your details have been saved for verification.</h3>
          </div>

          <hr />
          <h2>1. Student Personal Details</h2>
          <p><b>Register ID:</b> {data.registrationId}</p>
          <p><b>Student Name:</b> {data.name}</p>
          <p><b>Date of Birth:</b> {data.dateOfBirth}</p>
          <p><b>Age:</b> {data.age}</p>
          <p><b>Gender:</b> {data.gender}</p>
          <p><b>Mobile Number:</b> {data.mobile}</p>
          <p><b>Email:</b> {data.email}</p>
          <p><b>Address:</b> {data.address}</p>

          <hr />
          <h2>2. School / College Details</h2>
          <p><b>Student ID / Register Number:</b> {data.institutionId}</p>

          {data.eventType === "school" && (
            <>
              <p><b>School Name:</b> {data.schoolName}</p>
              <p><b>Class / Standard:</b> {data.schoolClass}</p>
            </>
          )}

          {data.eventType === "college" && (
            <>
              <p><b>College Name:</b> {data.collegeName}</p>
              <p><b>Course:</b> {data.course}</p>
              <p><b>Semester:</b> {data.semester}</p>
            </>
          )}

          <p><b>Academic Year:</b> {data.academicYear}</p>

          <hr />
          <h2>3. Sports Event Details</h2>
          <p><b>Institution:</b> {data.college}</p>
          <p><b>Category:</b> {data.eventType === "school" ? "School Games" : "College Games"}</p>
          <p><b>Selected Sports Event:</b> {data.event}</p>
          <p>
            <b>Event Date:</b>{" "}
            {new Date(data.eventDate + "T00:00:00").toLocaleDateString("en-GB")}
          </p>
          <p><b>Sports Category:</b> {data.sportsCategory}</p>
          <p><b>Event Format:</b> {data.eventFormat}</p>
          <p><b>Previous Participation:</b> {data.previousParticipation || "Not provided"}</p>

          <hr />
          <h2>4. Eligibility Verification</h2>
          <p><b>Age Eligibility:</b> {data.eligibilityStatus}</p>
          <p><b>Reason:</b> {data.rejectionReason}</p>
          <p><b>ID Card:</b> {data.idCardName || "Uploaded"}</p>
          <p><b>Permission Letter:</b> {data.permissionLetterName || data.permissionLetter}</p>
          <p><b>Medical Certificate:</b> {data.medicalCertificateName || data.medicalCertificate}</p>
          <p><b>Document Verification:</b> {data.documentVerification}</p>
          <p><b>Photo Verification:</b> {data.photoVerification}</p>

          <h3>
            Eligibility Status:{" "}
            <span style={{
              color: data.eligibilityStatus === "Eligible" ? "green" : "red"
            }}>
              {data.eligibilityStatus}
            </span>
          </h3>

          <h3>Final Approval Status: {data.finalApprovalStatus}</h3>

          <p>
            <b>Note:</b> Final approval is pending until the event organizer
            checks the uploaded documents and live photo.
          </p>

          <hr />
          <h2>5. Student Live Photo</h2>

          {data.capturedImage && (
            <img
              src={data.capturedImage}
              alt="Registered Student"
              style={{
                width: 220,
                height: 220,
                objectFit: "cover",
                borderRadius: 10,
                display: "block",
                margin: "15px auto"
              }}
            />
          )}

          <p><b>Submission Date:</b> {data.registrationDate}</p>

          <div style={{ textAlign: "center", marginTop: 25 }}>
            <h3 style={{ color: "green" }}>Thank You!</h3>

            <button
              type="button"
              className="login-button"
              onClick={() => window.print()}
            >
              PRINT ELIGIBILITY DETAILS
            </button>

            <button
              type="button"
              className="register-button"
              onClick={() => goTo("home")}
            >
              BACK TO HOME
            </button>
          </div>
        </div>
      </div>
    );
  }

  // SPORTS COORDINATOR APPROVAL ACTION
  function updateApproval(registrationId, decision) {
    const records = JSON.parse(
      localStorage.getItem("sportsRegistrations") || "[]"
    );

    const updated = records.map(record =>
      record.registrationId === registrationId
        ? {
            ...record,
            documentVerification:
              decision === "Approved" ? "Verified" : "Rejected",
            photoVerification:
              decision === "Approved" ? "Verified" : "Rejected",
            finalApprovalStatus: decision,
            studentMessage:
              decision === "Approved"
                ? "Your documents and live photo have been verified. Your registration is APPROVED."
                : "Your registration has been REJECTED by the event organizer. Please contact the organizer for details.",
            reviewedAt: new Date().toLocaleString()
          }
        : record
    );

    localStorage.setItem("sportsRegistrations", JSON.stringify(updated));
    setAdminRecords(updated);
    setMessage("Student record updated: " + decision);
  }

  // DELETE STUDENT
  function deleteRegistration(registrationId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student registration? This action cannot be undone."
    );

    if (!confirmed) return;

    const records = JSON.parse(
      localStorage.getItem("sportsRegistrations") || "[]"
    );

    const updated = records.filter(
      record => record.registrationId !== registrationId
    );

    localStorage.setItem("sportsRegistrations", JSON.stringify(updated));
    setAdminRecords(updated);
    setMessage("Student registration deleted successfully.");
  }

  // SPORTS COORDINATOR DASHBOARD
  function AdminDashboardPage() {
    const records = adminRecords;

    const pending = records.filter(
      r => (r.finalApprovalStatus || "Pending") === "Pending"
    ).length;

    const approved = records.filter(
      r => r.finalApprovalStatus === "Approved"
    ).length;

    const rejected = records.filter(
      r => r.finalApprovalStatus === "Rejected"
    ).length;

    const filteredRecords = records.filter(r => {
      const search = adminSearch.toLowerCase().trim();

      const matchesSearch =
        !search ||
        (r.name || "").toLowerCase().includes(search) ||
        (r.email || "").toLowerCase().includes(search) ||
        (r.registrationId || "").toLowerCase().includes(search) ||
        (r.mobile || "").includes(search);

      const status = r.finalApprovalStatus || "Pending";

      const matchesStatus =
        adminStatusFilter === "All" || status === adminStatusFilter;

      return matchesSearch && matchesStatus;
    });

    const card = {
      background: "#ffffff",
      borderRadius: 18,
      padding: 22,
      marginBottom: 20,
      border: "1px solid #e2e8f0",
      boxShadow: "0 5px 20px rgba(15, 45, 75, 0.07)"
    };

    const buttonStyle = {
      width: "100%",
      padding: "12px 16px",
      border: "none",
      borderRadius: 9,
      color: "#fff",
      fontWeight: 700,
      fontSize: 14,
      cursor: "pointer",
      marginTop: 9
    };

    const statusColor = status => {
      if (status === "Approved") {
        return { background: "#dcfce7", color: "#166534" };
      }

      if (status === "Rejected") {
        return { background: "#fee2e2", color: "#991b1b" };
      }

      return { background: "#fef3c7", color: "#92400e" };
    };

    return (
      <div
        className="new-page"
        style={{
          background: "#eef4fa",
          minHeight: "100vh",
          padding: "25px 12px"
        }}
      >
        <div style={{ maxWidth: 1250, width: "100%", margin: "auto" }}>

          <div
            style={{
              background: "linear-gradient(120deg, #123c69, #0875c9)",
              borderRadius: 20,
              padding: "28px 25px",
              color: "#fff",
              boxShadow: "0 8px 25px rgba(18,60,105,0.2)"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 15
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 13,
                    letterSpacing: 2,
                    opacity: 0.85,
                    margin: "0 0 8px"
                  }}
                >
                  SPORTS EVENT MANAGEMENT
                </p>

                <h1 style={{ margin: 0, fontSize: 27 }}>
                  Student Records Dashboard
                </h1>

                <p style={{ margin: "9px 0 0", opacity: 0.9 }}>
                  Manage student registrations and verify documents
                </p>
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.15)",
                  padding: "12px 18px",
                  borderRadius: 12
                }}
              >
                <div style={{ fontSize: 12, opacity: 0.85 }}>
                  SPORTS COORDINATOR ACCOUNT
                </div>
                <b>sportscoordinator@gmail.com</b>
              </div>
            </div>
          </div>

          {/* SUMMARY CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 15,
              margin: "22px 0"
            }}
          >
            {[
              {
                title: "Total Students",
                value: records.length,
                icon: "👥",
                color: "#2563eb"
              },
              {
                title: "Pending Review",
                value: pending,
                icon: "⏳",
                color: "#d97706"
              },
              {
                title: "Approved",
                value: approved,
                icon: "✅",
                color: "#16a34a"
              },
              {
                title: "Rejected",
                value: rejected,
                icon: "❌",
                color: "#dc2626"
              }
            ].map(item => (
              <div
                key={item.title}
                style={{
                  background: "#fff",
                  padding: 20,
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 15px rgba(15,45,75,0.05)",
                  borderLeft: `5px solid ${item.color}`
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <span
                    style={{
                      color: "#64748b",
                      fontSize: 13,
                      fontWeight: 600
                    }}
                  >
                    {item.title}
                  </span>

                  <span style={{ fontSize: 24 }}>{item.icon}</span>
                </div>

                <h2
                  style={{
                    color: item.color,
                    fontSize: 30,
                    margin: "10px 0 0"
                  }}
                >
                  {item.value}
                </h2>
              </div>
            ))}
          </div>

          {/* SEARCH AND FILTER */}
          <div style={card}>
            <h2 style={{ color: "#173b5e", marginTop: 0 }}>
              🔎 Find Student Records
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 12
              }}
            >
              <input
                type="text"
                placeholder="Search name, email, mobile or Register ID..."
                value={adminSearch}
                onChange={e => setAdminSearch(e.target.value)}
                style={{
                  width: "100%",
                  padding: 14,
                  border: "1px solid #cbd5e1",
                  borderRadius: 10,
                  fontSize: 14,
                  boxSizing: "border-box"
                }}
              />

              <select
                value={adminStatusFilter}
                onChange={e => setAdminStatusFilter(e.target.value)}
                style={{
                  width: "100%",
                  padding: 14,
                  border: "1px solid #cbd5e1",
                  borderRadius: 10,
                  fontSize: 14,
                  background: "#fff"
                }}
              >
                <option value="All">All Student Records</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setAdminRecords(
                    JSON.parse(
                      localStorage.getItem("sportsRegistrations") || "[]"
                    )
                  );

                  setAdminSearch("");
                  setAdminStatusFilter("All");
                  setMessage("Student records refreshed.");
                }}
                style={{
                  background: "#123c69",
                  color: "#fff",
                  border: 0,
                  borderRadius: 10,
                  padding: 13,
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                🔄 REFRESH RECORDS
              </button>
            </div>

            <p
              style={{
                color: "#64748b",
                marginBottom: 0,
                fontSize: 13
              }}
            >
              Showing {filteredRecords.length} of {records.length} student records
            </p>
          </div>

          {/* STUDENT RECORDS */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10
            }}
          >
            <h2 style={{ color: "#173b5e" }}>
              📋 Registered Students
            </h2>

            <span style={{ color: "#64748b", fontSize: 13 }}>
              Review each student's details and uploaded documents
            </span>
          </div>

          {records.length === 0 ? (
            <div style={{ ...card, textAlign: "center", padding: 45 }}>
              <div style={{ fontSize: 45 }}>📭</div>
              <h2 style={{ color: "#334155" }}>No Student Records Found</h2>
              <p style={{ color: "#64748b" }}>
                Student registrations will appear here after they submit the eligibility form.
              </p>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div style={{ ...card, textAlign: "center", padding: 35 }}>
              <div style={{ fontSize: 40 }}>🔍</div>
              <h2>No Matching Records</h2>
              <p style={{ color: "#64748b" }}>
                Try another search term or change the status filter.
              </p>

              <button
                type="button"
                className="register-button"
                onClick={() => {
                  setAdminSearch("");
                  setAdminStatusFilter("All");
                }}
              >
                CLEAR SEARCH
              </button>
            </div>
          ) : (
            filteredRecords.map((r, index) => {
              const status = r.finalApprovalStatus || "Pending";

              return (
                <div key={r.registrationId} style={card}>

                  {/* STUDENT CARD HEADER */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 12,
                      borderBottom: "1px solid #e2e8f0",
                      paddingBottom: 15,
                      marginBottom: 18
                    }}
                  >
                    <div>
                      <p
                        style={{
                          color: "#64748b",
                          fontSize: 12,
                          margin: "0 0 5px"
                        }}
                      >
                        STUDENT RECORD #{index + 1}
                      </p>

                      <h2 style={{ color: "#123c69", margin: 0 }}>
                        {r.name}
                      </h2>

                      <p
                        style={{
                          color: "#64748b",
                          fontSize: 13,
                          margin: "6px 0 0"
                        }}
                      >
                        {r.registrationId}
                      </p>
                    </div>

                    <span
                      style={{
                        ...statusColor(status),
                        padding: "9px 16px",
                        borderRadius: 30,
                        fontWeight: 800,
                        fontSize: 13
                      }}
                    >
                      {status.toUpperCase()}
                    </span>
                  </div>

                  {/* STUDENT DETAILS */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                      gap: 12
                    }}
                  >
                    {[
                      ["📧 Email", r.email],
                      ["📱 Mobile", r.mobile],
                      ["🎂 Age", r.age],
                      ["👤 Gender", r.gender],
                      ["🆔 Student ID", r.institutionId],
                      ["🏫 Institution", r.college],
                      ["🏆 Event", r.event],
                      ["📅 Event Date", r.eventDate],
                      ["🎓 Category", r.eventType === "school" ? "School Games" : "College Games"],
                      ["📆 Submitted", r.registrationDate],
                      ["📚 Course / Class", r.eventType === "school" ? r.schoolClass : r.course],
                      ["📖 Semester", r.semester]
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        style={{
                          background: "#f8fafc",
                          padding: 13,
                          borderRadius: 10,
                          border: "1px solid #e8edf3",
                          overflowWrap: "anywhere"
                        }}
                      >
                        <div
                          style={{
                            color: "#64748b",
                            fontSize: 12,
                            marginBottom: 5
                          }}
                        >
                          {label}
                        </div>

                        <b style={{ color: "#1e293b", fontSize: 14 }}>
                          {value || "Not provided"}
                        </b>
                      </div>
                    ))}
                  </div>

                  {/* ELIGIBILITY AND VERIFICATION */}
                  <div
                    style={{
                      background: "#f0f7ff",
                      border: "1px solid #dbeafe",
                      borderRadius: 12,
                      padding: 16,
                      marginTop: 17
                    }}
                  >
                    <h3 style={{ color: "#174a78", marginTop: 0 }}>
                      Eligibility & Verification
                    </h3>

                    <p><b>Age Eligibility:</b> {r.eligibilityStatus || "Not checked"}</p>
                    <p><b>Document Verification:</b> {r.documentVerification || "Pending"}</p>
                    <p><b>Photo Verification:</b> {r.photoVerification || "Pending"}</p>
                    <p><b>Final Approval:</b> {status}</p>
                    <p><b>Reason:</b> {r.rejectionReason || "No reason provided"}</p>

                    {r.reviewedAt && (
                      <p><b>Reviewed At:</b> {r.reviewedAt}</p>
                    )}
                  </div>

                  {/* DOCUMENTS */}
                  <div style={{ marginTop: 18 }}>
                    <h3 style={{ color: "#173b5e" }}>
                      📁 Uploaded Documents
                    </h3>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {[
                        ["🪪 ID Card", r.idCard, r.idCardName],
                        ["📄 Permission Letter", r.permissionLetter, r.permissionLetterName],
                        ["🏥 Medical Certificate", r.medicalCertificate, r.medicalCertificateName]
                      ].map(([label, data, name]) =>
                        data ? (
                          <a
                            key={label}
                            href={data}
                            download={name || label}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              background: "#eaf3ff",
                              color: "#145da0",
                              padding: "11px 15px",
                              borderRadius: 9,
                              textDecoration: "none",
                              fontWeight: 700,
                              fontSize: 13,
                              border: "1px solid #bfdbfe"
                            }}
                          >
                            {label} - View
                          </a>
                        ) : (
                          <span
                            key={label}
                            style={{ color: "#dc2626", fontSize: 13 }}
                          >
                            {label}: Not uploaded
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* LIVE PHOTO */}
                  {r.capturedImage && (
                    <div style={{ marginTop: 18 }}>
                      <h3 style={{ color: "#173b5e" }}>
                        📸 Student Live Photo
                      </h3>

                      <img
                        src={r.capturedImage}
                        alt="Student live"
                        style={{
                          width: 170,
                          height: 170,
                          objectFit: "cover",
                          borderRadius: 14,
                          border: "3px solid #dbeafe"
                        }}
                      />
                    </div>
                  )}

                  {/* STUDENT MESSAGE */}
                  <div
                    style={{
                      background: "#fffbea",
                      border: "1px solid #fde68a",
                      borderRadius: 10,
                      padding: 14,
                      marginTop: 18
                    }}
                  >
                    <b style={{ color: "#92400e" }}>
                      💬 Student Notification
                    </b>

                    <p style={{ marginBottom: 0, color: "#78350f" }}>
                      {r.studentMessage || "Approval is pending until the organizer checks uploaded documents."}
                    </p>
                  </div>

                  {/* SPORTS COORDINATOR ACTIONS */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                      gap: 10,
                      marginTop: 20
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateApproval(r.registrationId, "Approved")
                      }
                      disabled={status === "Approved"}
                      style={{
                        ...buttonStyle,
                        background: status === "Approved" ? "#94a3b8" : "#16a34a",
                        cursor: status === "Approved" ? "not-allowed" : "pointer"
                      }}
                    >
                      ✓ APPROVE
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateApproval(r.registrationId, "Rejected")
                      }
                      disabled={status === "Rejected"}
                      style={{
                        ...buttonStyle,
                        background: status === "Rejected" ? "#94a3b8" : "#e11d48",
                        cursor: status === "Rejected" ? "not-allowed" : "pointer"
                      }}
                    >
                      ✕ REJECT
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteRegistration(r.registrationId)}
                      style={{
                        ...buttonStyle,
                        background: "#334155"
                      }}
                    >
                      🗑 DELETE RECORD
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {/* LOGOUT */}
          <div style={{ textAlign: "center", margin: "25px 0" }}>
            <button
              type="button"
              onClick={() => {
                setLoggedInEmail("");
                setAdminSearch("");
                setAdminStatusFilter("All");
                goTo("home");
              }}
              style={{
                background: "#123c69",
                color: "#fff",
                border: 0,
                borderRadius: 10,
                padding: "14px 35px",
                fontSize: 15,
                fontWeight: 800,
                cursor: "pointer"
              }}
            >
              LOGOUT
            </button>
          </div>
        </div>
      </div>
    );
  }

  // STUDENT STATUS PAGE
  function StudentStatusPage() {
    const records = JSON.parse(
      localStorage.getItem("sportsRegistrations") || "[]"
    ).filter(
      r =>
        (r.email || "").toLowerCase() ===
        (loggedInEmail || "").toLowerCase()
    );

    return (
      <div className="new-page">
        <div className="page-card wide-card">
          <h1>My Registration Status</h1>

          {records.length === 0 ? (
            <p>No registration records found for this account.</p>
          ) : (
            records.map(r => (
              <div
                key={r.registrationId}
                style={{
                  border: "1px solid #aaa",
                  borderRadius: 10,
                  padding: 15,
                  margin: "14px 0"
                }}
              >
                <h2>{r.event} - {r.registrationId}</h2>
                <p><b>Event Date:</b> {r.eventDate}</p>
                <p><b>Document Verification:</b> {r.documentVerification || "Pending"}</p>
                <p><b>Photo Verification:</b> {r.photoVerification || "Pending"}</p>
                <p><b>Final Approval:</b> {r.finalApprovalStatus || "Pending"}</p>

                <p>
                  <b>Organizer Message:</b>{" "}
                  {r.studentMessage || "Approval is pending until the event organizer checks your uploaded documents and live photo."}
                </p>
              </div>
            ))
          )}

          <button
            className="register-button"
            type="button"
            onClick={() => {
              setLoggedInEmail("");
              goTo("home");
            }}
          >
            LOGOUT
          </button>
        </div>
      </div>
    );
  }

  // DISPLAY SELECTED PAGE
  return (
    <div className="website">
      <header className="website-header">
        🏆 SPORTS EVENT ENTRY ELIGIBILITY REGISTER
        <p>PLAY • PARTICIPATE • WIN</p>
      </header>

      {message && (
        <div className="message-box">
          <span>{message}</span>
          <button type="button" onClick={() => setMessage("")}>
            ✖
          </button>
        </div>
      )}

      {page === "home" && HomePage()}
      {page === "photos" && SportPhotoPage()}
      {page === "account" && AccountPage()}
      {page === "allSports" && AllSportsPage()}
      {page === "college" && CollegePage()}
      {page === "eventDate" && EventDatePage()}
      {page === "rules" && RulesPage()}
      {page === "events" && EventsPage()}
      {page === "gameDetails" && GameDetailsPage()}
      {page === "register" && RegistrationPage()}
      {page === "success" && RegistrationSuccessPage()}
      {page === "admin" && AdminDashboardPage()}
      {page === "studentStatus" && StudentStatusPage()}
    </div>
  );
}

export default App;