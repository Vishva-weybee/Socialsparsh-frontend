type props = {
  title: string;
  tag: string;
  value: number;
  color: string;
};

const ResponseImportUsers = ({ title, tag, value, color }: props) => {
  var tagClass = "badge badge-light-" + color + " fs-5 fw-bold my-2";
  return (
    <div className="col-xl-4 col-md-6 mb-6">
      <div className="card card-xl-stretch bgi-no-repeat overflow-hidden border">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between flex-column my-lg-0 my-2 pr-3">
            <p className="card-title fw-bold text-white fs-2 text-dark mt-0 mb-0">
              {title}
            </p>
            <span className="text-muted">
              <span className={tagClass}>
                {tag} &nbsp;
                <span className="text-dark bg-white fs-5 round-pill">
                  {value}
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponseImportUsers;
