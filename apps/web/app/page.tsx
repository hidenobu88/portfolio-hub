import { ProfileHeader } from "@/components/ProfileHeader";
import { FilterableGallery } from "@/components/FilterableGallery";
import { VideoGallery } from "@/components/VideoGallery";
import { getAllTechTags, getProfile, getPublishedProjects, getPublishedVideos } from "@/lib/data";
import { getStatusMap } from "@/lib/status";

export default function HomePage() {
  const profile = getProfile();
  const projects = getPublishedProjects();
  const tags = getAllTechTags(projects);
  const statusMap = getStatusMap();
  const videos = getPublishedVideos();

  return (
    <main>
      <ProfileHeader profile={profile} />
      <div className="mx-auto max-w-5xl px-4 pb-20">
        <FilterableGallery projects={projects} tags={tags} statusMap={statusMap} />
        <VideoGallery videos={videos} />
      </div>
    </main>
  );
}
