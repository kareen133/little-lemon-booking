import { useState } from "react";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";

function App() {
  const [submitted, setSubmitted] = useState(false);

  const submitForm = () => {
    setSubmitted(true);
  };

  return (
    <div>
      {submitted ? (
        <ConfirmedBooking />
      ) : (
        <BookingForm submitForm={submitForm} />
      )}
    </div>
  );
}

export default App;