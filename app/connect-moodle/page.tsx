import ConnectMoodle from "@/components/ConnectMoodle";

export default function Page() {
  const base = (process.env.MOODLE_BASE_URL ?? "https://moodle.ucl.ac.uk").replace(/\/$/, "");
  return <ConnectMoodle base={base} />;
}
