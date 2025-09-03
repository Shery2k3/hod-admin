import ItemModal from "@/app/menu/components/ItemModal";
import { useDeleteBlog } from "@/hooks/useBlogs";
import { Button, Card, Popconfirm } from "antd";
import BlogsDrawer from "./BlogsDrawer";

const BlogsCard = ({ blog }: { blog: any }) => {
  const deleteMutation = useDeleteBlog();

  const handleDelete = async (blogId: string) => {
    try {
      await deleteMutation.mutateAsync(blogId);
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };
  return (
    <Card
      style={{ width: 280 }}
      variant="borderless"
      cover={
        <img
          alt={blog.title}
          src={blog.image || "https://via.placeholder.com/240"}
          style={{ height: 180, objectFit: "cover" }}
        />
      }
      size="small"
    >
      <p className="line-clamp-2">{blog.title}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
        <BlogsDrawer isEdit={true} blog={blog} />
        <Popconfirm
          title="Are you sure you want to delete this item?"
          okText="Yes, Delete"
          cancelText="Cancel"
          okButtonProps={{ type: "primary" }}
          onConfirm={() => handleDelete(blog._id)}
        >
          <Button type="primary" size="small" style={{ width: "50%" }}>
            Delete
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default BlogsCard;
