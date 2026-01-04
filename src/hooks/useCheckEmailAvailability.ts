import axios from "axios";
import { useState } from "react";
type TEmailStatusAvailability =
  | "idle"
  | "checking"
  | "notAvailable"
  | "available"
  | "failed";
type TEnteredEmail = string | null;
const useCheckEmailAvailability = () => {
  const [emailStatusAvailability, setEmailStatusAvailability] =
    useState<TEmailStatusAvailability>("idle");
  const [enteredEmail, setEnteredEmail] = useState<TEnteredEmail>(null);
  const checkEmailAvailability = async (enteredEmail: string) => {

    setEmailStatusAvailability("checking");
    setEnteredEmail("null");
    try {
      const res = await axios.get(`users?email=${enteredEmail}`);
      if (!res.data.length) {
        setEmailStatusAvailability("available");
      } else {
        setEmailStatusAvailability("notAvailable");
      }
    } catch (error) {
      setEmailStatusAvailability("failed");
    }
  };
  const resetCheckEmailAvailability = () => {
    setEmailStatusAvailability("idle");
    setEnteredEmail(null);
  };

  return {
    emailStatusAvailability,
    enteredEmail,
    checkEmailAvailability,
    resetCheckEmailAvailability,
  };
};
export default useCheckEmailAvailability;
