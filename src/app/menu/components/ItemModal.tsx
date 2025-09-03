import React, { useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  InputNumber,
  Upload,
  Button,
  message,
  Select,
  Col,
  Row,
  Card,
} from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import type { UploadFile, UploadProps } from "antd";
import { useCreateMenuItem, useEditMenuItem } from "@/hooks/useMenu";
import { IconCirclePlus } from "@tabler/icons-react";

const { TextArea } = Input;
const { Option } = Select;

interface ItemModalProps {
  isEdit?: boolean;
  item?: any;
  category?: string;
  categoryId?: string;
  cityId?: string;
  card?: boolean;
}

const ItemModal: React.FC<ItemModalProps> = ({
  isEdit = false,
  item,
  category,
  categoryId,
  cityId,
  card,
}) => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [hasNewImage, setHasNewImage] = useState(false);

  const createMutation = useCreateMenuItem();
  const editMutation = useEditMenuItem();

  const isLoading = createMutation.isPending || editMutation.isPending;

  useEffect(() => {
    if (isEdit && item && isModalOpen) {
      // Pre-populate form with existing item data
      form.setFieldsValue({
        title: item.title,
        description: item.description,
        price: item.old_price,
        discount_percentage: item.discount_percentage,
        category: item.category,
      });

      // Show existing image as preview but don't mark as new
      if (item.image) {
        setFileList([
          {
            uid: "-1",
            name: "current-image",
            status: "done",
            url: item.image,
          },
        ]);
      }
      setHasNewImage(false);
    }
  }, [isEdit, item, isModalOpen, form]);

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    form.resetFields();
    setFileList([]);
    setHasNewImage(false);
  };

  const handleUploadChange: UploadProps["onChange"] = ({
    fileList: newFileList,
  }) => {
    setFileList(newFileList);

    // Check if a new file was added
    const hasNewFile = newFileList.some((file) => file.originFileObj);
    setHasNewImage(hasNewFile);
  };

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files!");
      return false;
    }

    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error("Image must be smaller than 5MB!");
      return false;
    }

    return false; // Prevent automatic upload
  };

  const handleSubmit = async (values: any) => {
    try {
      const payload = {
        ...values,
      };

      if (isEdit) {
        // Only include image if user uploaded a new one
        if (hasNewImage) {
          const imageFile = fileList.find(
            (file) => file.originFileObj
          )?.originFileObj;
          payload.image = imageFile;
        }

        // Add IDs for edit
        payload.categoryId = categoryId;
        payload.itemId = item._id;
        await editMutation.mutateAsync(payload);
        message.success("Item updated successfully!");
      } else {
        // For create, image is required
        const imageFile =
          fileList.length > 0 ? fileList[0].originFileObj || fileList[0] : null;
        if (!imageFile) {
          message.error("Please upload an image");
          return;
        }

        payload.category = category;
        payload.image = imageFile;
        payload.city = cityId;
        await createMutation.mutateAsync(payload);
        message.success("Item created successfully!");
      }

      handleModalClose();
    } catch (error) {
      message.error(isEdit ? "Failed to update item" : "Failed to create item");
    }
  };

  const modalTitle = isEdit ? "Edit Menu Item" : "Create New Menu Item";
  const submitText = isEdit ? "Update Item" : "Create Item";

  return (
    <>
      {card ? (
        <div
          style={{
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 8,
            alignItems: "center",
            width: "270px",
            minHeight: "300px",
            height: "auto",
            background: "#1e1e1f",
            borderRadius: 8,
          }}
          onClick={handleModalOpen}
        >
          <IconCirclePlus size={48} stroke={1.5} />
          <div style={{ fontSize: 16, marginLeft: 8 }}>Add New Item</div>
        </div>
      ) : (
        <Button
          type={isEdit ? "default" : "primary"}
          onClick={handleModalOpen}
          style={{ width: isEdit ? "50%" : undefined }}
        >
          {isEdit ? "Edit" : "Add New Item"}
        </Button>
      )}

      <Modal
        title={modalTitle}
        open={isModalOpen}
        onCancel={handleModalClose}
        centered
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: "Please enter item title" }]}
          >
            <Input placeholder="Enter item title" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <TextArea
              rows={3}
              placeholder="Enter item description (optional)"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Price (Rs)"
                name="price"
                rules={[
                  { required: true, message: "Please enter price" },
                  {
                    type: "number",
                    min: 0,
                    message: "Price must be greater than 0",
                  },
                ]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  placeholder="Enter price"
                  min={0}
                  precision={2}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Discount (%)" name="discount_percentage">
                <InputNumber
                  style={{ width: "100%" }}
                  placeholder="Enter discount (%)"
                  min={0}
                  max={100}
                  precision={0}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Image"
            name="image"
            rules={[{ required: !isEdit, message: "Please upload an image" }]}
          >
            <Upload
              listType="picture-card"
              fileList={fileList}
              onChange={handleUploadChange}
              beforeUpload={beforeUpload}
              maxCount={1}
              accept="image/*"
            >
              {fileList.length < 1 && (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>Upload Image</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
            <div
              style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}
            >
              <Button onClick={handleModalClose}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={isLoading}>
                {submitText}
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ItemModal;
