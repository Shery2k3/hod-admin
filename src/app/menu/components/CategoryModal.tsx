import { useCreateCategory } from "@/hooks/useMenu";
import { Button, Modal, Form, Input } from "antd";
import { useState } from "react";

const CategoryModal = ({ cityId }: { cityId: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate, isPending } = useCreateCategory();
  const [form] = Form.useForm();

  const handleSubmit = (values: { category: string }) => {
    mutate(
      { city: cityId, category: values.category },
      {
        onSuccess: () => {
          form.resetFields();
          setIsOpen(false);
        },
      }
    );
  };

  return (
    <>
      <Button type="primary" size="large" onClick={() => setIsOpen(true)}>
        Add Category
      </Button>

      <Modal
        open={isOpen}
        footer={null}
        onCancel={() => setIsOpen(false)}
        title="Add Category"
        centered
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Category Name"
            name="category"
            rules={[{ required: true, message: "Please enter a category name" }]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={isPending}
              block
            >
              Create Category
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CategoryModal;
