import { Button, Modal } from "antd";
import { useState } from "react";
import { IconExclamationCircleFilled } from "@tabler/icons-react";
import { useDeleteBranch } from "@/hooks/useBranches";

const BranchDeleteModal = ({ branch }: { branch: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  const deleteMutation = useDeleteBranch();

  const handleDelete = async (branchId: string) => {
    try {
      await deleteMutation.mutateAsync(branchId);
    } catch (error) {
      console.error("Error deleting branch:", error);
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
            Delete Bracnh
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
          Are you sure you want to delete <b>{branch?.branch || "this branch"}</b>?
        </p>
        <p style={{ fontWeight: 500 }}>
          By deleting this branch, all its areas will also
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
              handleDelete(branch?.branch);
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default BranchDeleteModal;
