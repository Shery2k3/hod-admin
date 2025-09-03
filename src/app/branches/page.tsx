"use client";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { useBranches } from "@/hooks/useBranches";
import { useCities } from "@/hooks/useCities";
import { Button, Select, Space, Table } from "antd";
import { useEffect, useState, useMemo } from "react";
import dayjs from "dayjs";
import BranchDeleteModal from "./components/BranchDeleteModal";
import BranchModal from "./components/BranchModal";

export default function Page() {
  const [currentCityId, setCurrentCityId] = useState<string | undefined>(
    undefined
  );

  const {
    data: cities,
    isLoading: isLoadingCities,
    error: citiesError,
  } = useCities();

  const {
    data: branches,
    isLoading: isLoadingBranches,
    error: branchesError,
  } = useBranches();

  useEffect(() => {
    if (branches && branches.length > 0) {
      console.log("Branches data loaded:", branches);
    }
  }, [branches]);

  useEffect(() => {
    if (cities && cities.length > 0) {
      setCurrentCityId(cities[0]._id);
    }
  }, [cities]);

  // filter branches by selected city
  const filteredBranches = useMemo(() => {
    if (!branches || !currentCityId) return [];
    return branches.filter((b: any) => b.city === currentCityId);
  }, [branches, currentCityId]);

  const columns = [
    {
      title: "Branch",
      dataIndex: "branch",
      key: "branch",
    },
    {
      title: "Opening Time",
      dataIndex: "openingTime",
      key: "openingTime",
      render: (time: string) => dayjs(time).format("hh:mm A"),
    },
    {
      title: "Closing Time",
      dataIndex: "closingTime",
      key: "closingTime",
      render: (time: string) => dayjs(time).format("hh:mm A"),
    },
    {
      title: "Actions",
      key: "actions",
      width: "150px",
      align: "center",
      render: (_: any, record: any) => (
        <Space>
          <BranchModal isEdit branchData={record} />
          <BranchDeleteModal branch={record} />
        </Space>
      ),
    },
  ];

  return (
    <FullPageLayout title="Branches">
      {/* City Select */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "10px",
        }}
      >
        {currentCityId && <BranchModal cityId={currentCityId} />}
        <Select
          style={{ width: 240 }}
          placeholder={isLoadingCities ? "Loading cities..." : "Select a city"}
          loading={isLoadingCities}
          value={currentCityId}
          onChange={setCurrentCityId}
          options={
            cities?.map((city: any) => ({
              label: city.name.charAt(0).toUpperCase() + city.name.slice(1),
              value: city._id,
            })) || []
          }
          size="large"
        />
      </div>

      {/* Branches Table */}
      <Table
        loading={isLoadingBranches}
        dataSource={filteredBranches}
        columns={columns as any}
        rowKey="_id"
        pagination={false}
        scroll={{ x: "max-content" }}
      />
    </FullPageLayout>
  );
}
