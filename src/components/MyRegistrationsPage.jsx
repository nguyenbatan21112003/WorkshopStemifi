export function MyRegistrationsPage({ registrations }) {
  return (
    <div className="registrations-page">
      <h1>Đăng Ký Workshop Của Tôi</h1>
      {registrations.length > 0 ? (
        <div className="registrations-list">
          {registrations.map((reg) => (
            <div key={reg.id} className="registration-card">
              <div className="reg-info">
                <h3>{reg.workshopTitle}</h3>
                <p>
                  <strong>Tên:</strong> {reg.userName}
                </p>
                <p>
                  <strong>Email:</strong> {reg.userEmail}
                </p>
                <p>
                  <strong>Số điện thoại:</strong> {reg.userPhone}
                </p>
                <p>
                  <strong>Ngày đăng ký:</strong> {reg.registrationDate}
                </p>
              </div>
              <div className="qr-section">
                <p className="qr-code">{reg.qrCode}</p>
                <p className="qr-label">Mã QR để Check-in</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-results">Bạn chưa đăng ký workshop nào.</p>
      )}
    </div>
  )
}