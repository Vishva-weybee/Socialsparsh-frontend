import { KTSVG } from "@src/_metronic/helpers";

interface props {
  customPageList: custom[];
  onEdit: Function;
  onDelete: Function;
}
interface custom {
  id: number;
  pageData: string;
  onHeader: boolean;
  onFooter: boolean;
  customPageTitle: string;
  customPageDescription: string;
  customPageSlug: string;
  customPageKeyWord: string;
}

function CustomCard({ customPageList, onDelete, onEdit }: props) {
  return (
    <div>
      <div className="accordion" id="kt_accordion_1">
        {customPageList.map((custom: custom, i: number) => {
          return (
            <div className="accordion-item mb-6" key={i}>
              <h2
                className="accordion-header position-relative"
                id={`kt_accordion_1_header_${i + 1}`}
              >
                <button
                  className="accordion-button fs-4 fw-semibold collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#kt_accordion_1_body_${i + 1}`}
                  aria-expanded={`${i == 0 ? true : false}`}
                  aria-controls={`kt_accordion_1_body_${i + 1}`}
                >
                  <div className="d-flex justify-content-between align-items-center w-100">
                    <div>{custom.customPageTitle}</div>
                  </div>
                </button>
                <div
                  className="d-flex align-items-center position-absolute"
                  style={{ right: "40px", zIndex: "3", bottom: "20px" }}
                >
                  <div
                    className="me-4 p-0 btn btn-sm btn-color-muted text-hover-warning"
                    onClick={() => {
                      onEdit(custom.id);
                    }}
                    title="Edit"
                  >
                    <KTSVG
                      path="/media/icons/duotune/art/art005.svg"
                      className="svg-icon-2"
                    />
                  </div>

                  <div
                    className="btn btn-sm btn-color-muted text-hover-danger me-2 p-0"
                    onClick={() => {
                      onDelete(custom.id);
                    }}
                    title="Delete"
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen027.svg"
                      className="svg-icon-3"
                    />
                  </div>
                </div>
              </h2>
              <div
                id={`kt_accordion_1_body_${i + 1}`}
                className="accordion-collapse collapse"
                aria-labelledby={`kt_accordion_1_header_${i + 1}`}
                data-bs-parent="#kt_accordion_1"
              >
                <div className="accordion-body">
                  <p
                    className="text-gray-800 fs-5 ck-content"
                    dangerouslySetInnerHTML={{
                      __html: `${custom?.pageData}`,
                    }}
                  ></p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CustomCard;
