import { useState } from "react";
import { ProfileModal } from "./ProfileModal";
import { SearchResults } from "./SearchResults";

interface SearchResultsWithModalProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onBackToSearch?: () => void;
  onExistingRequests?: () => void;
}

export default function SearchResultsWithModal(props: SearchResultsWithModalProps) {
  const [profileSurgeon, setProfileSurgeon] = useState<any>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleViewProfile = (surgeon: any) => {
    setProfileSurgeon({
      name: surgeon.name || "Harrison Bosco",
      title: surgeon.title || "Host Surgeon",
      image: surgeon.image || surgeon.doctorImage,
      productCategory: surgeon.productCategory || "Knee",
      siteDetails: surgeon.siteDetails || "ALLINA HEALTH FARIBAULT MEDICAL CENTER, FARIBAULT, MN"
    });
    setIsProfileModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsProfileModalOpen(false);
    setProfileSurgeon(null);
  };

  return (
    <>
      <SearchResults {...props} />
      
      {profileSurgeon && (
        <ProfileModal
          isOpen={isProfileModalOpen}
          onClose={handleCloseModal}
          surgeon={profileSurgeon}
        />
      )}
    </>
  );
}