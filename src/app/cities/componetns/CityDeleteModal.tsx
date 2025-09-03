import { Button, Modal } from "antd";
import { useState } from "react";
import { City } from "@/types/api";
import { useDeleteCity } from "@/hooks/useCities";
import { IconExclamationCircleFilled } from "@tabler/icons-react";

const CityDeleteModal = ({ city }: { city: City }) => {
  const [isOpen, setIsOpen] = useState(false);

  const deleteMutation = useDeleteCity();

  const handleDelete = async (cityId: string) => {
    try {
      await deleteMutation.mutateAsync(cityId);
    } catch (error) {
      console.error("Error deleting city:", error);
    }
  };

  return (
    <>
      <Button
        type="primary"
        size="small"
        onClick={() => {
          setIsOpen(true);
        }}
      >
        Delete
      </Button>
      <Modal
        title={
          <span
            style={{
              display: "flex",
              alignItems: "center",
              color: "var(--accent)",
              gap: 8,
            }}
          >
            <IconExclamationCircleFilled />
            Delete City
          </span>
        }
        open={isOpen}
        onCancel={() => {
          setIsOpen(false);
        }}
        centered
        footer={null}
      >
        <p>
          Are you sure you want to delete <b>{city.name}</b>?
        </p>
        <p style={{ fontWeight: 500 }}>
          By deleting this city, all its branches, areas, and menus will also
          be permanently deleted. This action cannot be undone.
        </p>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 8,
            justifyContent: "flex-end",
          }}
        >
          <Button
            onClick={() => {
              setIsOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            type="primary"
            loading={deleteMutation.isPending}
            onClick={() => {
              handleDelete(city?._id);
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default CityDeleteModal;
