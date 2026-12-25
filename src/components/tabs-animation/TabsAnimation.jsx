
import { BrowserTabs } from "./browser-tabs";
import { ReportsTab } from "./report-tabs";
import { GooglePage } from "./google-page";
import { LeftTabs } from "./left-tabs";
import { CodeEditor } from "./code-editor";

import { useScrollAnimationHook } from "./useScrollAnimationHook";

import "./TabsAnimation.css";
import "./gradient.css";

const TabsAnimation = () => {
  useScrollAnimationHook();

  return (
    <div className="code-editor-wrapper">
      <div className="gradient-1" />
      <div className="gradient-2" />
      <LeftTabs />
      <div className="code-section">
        <BrowserTabs />
        <CodeEditor />
        <GooglePage />
      </div>
      <ReportsTab />
    </div>
  );
};

export { TabsAnimation };
