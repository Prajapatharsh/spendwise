import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import { useAppContext } from "../context/AppContext";

function ImportPage() {
  const { setExpenses } = useAppContext();
  const [fileName, setFileName] = useState("");

  return (
    <>
      <PageHeader
        title="Import Data"
        actions={
          <Link to="/expenses" className="btn btn-outline btn-sm">
            Cancel
          </Link>
        }
      />

      <div className="form-layout narrow">
        <div className="modern-card">
          <p className="muted-paragraph">
            Upload a CSV file containing your expenses. Required header: date, category, description, amount.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!fileName) return;
              setExpenses((prev) => [
                {
                  id: Date.now().toString(),
                  date: new Date().toISOString().slice(0, 10),
                  category: "Other",
                  description: `Imported from ${fileName}`,
                  amount: 1000
                },
                ...prev
              ]);
            }}
          >
            <div className="form-group">
              <label>File Selection</label>
              <input
                type="file"
                accept=".csv"
                className="form-control file-input"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
              />
            </div>

            <button className="btn btn-primary full-width" type="submit">
              Import Operations
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default ImportPage;
