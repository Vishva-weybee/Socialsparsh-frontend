import React, { useState } from "react";
import { connect } from "react-redux";
import {
  addFlowTrigger,
  updateFlowTrigger,
  deleteFlowTrigger,
} from "../../../../reducers/botReducers/EditFlow/actions";
import { KTSVG } from "@src/_metronic/helpers";

interface TriggerTextManagerProps {
  frontendId: string;
  flowTriggers: any[];
  addTrigger: Function;
  updateTrigger: Function;
  deleteTrigger: Function;
  botIsUpdated: Function;
}

const TriggerTextManager: React.FC<TriggerTextManagerProps> = ({
  frontendId,
  flowTriggers = [],
  addTrigger,
  updateTrigger,
  deleteTrigger,
  botIsUpdated,
}) => {
  const [newTriggerText, setNewTriggerText] = useState("");
  const [editingTriggerId, setEditingTriggerId] = useState<number | null>(null);
  const [editingTriggerText, setEditingTriggerText] = useState("");

  const handleAddTrigger = () => {
    if (!newTriggerText.trim()) return;

    const triggerData = {
      id: Date.now(), // Temporary ID for frontend
      triggerText: newTriggerText.trim(),
      questionFrontendId: frontendId,
      priority: (flowTriggers?.length || 0) + 1,
    };

    addTrigger(frontendId, triggerData);
    setNewTriggerText("");
    botIsUpdated();
  };

  const handleUpdateTrigger = (triggerId: number) => {
    if (!editingTriggerText.trim()) return;

    const triggerData = {
      triggerText: editingTriggerText.trim(),
    };

    updateTrigger(frontendId, triggerId, triggerData);
    setEditingTriggerId(null);
    setEditingTriggerText("");
    botIsUpdated();
  };

  const handleDeleteTrigger = (triggerId: number) => {
    deleteTrigger(frontendId, triggerId);
    botIsUpdated();
  };

  const startEditTrigger = (trigger: any) => {
    setEditingTriggerId(trigger.id);
    setEditingTriggerText(trigger.triggerText);
  };

  const cancelEdit = () => {
    setEditingTriggerId(null);
    setEditingTriggerText("");
  };

  return (
    <div className="trigger-text-manager mt-4">
      <style>{`
        .trigger-text-manager .btn .svg-icon {
          margin-right: 0 !important;
        }
      `}</style>
      <div className="d-flex align-items-center mb-1">
        <label className="custom-label d-block fs-6 fw-bold text-gray-500 mb-0">
          Trigger Keywords
        </label>
        <i
          className="bi bi-info-circle ms-2 text-muted cursor-pointer"
          title="Add keywords that will jump to this question when user sends them"
        ></i>
      </div>

      {/* List of existing triggers */}
      {flowTriggers && flowTriggers.length > 0 && (
        <div className="mb-3">
          {flowTriggers.map((trigger: any) => (
            <div
              key={trigger.id}
              className="d-flex align-items-center mb-2 border rounded p-2 bg-light"
            >
              {editingTriggerId === trigger.id ? (
                <>
                  <input
                    type="text"
                    className="form-control form-control-sm me-2"
                    value={editingTriggerText}
                    onChange={(e) => setEditingTriggerText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handleUpdateTrigger(trigger.id);
                      }
                    }}
                    autoFocus
                  />
                  <button
                    className="btn btn-sm btn-light-success me-2 p-2"
                    onClick={() => handleUpdateTrigger(trigger.id)}
                    title="Save"
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen043.svg"
                      className="svg-icon-3"
                    />
                  </button>
                  <button
                    className="btn btn-sm btn-light-secondary p-2"
                    onClick={cancelEdit}
                    title="Cancel"
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen040.svg"
                      className="svg-icon-3"
                    />
                  </button>
                </>
              ) : (
                <>
                  <span className="badge badge-primary me-auto">
                    {trigger.triggerText}
                  </span>
                  <button
                    className="btn btn-sm btn-light-primary me-2 p-2"
                    onClick={() => startEditTrigger(trigger)}
                    title="Edit"
                  >
                    <KTSVG
                      path="/media/icons/duotune/art/art005.svg"
                      className="svg-icon-3"
                    />
                  </button>
                  <button
                    className="btn btn-sm btn-light-danger p-2"
                    onClick={() => handleDeleteTrigger(trigger.id)}
                    title="Delete"
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen027.svg"
                      className="svg-icon-3"
                    />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add new trigger */}
      <div className="d-flex align-items-center mt-3">
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Enter trigger keyword (e.g., 'help', 'pricing')"
          value={newTriggerText}
          onChange={(e) => setNewTriggerText(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleAddTrigger();
            }
          }}
        />
        <button
          className="btn btn-sm btn-primary p-2 ms-2"
          onClick={handleAddTrigger}
          disabled={!newTriggerText.trim()}
          title="Add Trigger"
        >
          <KTSVG
            path="/media/icons/duotune/arrows/arr075.svg"
            className="svg-icon-3"
          />
        </button>
      </div>

      <div className="text-muted mt-2" style={{ fontSize: "0.85rem" }}>
        <i className="bi bi-lightbulb me-1"></i>
        When users send these keywords, the bot will jump directly to this
        question.
      </div>
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => ({
  addTrigger: (frontendId: string, triggerData: any) =>
    dispatch(addFlowTrigger(frontendId, triggerData)),
  updateTrigger: (frontendId: string, triggerId: number, triggerData: any) =>
    dispatch(updateFlowTrigger(frontendId, triggerId, triggerData)),
  deleteTrigger: (frontendId: string, triggerId: number) =>
    dispatch(deleteFlowTrigger(frontendId, triggerId)),
});

export default connect(null, mapDispatchToProps)(TriggerTextManager);

