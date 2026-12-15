"use client";

import Link from "next/link";
import { CircleAlert, House, RotateCcw } from "lucide-react";
import StatusPanel from "../components/StatusPanel";

export default function Error({ reset }) {
  return (
    <StatusPanel
      icon={CircleAlert}
      title="Something went wrong"
      message="We couldn’t display this page. Try again or head back to the home page."
    >
      <button type="button" className="button button-primary cursor-pointer" onClick={() => reset()}>
        <RotateCcw size={18} aria-hidden="true" />
        Try again
      </button>
      <Link href="/" className="button button-secondary">
        <House size={18} aria-hidden="true" />
        Home
      </Link>
    </StatusPanel>
  );
}
