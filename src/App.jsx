import { useState } from "react"
import "./App.css"
import { HomePage } from "./components/HomePage"
import { WorkshopsPage } from "./components/WorkshopsPage"
import { DetailsPage } from "./components/DetailsPage"
import { MyRegistrationsPage } from "./components/MyRegistrationsPage"
import { AdminPage } from "./components/AdminPage"
import { RegisterModal } from "./components/RegisterModal"
import { Logo } from "./components/Logo"

// Dữ liệu mẫu
const mockWorkshops = [
  {
    id: 1,
    title: "Workshop Cơ Bản về React",
    category: "Công Nghệ",
    location: "Thành phố Hồ Chí Minh",
    date: "2024-12-15",
    time: "10:00",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    speaker: "Nguyễn Văn A",
    price: 50000,
    slots: 30,
    registered: 18,
    description: "Học các kiến thức cơ bản về React.js bao gồm components, hooks, và quản lý state.",
    format: "Trực tiếp",
    duration: "3 giờ",
  },
  {
    id: 2,
    title: "Nguyên Tắc Thiết Kế UI/UX",
    category: "Thiết Kế",
    location: "Hà Nội",
    date: "2024-12-18",
    time: "14:00",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    speaker: "Trần Thị B",
    price: 60000,
    slots: 25,
    registered: 12,
    description: "Nắm vững các nguyên tắc thiết kế UI/UX hiện đại với các ví dụ thực tế và case studies.",
    format: "Trực tiếp",
    duration: "4 giờ",
  },
  {
    id: 3,
    title: "AI và Machine Learning 101",
    category: "Công Nghệ",
    location: "Đà Nẵng",
    date: "2024-12-20",
    time: "09:00",
    image: "https://images.unsplash.com/photo-1677442d019cecf8c5a4ce44d66b97f396acd8af?w=400&h=300&fit=crop",
    speaker: "Phạm Minh C",
    price: 75000,
    slots: 20,
    registered: 20,
    description: "Giới thiệu về các khái niệm machine learning và ứng dụng thực tế.",
    format: "Trực tuyến",
    duration: "5 giờ",
  },
  {
    id: 4,
    title: "Kỹ Năng Lãnh Đạo & Giao Tiếp",
    category: "Kỹ Năng Mềm",
    location: "Thành phố Hồ Chí Minh",
    date: "2024-12-22",
    time: "15:00",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    speaker: "Lê Hoàng D",
    price: 40000,
    slots: 40,
    registered: 25,
    description: "Phát triển các kỹ năng lãnh đạo và giao tiếp cần thiết cho sự phát triển nghề nghiệp.",
    format: "Kết hợp",
    duration: "3 giờ",
  },
  {
    id: 5,
    title: "Phát Triển Web với Node.js",
    category: "Công Nghệ",
    location: "Hà Nội",
    date: "2024-12-25",
    time: "10:00",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    speaker: "Đặng Nam E",
    price: 55000,
    slots: 35,
    registered: 28,
    description: "Xây dựng các ứng dụng web có khả năng mở rộng sử dụng Node.js và framework Express.",
    format: "Trực tiếp",
    duration: "4 giờ",
  },
]

function App() {
  const [currentPage, setCurrentPage] = useState("home")
  const [selectedWorkshop, setSelectedWorkshop] = useState(null)
  const [registrations, setRegistrations] = useState([])
  const [filterCategory, setFilterCategory] = useState("Tất cả")
  const [filterLocation, setFilterLocation] = useState("Tất cả")
  const [searchTerm, setSearchTerm] = useState("")
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [userInfo, setUserInfo] = useState({ name: "", email: "", phone: "" })
  const [adminWorkshops, setAdminWorkshops] = useState(mockWorkshops)
  const [showNewWorkshopForm, setShowNewWorkshopForm] = useState(false)
  const [newWorkshop, setNewWorkshop] = useState({
    title: "",
    category: "Công Nghệ",
    location: "",
    date: "",
    time: "",
    price: 0,
    slots: 0,
    speaker: "",
  })

  const handleRegister = (workshop) => {
    setSelectedWorkshop(workshop)
    setShowRegisterModal(true)
  }

  const confirmRegistration = () => {
    if (userInfo.name && userInfo.email && userInfo.phone) {
      const registration = {
        id: Date.now(),
        workshopId: selectedWorkshop.id,
        workshopTitle: selectedWorkshop.title,
        userName: userInfo.name,
        userEmail: userInfo.email,
        userPhone: userInfo.phone,
        registrationDate: new Date().toLocaleDateString("vi-VN"),
        qrCode: `QR-${Date.now()}`,
      }
      setRegistrations([...registrations, registration])
      setShowRegisterModal(false)
      setUserInfo({ name: "", email: "", phone: "" })
      alert("Đăng ký thành công! Vui lòng kiểm tra email để nhận vé.")
    } else {
      alert("Vui lòng điền đầy đủ thông tin")
    }
  }

  const handleAddWorkshop = () => {
    if (newWorkshop.title && newWorkshop.location && newWorkshop.date) {
      const workshop = {
        id: Date.now(),
        ...newWorkshop,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
        registered: 0,
      }
      setAdminWorkshops([...adminWorkshops, workshop])
      setNewWorkshop({
        title: "",
        category: "Công Nghệ",
        location: "",
        date: "",
        time: "",
        price: 0,
        slots: 0,
        speaker: "",
      })
      setShowNewWorkshopForm(false)
      alert("Tạo workshop thành công!")
    } else {
      alert("Vui lòng điền đầy đủ các trường bắt buộc")
    }
  }

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-brand" onClick={() => setCurrentPage("home")}>
          <Logo showText={true} />
        </div>
        <nav className="navbar-menu">
          <button className="nav-link" onClick={() => setCurrentPage("home")}>
            Trang Chủ
          </button>
          <button className="nav-link" onClick={() => setCurrentPage("workshops")}>
            Workshop
          </button>
          <button className="nav-link" onClick={() => setCurrentPage("my-registrations")}>
            Đăng Ký Của Tôi
          </button>
          <button className="nav-link" onClick={() => setCurrentPage("admin")}>
            Quản Trị
          </button>
        </nav>
      </header>

      <main className="main-content">
        {currentPage === "home" && (
          <HomePage
            setCurrentPage={setCurrentPage}
            adminWorkshops={adminWorkshops}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        )}
        {currentPage === "workshops" && (
          <WorkshopsPage
            adminWorkshops={adminWorkshops}
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
            filterLocation={filterLocation}
            setFilterLocation={setFilterLocation}
            searchTerm={searchTerm}
            setCurrentPage={setCurrentPage}
            setSelectedWorkshop={setSelectedWorkshop}
          />
        )}
        {currentPage === "details" && (
          <DetailsPage
            selectedWorkshop={selectedWorkshop}
            setCurrentPage={setCurrentPage}
            handleRegister={handleRegister}
          />
        )}
        {currentPage === "my-registrations" && <MyRegistrationsPage registrations={registrations} />}
        {currentPage === "admin" && (
          <AdminPage
            adminWorkshops={adminWorkshops}
            registrations={registrations}
            showNewWorkshopForm={showNewWorkshopForm}
            setShowNewWorkshopForm={setShowNewWorkshopForm}
            newWorkshop={newWorkshop}
            setNewWorkshop={setNewWorkshop}
            handleAddWorkshop={handleAddWorkshop}
          />
        )}
      </main>

      <RegisterModal
        selectedWorkshop={selectedWorkshop}
        showRegisterModal={showRegisterModal}
        setShowRegisterModal={setShowRegisterModal}
        userInfo={userInfo}
        setUserInfo={setUserInfo}
        confirmRegistration={confirmRegistration}
      />

      <footer className="footer">
        <p>&copy; 2025 Stemifi Makers Workshop. Bảo lưu mọi quyền.</p>
        <p>Kết nối người học với các chuyên gia trong ngành</p>
      </footer>
    </div>
  )
}

export default App
