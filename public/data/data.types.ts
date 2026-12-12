export interface NavigationLink {
  pathname: string;
  labelKey: string;
}

/** Static / non-translatable doctor data stored in the constant */
export interface DoctorStatic {
  image: string;
  licenseNumber: string;
  yearsOfExperience: number;
  certifications: string[]; // image paths
  education: EducationStatic[];
}

/** The static part of an education entry (year + institution stay in English) */
export interface EducationStatic {
  institution: string;
  year: string;
}

/** Full doctor shape used in components — assembled from constant + i18n */
export interface Doctor extends DoctorStatic {
  name: string;
  specialty: string;
  bio: string;
}

export interface EducationItem extends EducationStatic {
  degree: string; // comes from i18n
}

export interface DoctorStats {
  cases: number;
  surgeries: number;
  branches: number;
  experience: number;
}

// 

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}
//

export interface ReviewItem {
  id: string;
  created_at: string;
  name: string;
  rating: number;
  message: string;
}