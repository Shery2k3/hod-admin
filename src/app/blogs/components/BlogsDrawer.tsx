import { useCreateBlog, useUpdateBlog } from "@/hooks/useBlogs";
import { Button, Drawer, Form, Input, Upload, message } from "antd";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import "react-quill-new/dist/quill.snow.css";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const BlogsDrawer = ({ isEdit, blog }: { isEdit?: boolean; blog?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form] = Form.useForm();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");

  const createMutation = useCreateBlog();
  const updateMutation = useUpdateBlog();

  useEffect(() => {
    if (createMutation.isSuccess || updateMutation.isSuccess) {
      setIsOpen(false);
      form.resetFields();
      setImageFile(null);
      setImagePreview("");
    }
  }, [createMutation.isSuccess, updateMutation.isSuccess, form]);

  useEffect(() => {
    if (isEdit && blog && isOpen) {
      form.setFieldsValue({
        title: blog.title,
        content: blog.content,
      });
      setImagePreview(blog.image || "");
    }
  }, [isEdit, blog, isOpen, form]);

  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("content", values.content);

      if (imageFile) {
        formData.append("image", imageFile);
      } else if (isEdit && blog?.image && !imageFile) {
        // Keep existing image if no new image is selected during edit
        formData.append("image", blog.image);
      }

      if (isEdit && blog) {
        formData.append("_id", blog._id);
        await updateMutation.mutateAsync(formData);
        message.success("Blog updated successfully!");
      } else {
        await createMutation.mutateAsync(formData);
        message.success("Blog created successfully!");
      }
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

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      ["link", "image"],
      ["clean"],
    ],
  };

  const quillFormats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "blockquote",
    "code-block",
    "link",
    "image",
  ];

  return (
    <>
      {isEdit ? (
        <Button
          size="small"
          onClick={() => {
            setIsOpen(true);
          }}
          style={{ width: "50%" }}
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
          Create Blog
        </Button>
      )}
      <Drawer
        title={isEdit ? "Edit Blog" : "Create New Blog"}
        open={isOpen}
        width={750}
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
              loading={createMutation.isPending || updateMutation.isPending}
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
          <Form.Item label="Blog Image">
            <Upload {...uploadProps} maxCount={1}>
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
            {imagePreview && (
              <div style={{ marginTop: 8 }}>
                <img
                  src={imagePreview}
                  alt="Blog preview"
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
            label="Blog Title"
            rules={[
              { required: true, message: "Please enter blog title!" },
              { min: 3, message: "Title must be at least 3 characters long!" },
            ]}
          >
            <Input placeholder="Enter blog title..." size="large" />
          </Form.Item>

          <Form.Item
            name="content"
            label="Blog Content"
            rules={[{ required: true, message: "Please enter blog content!" }]}
          >
            <ReactQuill
              theme="snow"
              modules={quillModules}
              formats={quillFormats}
              placeholder="Write your blog content here..."
              style={{ height: "300px", marginBottom: "50px" }}
            />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  );
};

export default BlogsDrawer;
