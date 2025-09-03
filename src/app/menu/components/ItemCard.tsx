import { useDeleteMenuItem } from "@/hooks/useMenu";
import { Button, Card, Popconfirm, Tag, Typography } from "antd";
import ItemModal from "./ItemModal";

const { Title, Text } = Typography;

const ItemCard = ({ item, categoryId }: { item: any; categoryId: string }) => {
  const hasDiscount = item.discount_percentage > 0;

  const { mutate: deleteItem, isPending } = useDeleteMenuItem();

  const handleDelete = (itemId: string, categoryId: string) => {
    deleteItem({ categoryId, itemId });
  };

  return (
    <Card
      style={{ width: 270 }}
      variant="borderless"
      cover={
        <img
          alt={item.title}
          src={item.image || "https://via.placeholder.com/240"}
          style={{ height: 180, objectFit: "cover" }}
        />
      }
      size="small"
    >
      <div style={{ marginBottom: 8 }}>
        <Title level={5}>{item.title}</Title>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Text
          type="secondary"
          style={{ fontSize: "12px", display: "block", opacity: 0.65 }}
        >
          {item.description}
        </Text>
      </div>

      {hasDiscount ? (
        <>
          <Text delete style={{ marginRight: 8 }}>
            Rs {item.old_price}
          </Text>
          <Text strong type="success">
            Rs {item.price}
          </Text>
          <Tag color="red" style={{ marginLeft: 8 }}>
            -{item.discount_percentage}%
          </Tag>
        </>
      ) : (
        <Text strong>Rs {item.price}</Text>
      )}
      <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
        <ItemModal
          isEdit
          item={item}
          categoryId={categoryId}
        />
        <Popconfirm
          title="Are you sure you want to delete this item?"
          okText="Yes, Delete"
          cancelText="Cancel"
          okButtonProps={{ type: "primary" }}
          onConfirm={() => handleDelete(item._id, categoryId)}
        >
          <Button type="primary" style={{ width: "50%" }}>
            Delete
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default ItemCard;
