import { Button, Drawer, Form, Input, Upload, message } from "antd";
import { useEffect, useState } from "react";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import { useCreateBanner, useUpdateBanner } from "@/hooks/useBanners";

const BannerModal = ({ isEdit, Banner }: { isEdit?: boolean; Banner?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form] = Form.useForm();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");

  const createMutation = useCreateBanner();
  const updateMutation = useUpdateBanner();

  const isLoading = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (isEdit && Banner && isOpen) {
      form.setFieldsValue({
        title: Banner.title,
      });
      setImagePreview(Banner.image || "");
    }
  }, [isEdit, Banner, isOpen, form]);

  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (isEdit && Banner?._id) {
        formData.append("_id", Banner._id);
        await updateMutation.mutateAsync(formData);
        message.success("Banner updated successfully!");
      } else {
        await createMutation.mutateAsync(formData);
        message.success("Banner created successfully!");
      }
      
      setIsOpen(false);
      form.resetFields();
      setImageFile(null);
      setImagePreview("");
    } catch (error) {
      message.error("Something went wrong!");
    }
  };

  const handleImageChange = (file: File) => {
    setImageFile(file);

    // Create preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    return false; // Prevent upload
  };

  const uploadProps: UploadProps = {
    name: "file",
    multiple: false,
    maxCount: 1,
    beforeUpload: (file) => {
      const isJpgOrPng =
        file.type === "image/jpeg" || file.type === "image/png";
      if (!isJpgOrPng) {
        message.error("You can only upload JPG/PNG file!");
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error("Image must smaller than 2MB!");
        return false;
      }

      return handleImageChange(file);
    },
    onRemove: () => {
      setImageFile(null);
      setImagePreview("");
    },
    fileList: [],
  };

  return (
    <>
      {isEdit ? (
        <Button size="small" onClick={() => setIsOpen(true)}>
          Edit
        </Button>
      ) : (
        <Button type="primary" onClick={() => setIsOpen(true)}>
          Add Banner
        </Button>
      )}
      <Drawer
        title={isEdit ? "Edit Banner" : "Add Banner"}
        open={isOpen}
        width={600}
        onClose={() => {
          setIsOpen(false);
          form.resetFields();
          setImageFile(null);
          setImagePreview("");
        }}
        footer={
          <div style={{ textAlign: "right" }}>
            <Button
              onClick={() => {
                setIsOpen(false);
                form.resetFields();
                setImageFile(null);
                setImagePreview("");
              }}
              style={{ marginRight: 8 }}
            >
              Cancel
            </Button>
            <Button
              type="primary"
              onClick={() => form.submit()}
              loading={isLoading}
            >
              {isEdit ? "Update" : "Create"}
            </Button>
          </div>
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item label="Banner Image">
            <Upload {...uploadProps} maxCount={1}>
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
            {imagePreview && (
              <div style={{ marginTop: 8 }}>
                <img
                  src={imagePreview}
                  alt="Banner preview"
                  style={{
                    maxWidth: "200px",
                    maxHeight: "150px",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
              </div>
            )}
          </Form.Item>

          <Form.Item
            name="title"
            label="Banner Title"
            rules={[
              { required: true, message: "Please enter banner title!" },
              { min: 3, message: "Title must be at least 3 characters long!" },
            ]}
          >
            <Input placeholder="Enter banner title..." size="large" />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  );
};

export default BannerModal;
