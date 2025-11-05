export function AdminPage({
  adminWorkshops,
  registrations,
  showNewWorkshopForm,
  setShowNewWorkshopForm,
  newWorkshop,
  setNewWorkshop,
  handleAddWorkshop,
}) {
  const categories = ["Tất cả", "Công Nghệ", "Thiết Kế", "STEM", "Kỹ Năng Mềm"]
  const locations = ["Tất cả", "Thành phố Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Cần Thơ"]

  return (
    <div className="admin-page">
      <h1>Bảng Quản Trị Workshop</h1>

      <div className="admin-controls">
        <button className="btn-primary" onClick={() => setShowNewWorkshopForm(!showNewWorkshopForm)}>
          {showNewWorkshopForm ? "Hủy" : "Tạo Workshop Mới"}
        </button>
      </div>

      {showNewWorkshopForm && (
        <div className="new-workshop-form">
          <h2>Tạo Workshop Mới</h2>
          <input
            type="text"
            placeholder="Tiêu đề Workshop"
            value={newWorkshop.title}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, title: e.target.value })}
          />
          <select
            value={newWorkshop.category}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, category: e.target.value })}
          >
            {categories
              .filter((c) => c !== "Tất cả")
              .map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
          </select>
          <input
            type="text"
            placeholder="Tên diễn giả"
            value={newWorkshop.speaker}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, speaker: e.target.value })}
          />
          <select
            value={newWorkshop.location}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, location: e.target.value })}
          >
            <option value="">Chọn địa điểm</option>
            {locations
              .filter((l) => l !== "Tất cả")
              .map((loc) => (
                <option key={loc}>{loc}</option>
              ))}
          </select>
          <input
            type="date"
            value={newWorkshop.date}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, date: e.target.value })}
          />
          <input
            type="time"
            value={newWorkshop.time}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, time: e.target.value })}
          />
          <input
            type="number"
            placeholder="Giá (VND)"
            value={newWorkshop.price}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, price: Number(e.target.value) })}
          />
          <input
            type="number"
            placeholder="Số lượng chỗ"
            value={newWorkshop.slots}
            onChange={(e) => setNewWorkshop({ ...newWorkshop, slots: Number(e.target.value) })}
          />
          <button className="btn-primary" onClick={handleAddWorkshop}>
            Tạo Workshop
          </button>
        </div>
      )}

      <div className="admin-stats">
        <h2>Thống Kê Workshop</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Tổng Workshop</h3>
            <p className="stat-number">{adminWorkshops.length}</p>
          </div>
          <div className="stat-card">
            <h3>Tổng Đăng Ký</h3>
            <p className="stat-number">{registrations.length}</p>
          </div>
          <div className="stat-card">
            <h3>Tổng Số Chỗ</h3>
            <p className="stat-number">{adminWorkshops.reduce((sum, w) => sum + w.slots, 0)}</p>
          </div>
          <div className="stat-card">
            <h3>Tỷ Lệ Đăng Ký TB</h3>
            <p className="stat-number">
              {adminWorkshops.length > 0
                ? Math.round(
                    (adminWorkshops.reduce((sum, w) => sum + w.registered, 0) /
                      adminWorkshops.reduce((sum, w) => sum + w.slots, 0)) *
                      100,
                  )
                : 0}
              %
            </p>
          </div>
        </div>
      </div>

      <div className="workshops-management">
        <h2>Tất Cả Workshop</h2>
        <table className="workshops-table">
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Ngày</th>
              <th>Địa điểm</th>
              <th>Đã đăng ký</th>
              <th>Số chỗ</th>
              <th>Giá</th>
            </tr>
          </thead>
          <tbody>
            {adminWorkshops.map((workshop) => (
              <tr key={workshop.id}>
                <td>{workshop.title}</td>
                <td>{workshop.date}</td>
                <td>{workshop.location}</td>
                <td>{workshop.registered}</td>
                <td>{workshop.slots}</td>
                <td>{workshop.price.toLocaleString("vi-VN")} VND</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
