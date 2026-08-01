import { useContext } from "react";
import { EnquiryContext } from "../context/EnquiryContext";

export default function useEnquiry() {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error(
      "useEnquiry must be used inside an EnquiryProvider"
    );
  }

  return context;
}