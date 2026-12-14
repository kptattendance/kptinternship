// src/pages/students/MyPlacement.jsx
// Students keep their placement details up to date: company, location and
// salary. They can change these at any time (e.g. after a better offer).
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { toast } from "react-toastify";
import { BadgeIndianRupee, Briefcase, ClipboardList, MapPin, Save } from "lucide-react";
import StudentNavbar from "../../components/StudentNavbar";
import { EmptyState, Page, PageHeader, Spinner } from "../../components/ui";

const EMPTY = { PlacedCompany: "", placedLocation: "", jobPackage: "" };

const FIELDS = [
  {
    name: "PlacedCompany",
    label: "Company where you are placed",
    placeholder: "e.g. Infosys Ltd",
    icon: Briefcase,
    maxLength: 120,
  },
  {
    name: "placedLocation",
    label: "Job location",
    placeholder: "e.g. Bengaluru, Karnataka",
    icon: MapPin,
    maxLength: 120,
  },
  {
    name: "jobPackage",
    label: "Salary package",
    placeholder: "e.g. ₹4.5 LPA or ₹25,000 per month",
    icon: BadgeIndianRupee,
    maxLength: 60,
    help: "Enter the salary of the job offer — not your internship stipend.",
  },
];

export default function MyPlacement() {
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [application, setApplication] = useState(null);
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    const load = async () => {
      try {
        const token = await getToken();
        const res = await axios.get(`${backendUrl}/api/students/myApplications`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const app = res.data.data?.[0] || null;
        setApplication(app);
        if (app) {
          setForm({
            PlacedCompany: app.PlacedCompany || "",
            placedLocation: app.placedLocation || "",
            jobPackage: app.jobPackage || "",
          });
        }
      } catch {
        toast.error("Could not load your details");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [getToken, backendUrl]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const token = await getToken();
      const res = await axios.put(`${backendUrl}/api/students/myApplications/placement`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApplication(res.data.data);
      toast.success("Placement details saved");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const changed =
    application &&
    (form.PlacedCompany !== (application.PlacedCompany || "") ||
      form.placedLocation !== (application.placedLocation || "") ||
      form.jobPackage !== (application.jobPackage || ""));

  return (
    <>
      <StudentNavbar />
      <Page className="max-w-3xl">
        <PageHeader
          icon={Briefcase}
          title="My Placement"
          subtitle="Got a job offer? Enter it here. You can update it any time — for example if you get a better offer later."
        />

        {loading ? (
          <Spinner label="Loading..." />
        ) : !application ? (
          <EmptyState
            icon={ClipboardList}
            title="Apply for your internship first"
            message="Placement details are saved with your internship application."
            action={
              <button
                type="button"
                onClick={() => navigate("/internship-application-submit")}
                className="btn btn-primary"
              >
                Apply for Internship
              </button>
            }
          />
        ) : (
          <form onSubmit={handleSave} className="card space-y-5 p-5 sm:p-7">
            {FIELDS.map(({ name, label, placeholder, icon: Icon, maxLength, help }) => (
              <label key={name} className="block">
                <span className="label">{label}</span>
                <span className="relative block">
                  <Icon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={form[name]}
                    onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    className="input pl-9"
                  />
                </span>
                {help && <span className="mt-1 block text-xs text-slate-400">{help}</span>}
              </label>
            ))}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-400">
                {application.placementUpdatedAt
                  ? `Last updated on ${new Date(application.placementUpdatedAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}`
                  : "Not updated yet"}
              </p>
              <button type="submit" disabled={saving || !changed} className="btn btn-primary">
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        )}
      </Page>
    </>
  );
}
