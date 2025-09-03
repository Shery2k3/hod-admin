import { Button, Form, Input, Modal } from "antd";
import { useEffect, useState } from "react";
import { useCreateCity, useEditCity } from "@/hooks/useCities";
import { City } from "@/types/api";

const CityModal = ({
  isEdit = false,
  cityData,
}: {
  isEdit?: boolean;
  cityData?: City;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form] = Form.useForm();

  const createMutation = useCreateCity();
  const editMutation = useEditCity();

  const isPending = createMutation.isPending || editMutation.isPending;

  useEffect(() => {
    if (isOpen) {
      if (isEdit && cityData) {
        form.setFieldsValue({
          name: cityData.name,
          code: cityData.code,
        });
      } else {
        form.resetFields();
      }
    }
  }, [isOpen, isEdit, cityData, form]);

  const handleSubmit = async (values: { name: string; code: string }) => {
    try {
      if (isEdit && cityData) {
        await editMutation.mutateAsync({
          cityId: cityData._id,
          name: values.name,
          code: values.code,
        });
      } else {
        await createMutation.mutateAsync({
          name: values.name,
          code: values.code,
        });
      }
      setIsOpen(false);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <>
      {isEdit ? (
        <Button
          size="small"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          Edit
        </Button>
      ) : (
        <Button
          type="primary"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          Add New City
        </Button>
      )}
      <Modal
        open={isOpen}
        footer={null}
        onCancel={() => {
          setIsOpen(false);
        }}
        title={isEdit ? "Edit City" : "Add City"}
        centered
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="City Name"
            name="name"
            rules={[{ required: true, message: "Please enter a city name" }]}
          >
            <Input placeholder="Enter city name" />
          </Form.Item>
          <Form.Item
            label="City Code"
            name="code"
            rules={[{ required: true, message: "Please enter a city code" }]}
          >
            <Input placeholder="Enter city code" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={isPending} block>
              {isEdit ? "Update City" : "Create City"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CityModal;
