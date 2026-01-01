import { useState } from "react";
import { CRON_JOBS_LIST, triggerCronJob, CronJob } from "@src/app/services/admin/cronJobs";
import { toast } from "react-toastify";

const CronJobs = () => {
  const [loadingCrons, setLoadingCrons] = useState<{ [key: string]: boolean }>({});

  const handleRunCron = async (cronJob: CronJob) => {
    setLoadingCrons((prev) => ({ ...prev, [cronJob.id]: true }));
    try {
      const response = await triggerCronJob(cronJob);
      if (response.success) {
        toast.success(`Cron job "${cronJob.name}" executed successfully`);
      } else {
        toast.error(
          response.message || `Failed to execute cron job "${cronJob.name}"`
        );
      }
    } catch (error: any) {
      toast.error(
        `Error executing cron job "${cronJob.name}": ${error.message}`
      );
    } finally {
      setLoadingCrons((prev) => ({ ...prev, [cronJob.id]: false }));
    }
  };

  return (
    <div>
      <div className="card">
          <div className="card-header border-0 pt-6">
            <div className="card-title">
              <h3 className="fw-bold m-0">Cron Jobs</h3>
            </div>
          </div>
          <div className="card-body pt-0">
            <div className="table-responsive">
              <table className="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3">
                <thead>
                  <tr className="fw-bold text-muted">
                    <th className="min-w-150px">Command</th>
                    <th className="min-w-150px">Schedule</th>
                    <th className="min-w-100px">Webspace</th>
                    <th className="min-w-100px text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {CRON_JOBS_LIST.map((cronJob) => (
                    <tr key={cronJob.id}>
                      <td>
                        <div className="d-flex flex-column">
                          <span className="text-dark fw-bold text-hover-primary mb-1 fs-6">
                            {cronJob.name}
                          </span>
                          <span className="text-muted fw-semibold text-muted d-block fs-7">
                            {cronJob.cronType}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="text-dark fw-semibold d-block fs-6">
                          {cronJob.schedule}
                        </span>
                      </td>
                      <td>
                        <span className="text-dark fw-semibold d-block fs-6">
                          socialsparsh.com
                        </span>
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleRunCron(cronJob)}
                          disabled={loadingCrons[cronJob.id]}
                        >
                          {loadingCrons[cronJob.id] ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              ></span>
                              Running...
                            </>
                          ) : (
                            "Run Now"
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    </div>
  );
};

export default CronJobs;

