"use client";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { useCities } from "@/hooks/useCities";
import { useEffect, useState } from "react";
import { Select, Tabs } from "antd";
import CategoryModal from "./components/CategoryModal";
import { useMenu } from "@/hooks/useMenu";
import ItemCard from "./components/ItemCard";
import ItemModal from "./components/ItemModal";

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
    data: menuData,
    isLoading: isLoadingMenu,
    error: errorMenu,
  } = useMenu(currentCityId);

  useEffect(() => {
    if (cities && cities.length > 0) {
      setCurrentCityId(cities[0]._id);
    }
  }, [cities]);

  // Create tabs items for Ant Design Tabs component
  const tabItems = menuData?.map((category: any) => ({
    key: category._id,
    label: category.category,
    children: (
      <div style={{ padding: "16px 0" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          {category.items &&
            category.items.length > 0 &&
            category.items.map((item: any) => (
              <ItemCard key={item._id} item={item} categoryId={category._id} />
            ))}
          <ItemModal
            categoryId={category._id}
            category={category.category}
            cityId={currentCityId}
            card
          />
        </div>
      </div>
    ),
  }));

  return (
    <FullPageLayout title="Menu">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "10px",
          marginBottom: 24,
        }}
      >
        {currentCityId && <CategoryModal cityId={currentCityId} />}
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

      {/* Menu Tabs */}
      {isLoadingMenu ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          Loading menu...
        </div>
      ) : errorMenu ? (
        <div style={{ textAlign: "center", padding: "40px", color: "red" }}>
          Error loading menu data
        </div>
      ) : menuData && menuData.length > 0 ? (
        <Tabs
          defaultActiveKey={menuData[0]?._id}
          type="card"
          size="large"
          items={tabItems}
        />
      ) : (
        <div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
          No menu data available
        </div>
      )}
    </FullPageLayout>
  );
}
