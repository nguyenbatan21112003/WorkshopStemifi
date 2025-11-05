export function DetailsPage({ selectedWorkshop, setCurrentPage, handleRegister }) {
  if (!selectedWorkshop) return null

  return (
    <div className="details-page">
      <img src={selectedWorkshop.image || "/placeholder.svg"} alt={selectedWorkshop.title} className="detail-image" />
      <div className="detail-content">
        <span className="category-badge">{selectedWorkshop.category}</span>
        <h1>{selectedWorkshop.title}</h1>

        <div className="detail-info">
          <div className="info-block">
            <h3>Diễn giả</h3>
            <p>{selectedWorkshop.speaker}</p>
          </div>
          <div className="info-block">
            <h3>Chi tiết</h3>
            <p>📅 Ngày: {selectedWorkshop.date}</p>
            <p>⏰ Giờ: {selectedWorkshop.time}</p>
            <p>📍 Địa điểm: {selectedWorkshop.location}</p>
            <p>🌐 Hình thức: {selectedWorkshop.format}</p>
            <p>⏱️ Thời lượng: {selectedWorkshop.duration}</p>
          </div>
          <div className="info-block">
            <h3>Giá & Tình Trạng</h3>
            <p>💰 {selectedWorkshop.price.toLocaleString("vi-VN")} VND</p>
            <p>
              📊 Đã đăng ký: {selectedWorkshop.registered}/{selectedWorkshop.slots}
            </p>
          </div>
        </div>

        <div className="description">
          <h3>Về Workshop Này</h3>
          <p>{selectedWorkshop.description}</p>
        </div>

        <div className="action-buttons">
          <button className="btn-primary" onClick={() => handleRegister(selectedWorkshop)}>
            Đăng Ký Ngay
          </button>
          <button className="btn-secondary" onClick={() => setCurrentPage("workshops")}>
            Quay Lại Danh Sách
          </button>
        </div>
      </div>
    </div>
  )
}
