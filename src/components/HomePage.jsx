export function HomePage({ setCurrentPage, adminWorkshops, searchTerm, setSearchTerm }) {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Khám Phá Các Workshop Tuyệt Vời</h1>
          <p>Học hỏi từ các chuyên gia trong ngành và nâng cao kỹ năng của bạn</p>
          <button className="btn-primary" onClick={() => setCurrentPage("workshops")}>
            Khám Phá Workshop
          </button>
        </div>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Tìm kiếm workshop..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="featured-section">
        <h2>Workshop Sắp Diễn Ra</h2>
        <div className="workshop-grid">
          {adminWorkshops.slice(0, 3).map((workshop) => (
            <div key={workshop.id} className="workshop-card">
              <img src={workshop.image || "/placeholder.svg"} alt={workshop.title} className="workshop-image" />
              <div className="workshop-info">
                <span className="category-badge">{workshop.category}</span>
                <h3>{workshop.title}</h3>
                <p className="speaker">Diễn giả: {workshop.speaker}</p>
                <p className="details">
                  📅 {workshop.date} | 📍 {workshop.location}
                </p>
                <p className="slots">Còn {workshop.slots - workshop.registered} chỗ trống</p>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setCurrentPage("workshops")
                  }}
                >
                  Xem Chi Tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
