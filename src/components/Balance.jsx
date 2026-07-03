import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

function Balance() {

  const { transactions } = useContext(GlobalContext);

  const balance = transactions
    .reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="balance-card">

      <h3>Your Balance</h3>

      <h2>₹{balance}</h2>

    </div>
  );
}

export default Balance;