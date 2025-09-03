import { Button, Modal, Form, Input, TimePicker, Row, Col } from "antd";
import { useState, useEffect } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { useCreateBranch, useUpdateBranch } from "@/hooks/useBranches";

dayjs.extend(utc);

const BranchModal = ({
  isEdit,
  branchData,
  cityId,
}: {
  isEdit?: boolean;
  branchData?: any;
  cityId?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form] = Form.useForm();

  const createMutation = useCreateBranch();
  const updateMutation = useUpdateBranch();

  useEffect(() => {
    if (createMutation.isSuccess || updateMutation.isSuccess) {
      setIsOpen(false);
      form.resetFields();
    }
  }, [createMutation.isSuccess, updateMutation.isSuccess, form]);

  const handleSubmit = (values: any) => {
    const basePayload = {
      branch: values.branch,
      email: values.email,
      openingTime: values.openingTime
        ? dayjs(values.openingTime).utc().toISOString()
        : null,
      closingTime: values.closingTime
        ? dayjs(values.closingTime).utc().toISOString()
        : null,
    };

    if (isEdit) {
      const payload = {
        ...basePayload,
        branchName: branchData.branch,
        city: cityId,
      };
      updateMutation.mutate(payload);
    } else {
      const payload = {
        ...basePayload,
        city: cityId,
      };
      createMutation.mutate(payload);
    }
  };

  return (
    <>
      {isEdit ? (
        <Button size="small" onClick={() => setIsOpen(true)}>
          Edit
        </Button>
      ) : (
        <Button type="primary" size="large" onClick={() => setIsOpen(true)}>
          Add New Branch
        </Button>
      )}
      <Modal
        open={isOpen}
        footer={null}
        onCancel={() => {
          setIsOpen(false);
          form.resetFields();
        }}
        title={isEdit ? "Edit Branch" : "Add Branch"}
        centered
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleSubmit}
          initialValues={
            isEdit && branchData
              ? {
                  branch: branchData.branch,
                  email: branchData.email,
                  openingTime: branchData.openingTime
                    ? dayjs(branchData.openingTime)
                    : null,
                  closingTime: branchData.closingTime
                    ? dayjs(branchData.closingTime)
                    : null,
                }
              : {}
          }
        >
          <Form.Item
            label="Branch"
            name="branch"
            rules={[{ required: true, message: "Please enter branch name" }]}
          >
            <Input placeholder="Enter branch name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="Enter branch email" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Opening Time"
                name="openingTime"
                rules={[
                  { required: true, message: "Please select opening time" },
                ]}
              >
                <TimePicker
                  use12Hours
                  format="hh:mm A"
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Closing Time"
                name="closingTime"
                rules={[
                  { required: true, message: "Please select closing time" },
                ]}
              >
                <TimePicker
                  use12Hours
                  format="hh:mm A"
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item style={{ marginTop: 12 }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={createMutation.isPending || updateMutation.isPending}
            >
              {isEdit ? "Update Branch" : "Add Branch"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default BranchModal;
