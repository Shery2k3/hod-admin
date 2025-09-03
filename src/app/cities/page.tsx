"use client";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { useCities, useDeleteCity } from "@/hooks/useCities";
import { Table, Button, Space, Modal } from "antd";
import { useState } from "react";
import CityModal from "./componetns/CityModal";
import { City } from "@/types/api";
import CityDeleteModal from "./componetns/CityDeleteModal";

export default function Page() {
  const {
    data: cities,
    isLoading: isLoadingCities,
    error: citiesError,
  } = useCities();

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Code",
      dataIndex: "code",
      key: "code",
    },
    {
      title: "Actions",
      key: "actions",
      width: "150px",
      align: "center",
      render: (_: any, record: City) => (
        <Space>
          <CityModal isEdit={true} cityData={record} />
          <CityDeleteModal city={record} />
        </Space>
      ),
    },
  ];

  return (
    <FullPageLayout title="Cities">
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <CityModal />
      </div>
      <Table
        loading={isLoadingCities}
        dataSource={cities || []}
        columns={columns as any}
        pagination={false}
        scroll={{ x: "max-content" }}
        rowKey="_id"
      />
    </FullPageLayout>
  );
}
