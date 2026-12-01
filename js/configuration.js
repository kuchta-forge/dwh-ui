export const organizationUrl = "https://github.com/kuchta-forge";

export const navigation = [
  { icon: "overview", label: "Overview", href: "#overview" },
  {
    icon: "deployment",
    label: "Deployment",
    href: "#deployment",
    title: "Infrastructure Deployment",
    description: "Select target environments and preview a configuration validation or deployment plan.",
  },
  {
    icon: "blocks",
    label: "Building Blocks",
    href: `${organizationUrl}/dwh-building-blocks`,
    title: "Building Blocks",
    description: "Explore reusable infrastructure modules for AWS and Azure.",
  },
  {
    icon: "approvals",
    label: "Approvals",
    href: `${organizationUrl}/dwh-approvals/pulls`,
    title: "Deployment Approvals",
    description: "Review deployment approval requests in GitHub pull requests.",
  },
  {
    icon: "security",
    label: "Security",
    href: `${organizationUrl}/dwh-security-audits`,
    title: "Security Assessments",
    description: "Browse the security audit repository and published assessment reports.",
  },
  {
    icon: "documentation",
    label: "Documentation",
    href: `${organizationUrl}/dwh-docs`,
    title: "Documentation",
    description: "Find platform guides and reference material.",
  },
];

export const markets = [
  { code: "cz", name: "Czech Republic" },
  { code: "sk", name: "Slovakia" },
  { code: "hu", name: "Hungary" },
  { code: "bg", name: "Bulgaria" },
];

export const environments = ["dev", "test"];
export const workflowRef = "main";
