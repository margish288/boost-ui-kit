"use client";

import React, { useState } from "react";
import classNames from "classnames";

export interface TabItem {
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultActive?: number;
  navClassName?: string;
  contentClassName?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultActive = 0,
  navClassName,
  contentClassName,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  return (
    <div>
      {/* Tab Navigation */}
      <ul className={classNames("nav nav-tabs", navClassName)}>
        {tabs.map((tab, idx) => (
          <li key={idx} className='nav-item'>
            <button
              className={classNames("nav-link", {
                active: idx === activeIndex,
              })}
              onClick={() => setActiveIndex(idx)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Tab Content */}
      <div className={classNames("tab-content", contentClassName)}>
        <div className='tab-pane fade show active'>
          {tabs[activeIndex]?.content}
        </div>
      </div>
    </div>
  );
};
