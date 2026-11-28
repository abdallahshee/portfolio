export interface ProjectCaseStudy {
  businessChallenge: string
  solution: string
  businessValue: string[]
  myContribution: string[]
}

export interface Project {
  // Your existing project properties
  id: string
  title: string
  slug: string
  description: string

  caseStudy: ProjectCaseStudy
}