export function WorkshopsPage({
  adminWorkshops,
  filterCategory,
  setFilterCategory,
  filterLocation,
  setFilterLocation,
  searchTerm,
  setCurrentPage,
  setSelectedWorkshop,
}) {
  const categories = ["Tất cả", "Công Nghệ", "Thiết Kế", "STEM", "Kỹ Năng Mềm"]
  const locations = ["Tất cả", "Thành phố Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Cần Thơ"]

  const filteredWorkshops = adminWorkshops.filter((workshop) => {
    const matchCategory = filterCategory === "Tất cả" || workshop.category === filterCategory
    const matchLocation = filterLocation === "Tất cả" || workshop.location === filterLocation
    const matchSearch = workshop.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCategory && matchLocation && matchSearch
  })

  return (
    <div className="workshops-page">
      <h1>Tất Cả Workshop</h1>

      <div className="filters-section">
        <div className="filter-group">
          <label>Danh mục:</label>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Địa điểm:</label>
          <select value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)}>
            {locations.map((loc) => (
              <option key={loc}>{loc}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="workshop-grid">
        {filteredWorkshops.length > 0 ? (
          filteredWorkshops.map((workshop) => (
            <div key={workshop.id} className="workshop-card">
              <img src={workshop.image || "/placeholder.svg"} alt={workshop.title} className="workshop-image" />
              <div className="workshop-info">
                <span className="category-badge">{workshop.category}</span>
                <h3>{workshop.title}</h3>
                <p className="speaker">Diễn giả: {workshop.speaker}</p>
                <p className="details">
                  📅 {workshop.date} | 📍 {workshop.location}
                </p>
                <p className="price">💰 {workshop.price.toLocaleString("vi-VN")} VND</p>
                <p className="slots">
                  {workshop.slots - workshop.registered} / {workshop.slots} chỗ
                </p>
                <button
                  className="btn-primary"
                  onClick={() => {
                    setSelectedWorkshop(workshop)
                    setCurrentPage("details")
                  }}
                >
                  Xem Chi Tiết
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">Không tìm thấy workshop nào. Vui lòng điều chỉnh bộ lọc của bạn.</p>
        )}
      </div>
    </div>
  )
}
