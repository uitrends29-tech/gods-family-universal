
import { Smartphone, ShieldCheck } from "lucide-react";
import "../styles/components/donation-qr-payment.css";

function DonationQrCard({ title, image, mobileNumber }) {
  return (
    <article className="donation-qr-card">
      <div className="donation-qr-card-heading">
        <span className="donation-qr-icon">
          <Smartphone size={21} />
        </span>
        <h3>{title}</h3>
      </div>

      <div className="donation-qr-image-wrap">
        {image ? (
          <img
            src={image}
            alt={`${title} UPI QR code`}
            className="donation-qr-image"
          />
        ) : (
          <div className="donation-qr-placeholder">
            <Smartphone size={38} />
            <p>QR Code Image</p>
            <span>Image will be added soon</span>
          </div>
        )}
      </div>

      {mobileNumber && (
        <p className="donation-qr-mobile">
          <strong>Mobile Number:</strong> {mobileNumber}
        </p>
      )}

      <p className="donation-qr-scan-text">
        Scan using your preferred UPI payment application.
      </p>
    </article>
  );
}

export default function DonationQrPayment({ accounts = [] }) {
  if (!accounts.length) return null;

  return (
    <div className="donation-qr-component">
      <div className="donation-qr-heading">
        <span className="donation-qr-eyebrow">
          QUICK AND CONVENIENT PAYMENT
        </span>

        <h2>DONATE THROUGH UPI QR CODE</h2>

        <p>
          Scan the QR code using your authorised UPI payment application
          to make a voluntary contribution to GOD’S FAMILY.
        </p>
      </div>

      <div className="donation-qr-safety">
        <ShieldCheck size={22} />
        <p>
          Before making a payment, verify the beneficiary name and
          payment details. Contact GOD’S FAMILY if you need confirmation.
        </p>
      </div>

      <div className="donation-qr-grid">
        {accounts.map((account) => (
          <DonationQrCard key={account.id} {...account} />
        ))}
      </div>

      <p className="donation-qr-footer">
        After completing your donation, kindly inform the ministry and
        retain your transaction reference number for your records.
      </p>
    </div>
  );
}
