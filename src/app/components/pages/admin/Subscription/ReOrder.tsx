import { useEffect, useState } from "react";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { SEQUENCE_SUBSCRIPTION_PLAN } from "@src/app/helpers/config";
import { customizeShowToastMessageSuccess } from "@src/app/helpers/helperFunction";
import {
  Packages,
  fetchActivePackage,
} from "@src/app/services/admin/subscriptionPackages";
import {
  DragDropContext,
  DropResult,
  Droppable,
  Draggable,
} from "react-beautiful-dnd";
import { Modal } from "react-bootstrap";

type Props = {
  setModalData: Function;
  modalData: boolean;
};

const ReOrder = ({ modalData, setModalData }: Props) => {
  const [packages, setPackages] = useState<Packages[]>([]);
  const fetch = () => {
    fetchActivePackage()
      .then((res) => {
        setPackages(res.data);
      })
      .catch((e) => console.log(e.response));
  };
  useEffect(() => {
    fetch();
  }, []);

  const updateOrder = useMutation({
    mutationFn: (updated: any) => {
      return axios.put(`${SEQUENCE_SUBSCRIPTION_PLAN}`, updated);
    },
    onSuccess: (res: any) => {
      customizeShowToastMessageSuccess(res.data.message);
      fetch();
    },
  });
  const reorder = (list: Packages[], startIndex: number, endIndex: number) => {
    const result: Packages[] = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };
  const onDragEnd = (result: DropResult) => {
    // dropped outside the list
    if (!result.destination) {
      return;
    }

    const items: Packages[] = reorder(
      packages,
      result.source.index,
      result.destination.index
    );
    if (items !== packages) {
      setPackages(items);
      updateOrder.mutate(items);
    }
  };
  return (
    <CanvasModal
      cancelFun={() => setModalData(false)}
      cancelBtn="Close"
      show={modalData === true}
      onHide={() => setModalData(false)}
      isButtons={false}
      scrollable={true}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <div className="modal-title h4">
            {updateOrder.isPending ? "Updating..." : "Change Sequence"}
          </div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <DragDropContext onDragEnd={(result) => onDragEnd(result)}>
          <Droppable droppableId="droppable">
            {(provided, snapshot) => (
              <div {...provided.droppableProps} ref={provided.innerRef}>
                {packages &&
                  packages?.map((item, index) => (
                    <Draggable
                      key={item.id}
                      draggableId={item.id + ""}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <div className="border d-flex align-items-center row h-50px font-weight-bold p-3 m-3 bg-white">
                            {item.name}
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </Modal.Body>
    </CanvasModal>
  );
};

export default ReOrder;
