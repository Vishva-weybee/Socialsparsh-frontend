import React, { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import clsx from 'clsx';
import MultiSelect from '@src/app/helpers/CustomSelect';
import { PLEASE_WAIT } from '@src/app/helpers/GlobalConstants';
import { createWhatsAppGroupAction, getListOfUserGroupNameAction, getWhatsAppGroupByIdAction, UpdateWhatsAppGroupAction, clearSelectedGroup } from '@src/app/reducers/whatsappReducers/manageGroupReducer/whatsappGroupAction';
import { connect } from 'react-redux';
import { showToastMessageFailure, showToastMessageSuccess } from '@src/app/helpers/helperFunction';
import { getListOfUserContactNameAction } from '@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactAction';

const groupSchema = Yup.object().shape({
  name: Yup.string()
    .required('Group name is required')
    .min(2, 'Group name must be at least 2 characters'),
  parentGroup: Yup.number().nullable(),
  users: Yup.array().of(Yup.number()).nullable(),
});

interface Props {
  addWhatsappGroup: (data: any, callback?: Function) => Promise<void>;
  updateWhatsappGroup: (data: any, callback?: Function) => Promise<void>;
  loadingCreateGroup: boolean;
  ListOfGroup: () => void;
  whatsappGroups: any;
  ListOfContact: () => void;
  whatsappContacts: any;
  onSuccess: () => void;
  selectedGroupId?: any;
  getUserByGroupId: (groupId: string) => void;
  selectedGroupDetail?: any;
  selectedGroupDetailLoading?: boolean;
  clearSelectedGroup: () => void;
}

const AddGroup = ({ addWhatsappGroup, updateWhatsappGroup, loadingCreateGroup, ListOfGroup, whatsappGroups, ListOfContact, whatsappContacts, onSuccess, selectedGroupId, getUserByGroupId, selectedGroupDetail, selectedGroupDetailLoading, clearSelectedGroup }: Props) => {
  // const initialValues = {
  //   name: '',
  //   ParentGroupId: null,
  //   ContactIds: [],
  // };
  const [currentGroupId, setCurrentGroupId] = React.useState<string | null>(null);

  useEffect(() => {
    ListOfGroup();
    ListOfContact();
  }, [])

  useEffect(() => {
    if (selectedGroupId && selectedGroupId !== currentGroupId) {
      setCurrentGroupId(selectedGroupId);
      clearSelectedGroup();
      getUserByGroupId(selectedGroupId);
    } else if (!selectedGroupId && currentGroupId) {
      // Reset currentGroupId when modal closes
      setCurrentGroupId(null);
    }
  }, [selectedGroupId]);

  const getGroupValue = (field: string, defaultValue: any = '') => {
    return selectedGroupId && !selectedGroupDetailLoading && selectedGroupDetail?.data
      ? (selectedGroupDetail.data[field] ?? defaultValue)
      : defaultValue;
  };

  const initialValues = {
    id: getGroupValue('id', 0),
    name: getGroupValue('name'),
    ParentGroupId: selectedGroupId && !selectedGroupDetailLoading && selectedGroupDetail?.data?.parentGroupId !== undefined && selectedGroupDetail?.data?.parentGroupId !== null
      ? selectedGroupDetail.data.parentGroupId
      : null,
    ContactIds: selectedGroupId && !selectedGroupDetailLoading && selectedGroupDetail?.data
      ? selectedGroupDetail.data.contacts?.map((g: any) => g.id) || []
      : [],
  };

  const handleSubmit = (values: any, { setFieldError }: any) => {
    if (values.id == 0 || !values.id) {
      const groupNames = (whatsappGroups?.data || []).map((group: any) => group.name?.toLowerCase().trim());
      if (groupNames.includes(values.name?.toLowerCase().trim())) {
        setFieldError('name', 'Group name already exists');
        return;
      }
    }
    const callback = (error: any, data?: any) => {
      if (error) {
        showToastMessageFailure(error?.response?.data?.error?.errorMessage || error.message || `Failed to ${values.id == 0 ? "Create" : "Update"} Group`);
      } else {
        showToastMessageSuccess(`Group ${values.id == 0 ? "Created" : "Updated"} successfully`);
        typeof onSuccess === 'function' && onSuccess();
      }

    };
    if (values.id == 0 || !values.id) {
      addWhatsappGroup(values, callback);
    } else {
      updateWhatsappGroup(values, callback);
    }
  };

  return (
    <div className="card">
      {selectedGroupId && selectedGroupDetailLoading ? (
        <div className="d-flex justify-content-center align-items-center p-10">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
      <Formik
        initialValues={initialValues}
        validationSchema={groupSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
        >
          {({ touched, errors, isSubmitting, values, setFieldValue }) => (
          <>
          <Form id="group-form">
            {/* Group Name Field */}
            <div className="row mb-6">
              <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                Group Name
              </label>
              <div className="col-lg-8 fv-row">
                <Field
                  type="text"
                  name="name"
                  className={clsx(
                    "form-control",
                    touched.name && errors.name && "is-invalid"
                  )}
                  placeholder="Enter group name"
                />
                <div className="fv-plugins-message-container">
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="fv-help-block"
                  />
                </div>
              </div>
            </div>

            {/* Parent Group Field */}
            <div className="row mb-6">
              <label className="col-lg-4 col-form-label fw-bold fs-6">
                Parent Group
              </label>
              <div className="col-lg-8 fv-row">
                <Field
                  name="ParentGroupId"
                  component={MultiSelect}
                  options={whatsappGroups?.data.map((group: any) => ({
                    value: group.id,
                    label: group.name,
                  }))}
                  isMulti={false}
                  placeholder="Select Parent Group"
                  className={clsx("form-control",
                    touched.ParentGroupId && errors.ParentGroupId && "is-invalid"
                  )}
                  onChange={(selectedOption: any) => {
                    setFieldValue("ParentGroupId", selectedOption ? selectedOption.value : null);
                  }}
                  isClearable={true}
                />
                <div className="fv-plugins-message-container">
                  <ErrorMessage
                    name="ParentGroupId"
                    component="div"
                    className="fv-help-block"
                  />
                </div>
              </div>
            </div>

            {/* Contacts Field */}
            {!selectedGroupId && <div className="row mb-6">
              <label className="col-lg-4 col-form-label fw-bold fs-6">
                Add Contacts
              </label>
              <div className="col-lg-8 fv-row">
                <Field
                  name="ContactIds"
                  component={MultiSelect}
                  options={whatsappContacts?.data.map((contact: any) => ({
                    value: contact.id,
                    label: `${contact.firstName} ${contact.lastName} (+${contact.phoneNumber})`,
                  }))}
                  isMulti={true}
                  placeholder="Select Contacts"
                  className={clsx(
                    "form-control",
                    touched.ContactIds && errors.ContactIds && "is-invalid"
                  )}
                  onChange={(selectedOptions: any) => {
                    setFieldValue(
                      "ContactIds",
                      selectedOptions.length
                        ? selectedOptions.map((item: any) => item.value)
                        : []
                    );
                  }}
                />
                <div className="fv-plugins-message-container">
                  <ErrorMessage
                    name="ContactIds"
                    component="div"
                    className="fv-help-block"
                  />
                </div>
              </div>
            </div>}

          </Form>
          </>
        )}
      </Formik>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  loadingCreateGroup: state.whatsappGroupCreateReducer.loading,
  whatsappGroups: state.whatsappGroupListReducer.data,
  loadingContact: state.whatsappContactListReducer.loading,
  contactError: state.whatsappContactListReducer.error,
  whatsappContacts: state.whatsappContactListReducer.data,
  selectedGroupDetail: state.whatsappGroupByIdReducer.data,
  selectedGroupDetailLoading: state.whatsappGroupByIdReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  addWhatsappGroup: (data: any, callback?: Function) =>
    dispatch(createWhatsAppGroupAction(data, callback)),
  updateWhatsappGroup: (data: any, callback?: Function) =>
    dispatch(UpdateWhatsAppGroupAction(data, callback)),
  ListOfGroup: () => dispatch(getListOfUserGroupNameAction()),
  ListOfContact: () => dispatch(getListOfUserContactNameAction()),
  getUserByGroupId: (groupId: string) => dispatch(getWhatsAppGroupByIdAction(groupId)),
  clearSelectedGroup: () => dispatch(clearSelectedGroup()),
});

export default connect(mapStateToProps, mapDispatchToProps)(AddGroup);
