"use client";
import { Button, Card, Popconfirm } from "antd";
import { Trash2 } from "lucide-react";
import AreaModal from "./AreaModal";
import { useDeleteArea } from "@/hooks/useAreas";
import SubAreaDrawer from "./SubAreaDrawer";

const AreaCard = ({ area, cityId }: { area: any; cityId: any }) => {
  const deleteMutation = useDeleteArea();
  const hasChildren = area.children && area.children.length > 0;

  const handleDelete = async (areaId: string) => {
    try {
      await deleteMutation.mutateAsync(areaId);
    } catch (error) {
      console.error("Error deleting area:", error);
    }
  };

  const loading = deleteMutation.isPending;

  return (
    <Card
      variant="borderless"
      title={area.label}
      extra={
        !hasChildren && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Rs{area?.charges}
            </p>
          </div>
        )
      }
    >
      <span style={{ display: "flex", gap: 4 }}>
        <p>Branch: </p>
        <p style={{ textTransform: "capitalize" }}>{area?.branch}</p>
      </span>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        {hasChildren && <SubAreaDrawer areaData={area} cityId={cityId} />}
        <AreaModal isSubArea cityId={cityId} areaId={area._id} />
        <AreaModal isEdit areaData={area} cityId={cityId} />
        <Popconfirm
          title="Are you sure you want to delete this item?"
          okText="Yes, Delete"
          cancelText="Cancel"
          okButtonProps={{ type: "primary" }}
          onConfirm={() => handleDelete(area._id)}
        >
          <Button type="primary" loading={loading}>
            <Trash2 size={16} />
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default AreaCard;
