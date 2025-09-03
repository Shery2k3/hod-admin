"use client";
import {
  useCreateArea,
  useCreateSubArea,
  useUpdateArea,
  useUpdateSubArea,
} from "@/hooks/useAreas";
import { useBranches } from "@/hooks/useBranches";
import { Button, Form, Input, InputNumber, Modal, Select } from "antd";
import { PenIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const AreaModal = ({
  isEdit,
  isSubArea,
  areaData,
  areaId,
  cityId,
}: {
  isEdit?: boolean;
  isSubArea?: boolean;
  areaData?: any;
  areaId?: string;
  cityId: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form] = Form.useForm();

  const createMutation = useCreateArea();
  const updateMutation = useUpdateArea();
  const createSubAreaMutation = useCreateSubArea();
  const updateSubAreaMutation = useUpdateSubArea();

  const {
    data: branches,
    isLoading: isLoadingBranches,
    error: branchesError,
  } = useBranches();

  const filteredBranches = useMemo(() => {
    if (!branches || !cityId) return [];
    return branches.filter((b: any) => b.city === cityId);
  }, [branches, cityId]);

  useEffect(() => {
    if (isEdit && areaData) {
      form.setFieldsValue({
        value: areaData.value,
        charges: areaData.charges,
        branch: areaData.branch,
      });
    }
  }, [isEdit, areaData, form, isOpen]);

  useEffect(() => {
    if (
      createMutation.isSuccess ||
      updateMutation.isSuccess ||
      updateSubAreaMutation.isSuccess ||
      createSubAreaMutation.isSuccess
    ) {
      setIsOpen(false);
      form.resetFields();
    }
  }, [
    createMutation.isSuccess,
    updateMutation.isSuccess,
    updateSubAreaMutation.isSuccess,
    createSubAreaMutation.isSuccess,
    form,
  ]);

  const handleFinish = (values: any) => {
    if (isEdit && !isSubArea && areaData) {
      console.log(areaData);
      updateMutation.mutate({ areaId: areaData._id, ...values });
    } else if (isEdit && isSubArea) {
      console.log("hua to edit hai");
      updateSubAreaMutation.mutate({
        areaId: areaId,
        subAreaId: areaData._id,
        ...values,
      });
    } else if (isSubArea) {
      createSubAreaMutation.mutate({ areaId: areaId, ...values });
    } else {
      createMutation.mutate(values);
    }
  };

  return (
    <>
      {isEdit ? (
        <Button type="dashed" onClick={() => setIsOpen(true)}>
          <PenIcon size={16} />
        </Button>
      ) : isSubArea ? (
        <Button onClick={() => setIsOpen(true)}>Add Sub Area</Button>
      ) : (
        <Button size="large" type="primary" onClick={() => setIsOpen(true)}>
          Add Area
        </Button>
      )}

      <Modal
        open={isOpen}
        footer={null}
        onCancel={() => {
          setIsOpen(false);
          form.resetFields();
        }}
        title={isEdit ? "Edit Area" : "Add Area"}
        centered
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{
            value: "",
            charges: 0,
            branch: undefined,
          }}
        >
          <Form.Item
            name="value"
            label="Area Name"
            rules={[{ required: true, message: "Please enter area name" }]}
          >
            <Input placeholder="Enter area name" />
          </Form.Item>

          <Form.Item
            name="charges"
            label="Charges"
            rules={[{ required: true, message: "Please enter charges" }]}
          >
            <InputNumber
              placeholder="Enter charges"
              style={{ width: "100%" }}
              min={0}
            />
          </Form.Item>

          <Form.Item
            name="branch"
            label="Branch"
            rules={[{ required: true, message: "Please select a branch" }]}
          >
            <Select
              placeholder="Select a branch"
              loading={isLoadingBranches}
              options={filteredBranches.map((b: any) => ({
                label: b.branch,
                value: b.branch, // 👈 sending branch name (as you asked)
              }))}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={
                createMutation.isPending ||
                updateMutation.isPending ||
                createSubAreaMutation.isPending ||
                updateSubAreaMutation.isPending
              }
              block
            >
              {isEdit ? "Update Area" : "Create Area"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default AreaModal;
