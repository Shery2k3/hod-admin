"use client";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import BannerCard from "./components/BannerCard";
import { Input } from "antd";
import BannerModal from "./components/BannerModal";
import { useBanners } from "@/hooks/useBanners";
import { useEffect, useState, useMemo } from "react";
import { notFound } from "next/navigation";

const Page = () => {
  // redirect to 404 page until the apis are ready
  useEffect(() => {
    notFound();
  }, []);

  const {
    data: banners,
    isLoading: isLoadingBanners,
    error: bannersError,
  } = useBanners();

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (banners) {
      console.log("Fetched banners:", banners);
    }
  }, [banners]);

  // filter banners by title only
  const filteredBanners = useMemo(() => {
    // if (!banners) return [];
    // const lowerSearch = searchTerm.toLowerCase();

    // return banners.filter((banner: any) =>
    //   (banner.title || "").toLowerCase().includes(lowerSearch)
    // );

    return [];
  }, [banners, searchTerm]);

  return (
    <FullPageLayout title="Banners">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          width: "100%",
        }}
      >
        <Input
          placeholder="Search banners with title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <BannerModal />
      </div>
      {isLoadingBanners ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          Loading banners...
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          {filteredBanners.length > 0 ? (
            filteredBanners.map((banner: any) => (
              <BannerCard key={banner._id || banner.id} banner={banner} />
            ))
          ) : (
            <p>No banners found.</p>
          )}
        </div>
      )}
    </FullPageLayout>
  );
};

export default Page;
