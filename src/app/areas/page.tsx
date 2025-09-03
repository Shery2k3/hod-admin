"use client";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { useCities } from "@/hooks/useCities";
import { Col, Row, Select } from "antd";
import { useEffect, useState } from "react";
import AreaModal from "./components/AreaModal";
import { useAreas } from "@/hooks/useAreas";
import AreaCard from "./components/AreaCard";

const Page = () => {
  const [currentCityId, setCurrentCityId] = useState<string | undefined>(
    undefined
  );

  const {
    data: cities,
    isLoading: isLoadingCities,
    error: citiesError,
  } = useCities();

  const {
    data: areas,
    isLoading: isLoadingAreas,
    error: areasError,
  } = useAreas(currentCityId);

  useEffect(() => {
    if (areas) {
      console.log("Fetched areas:", areas);
    }
  }, [areas]);

  useEffect(() => {
    if (cities && cities.length > 0) {
      setCurrentCityId(cities[0]._id);
    }
  }, [cities]);
  return (
    <FullPageLayout title="Areas">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "10px",
        }}
      >
        {currentCityId && <AreaModal cityId={currentCityId} />}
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

      {isLoadingAreas ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          Loading areas...
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {areas && areas.length > 0 ? (
            areas.map((area: any) => (
              <Col xs={24} sm={24} md={24} lg={24} xl={12} key={area._id}>
                <AreaCard area={area} cityId={currentCityId} />
              </Col>
            ))
          ) : (
            <div style={{ textAlign: "center", padding: "40px" }}>
              No areas found
            </div>
          )}
        </Row>
      )}
    </FullPageLayout>
  );
};

export default Page;
