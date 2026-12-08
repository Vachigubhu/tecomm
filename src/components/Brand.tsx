import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="TEComm Architects home">
      <img
        className="brand-logo"
        src="/tecomm-logo.svg"
        alt="TEComm Software Solutions"
      />
    </Link>
  );
}
