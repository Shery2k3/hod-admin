import { Button, Drawer, Popconfirm } from "antd";
import { useState } from "react";
import AreaModal from "./AreaModal";
import { useSubDeleteArea } from "@/hooks/useAreas";
import { Trash2 } from "lucide-react";

const SubAreaDrawer = ({
  areaData,
  cityId,
}: {
  areaData: any;
  cityId: any;
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const deleteMutation = useSubDeleteArea();

  const handleDelete = async (areaId: string, subAreaId: string) => {
    try {
      await deleteMutation.mutateAsync({ areaId, subAreaId });
    } catch (error) {
      console.error("Error deleting area:", error);
    }
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>View Sub Areas</Button>
      <Drawer
        title={`${areaData?.label || "Main Area"}'s Sub Areas`}
        open={isOpen}
        width={750}
        onClose={() => {
          setIsOpen(false);
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {areaData?.children &&
            areaData?.children?.map((subArea: any) => (
              <div
                style={{
                  padding: 12,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "auto",
                  background: "#252525ff",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.67)",
                  borderRadius: 8,
                }}
                key={subArea?._id}
              >
                <div>
                  <p>Branch: {subArea?.label || "area name"}</p>
                  <p style={{ marginBottom: 0 }}>
                    Delivery: Rs.{subArea?.charges || "area charges"}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <AreaModal
                    isEdit
                    isSubArea
                    areaData={subArea}
                    areaId={areaData._id}
                    cityId={cityId}
                  />
                  <Popconfirm
                    title="Are you sure you want to delete this item?"
                    okText="Yes, Delete"
                    cancelText="Cancel"
                    okButtonProps={{ type: "primary" }}
                    onConfirm={() => handleDelete(areaData._id, subArea._id)}
                  >
                    <Button type="primary" loading={deleteMutation.isPending}>
                      <Trash2 size={16} />
                    </Button>
                  </Popconfirm>
                </div>
              </div>
            ))}
        </div>
      </Drawer>
    </>
  );
};

export default SubAreaDrawer;
