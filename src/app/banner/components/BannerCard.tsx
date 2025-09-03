import { Button, Card, Image, Popconfirm } from "antd";
import BannerModal from "./BannerModal";
import { useDeleteBanner } from "@/hooks/useBanners";

const BannerCard = ({ banner }: { banner: any }) => {
  const deleteMutation = useDeleteBanner();

  const handleDelete = async (bannerId: string) => {
    try {
      await deleteMutation.mutateAsync(bannerId);
    } catch (error) {
      console.error("Error deleting banner:", error);
    }
  };
  return (
    <Card
      variant="borderless"
      cover={
        <Image
          src={banner?.image}
          alt={banner?.title}
          preview={{ mask: "Click to Preview" }}
          style={{ objectFit: "cover", height: 200 }}
        />
      }
    >
      <Card.Meta title={banner?.title} />
      <div
        style={{
          marginTop: 16,
          display: "flex",
          justifyContent: "flex-end",
          gap: 8,
        }}
      >
        <BannerModal isEdit={true} Banner={banner} />
        <Popconfirm
          title="Are you sure you want to delete this banner?"
          okText="Yes, Delete"
          cancelText="Cancel"
          okButtonProps={{ type: "primary" }}
          onConfirm={() => handleDelete(banner._id)}
        >
          <Button type="primary" size="small" onClick={() => {}}>
            Delete
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default BannerCard;
