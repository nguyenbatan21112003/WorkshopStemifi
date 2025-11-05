export function RegisterModal({
  selectedWorkshop,
  showRegisterModal,
  setShowRegisterModal,
  userInfo,
  setUserInfo,
  confirmRegistration,
}) {
  if (!showRegisterModal) return null

  return (
    <div className="modal-overlay" onClick={() => setShowRegisterModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Đăng ký {selectedWorkshop?.title}</h2>
        <input
          type="text"
          placeholder="Họ và tên"
          value={userInfo.name}
          onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Địa chỉ email"
          value={userInfo.email}
          onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Số điện thoại"
          value={userInfo.phone}
          onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
        />
        <div className="modal-buttons">
          <button className="btn-primary" onClick={confirmRegistration}>
            Xác Nhận Đăng Ký
          </button>
          <button className="btn-secondary" onClick={() => setShowRegisterModal(false)}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  )
}
