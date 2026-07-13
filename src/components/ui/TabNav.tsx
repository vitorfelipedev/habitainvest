import React from 'react';
import { TABS } from '../../types/tabs';
import { NavLink } from 'react-router-dom';

const TabNav = () => {
  return (
    <nav className="grid grid-cols-1 text-center md:grid-cols-3 mb-8">
      {TABS.map((aba) => (
        <NavLink
          key={aba.id}
          to={`/${aba.id}`}
          className={({ isActive }) =>
            `p-4 font-semibold inline-block transition-colors duration-500 first:rounded-t-2xl last:rounded-b-2xl md:first:rounded-tl-2xl md:first:rounded-bl-2xl md:first:rounded-tr-none md:last:rounded-tr-2xl md:last:rounded-br-2xl md:last:rounded-bl-none not-first:border-t-4 md:not-first:border-0 not-first:border-t-surface-900  md:not-first:border-l-4 md:not-first:border-l-surface-900 ${
              isActive
                ? 'bg-brand-500 text-brand-50'
                : 'bg-surface-700 text-brand-500 hover:bg-surface-700/60'
            }`
          }
        >
          {aba.label}
        </NavLink>
      ))}
    </nav>
  );
};

export default TabNav;
