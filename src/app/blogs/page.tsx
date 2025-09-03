"use client";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { useBlogs } from "@/hooks/useBlogs";
import { Input } from "antd";
import BlogsCard from "./components/BlogsCard";
import BlogsDrawer from "./components/BlogsDrawer";
import { useEffect, useState, useMemo } from "react";

const { Search } = Input;

export default function Page() {
  const {
    data: blogs,
    isLoading: isLoadingBlogs,
    error: blogsError,
  } = useBlogs();

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (blogs) {
      console.log("Fetched blogs:", blogs);
    }
  }, [blogs]);

  // filter blogs by title only
  const filteredBlogs = useMemo(() => {
    if (!blogs) return [];
    const lowerSearch = searchTerm.toLowerCase();

    return (
      blogs &&
      blogs?.length > 0 &&
      blogs.filter((blog: any) =>
        (blog.title || "").toLowerCase().includes(lowerSearch)
      )
    );
  }, [blogs, searchTerm]);

  return (
    <FullPageLayout title="Blogs">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          width: "100%",
        }}
      >
        <Input
          placeholder="Search blogs with title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <BlogsDrawer />
      </div>
      {isLoadingBlogs ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          Loading blogs...
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog: any) => (
              <BlogsCard key={blog._id || blog.id} blog={blog} />
            ))
          ) : (
            <p>No blogs found.</p>
          )}
        </div>
      )}
    </FullPageLayout>
  );
}
