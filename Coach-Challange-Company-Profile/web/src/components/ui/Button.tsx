import "../../styles/button.css";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const Button = ({ label, onClick, type = "button" }: ButtonProps) => {
  return (
    <button className="btn-primary" onClick={onClick} type={type}>
      {label}
    </button>
  );
};

export default Button;
