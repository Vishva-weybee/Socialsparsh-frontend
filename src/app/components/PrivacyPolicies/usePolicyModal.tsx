import { useState } from "react";
import TermsAndCondition from "./TermsAndCondition";
import PrivacyPolicy from "./PrivacyPolicy";
import ChildSafetyPolicy from "./ChildSafetyPolicy";
import RefundPolicy from "./RefundPolicy";
import LegalPolicy from "./LegalPolicy";
import FairUsagePolicy from "./FairUsagePolicy";

export const policyData = {
    privacy: { title: "Privacy Policy" , label: "Privacy Policy" },
    terms: { title: "Terms and Conditions" , label: "Terms & Conditions" },
    legal: { title: "Legal Policy" , label: "Legal Policy"},
    FUP: { title: "Fair Usage Policy" , label: "Fair Usage Policy" },
    refund: { title: "Refund Policy" , label: "Refund Policy" },
    childSafety: { title: "Child Safety Standards Policy" , label: "Child Safety"},
};

const policyComponents = {
    terms: TermsAndCondition,
    privacy: PrivacyPolicy,
    childSafety: ChildSafetyPolicy,
    refund: RefundPolicy,
    legal: LegalPolicy,
    FUP: FairUsagePolicy,
  };

export type PolicyKey = keyof typeof policyData;

const usePolicyModal = () => {
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const PolicyComponent = activePolicy ? policyComponents[activePolicy] : null;
  const openPolicyModal = (policyKey: PolicyKey) => setActivePolicy(policyKey);
  const closePolicyModal = () => setActivePolicy(null);

  return {
    activePolicy, 
    openPolicyModal,
    closePolicyModal,
    policyTitle: activePolicy ? policyData[activePolicy].title : "",
    PolicyComponent
  };
};

export default usePolicyModal;
