
import DoctorAvatar from '../../_components/doctor-profile/_components/doctor-avatar';
import DoctorBio from '../../_components/doctor-profile/_components/doctor-bio';
import DoctorStatsGrid from '../../_components/doctor-profile/_components/doctor-stats';
import DoctorEducation from '../../_components/doctor-profile/_components/doctor-education';
import DoctorCertifications from '../../_components/doctor-profile/_components/doctor-certifications';
import { EducationItem } from '../../../../../../public/data/data.types';
import { data } from '../../../../../../public/data/data';

interface DoctorPageContentProps {
  name: string;
  specialty: string;
  bio: string;
  licenseLabel: string;
  experienceLabel: string;
  education: EducationItem[];
  educationTitle: string;
  certificationsTitle: string;
  statsLabels: {
    cases: string;
    surgeries: string;
    branches: string;
    experience: string;
  };
}

export default function DoctorPageContent({
  name,
  specialty,
  bio,
  licenseLabel,
  experienceLabel,
  education,
  educationTitle,
  certificationsTitle,
  statsLabels,
}: DoctorPageContentProps) {
  const { doctor_profile, doctor_stats } = data.doctor

  return (
    <div className="container mx-auto px-4 xl:px-20 py-16 sm:py-20 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* LEFT */}
        <div className="flex flex-col items-center lg:items-start gap-8 lg:sticky lg:top-24">
          <DoctorAvatar image={doctor_profile.image} name={name} />
          <DoctorStatsGrid
            stats={doctor_stats}
            casesLabel={statsLabels.cases}
            surgeriesLabel={statsLabels.surgeries}
            branchesLabel={statsLabels.branches}
            experienceLabel={statsLabels.experience}
          />
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-10">
          <DoctorBio
            name={name}
            specialty={specialty}
            bio={bio}
            licenseNumber={doctor_profile.licenseNumber}
            yearsOfExperience={doctor_profile.yearsOfExperience}
            licenseLabel={licenseLabel}
            experienceLabel={experienceLabel}
          />

          <DoctorEducation education={education} title={educationTitle} />

          <DoctorCertifications
            certifications={doctor_profile.certifications}
            title={certificationsTitle}
          />
        </div>
      </div>
    </div>
  );
}
