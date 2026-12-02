import React, {
  useContext, useEffect, useMemo, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import { useHistory } from 'react-router-dom';
import AppContext from '../AppContext';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import Icon from './ui/Icon';

const SECTION_ICONS = {
  Home: 'home',
  About: 'user',
  Skills: 'layers',
  Experience: 'briefcase',
  Projects: 'folder',
  Education: 'graduation',
};

const SOCIAL = {
  linkedin: { label: 'LinkedIn', icon: 'link' },
  whatsapp: { label: 'WhatsApp / Call', icon: 'phone' },
  email: { label: 'Send an email', icon: 'mail' },
  github: { label: 'GitHub', icon: 'link' },
};

const isTypingTarget = (el) => el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));

const openExternal = (href) => {
  if (/^(mailto|tel):/.test(href)) window.location.href = href;
  else window.open(href, '_blank', 'noopener,noreferrer');
};

function CommandPalette({ open, onOpen, onClose }) {
  const history = useHistory();
  const { darkMode } = useContext(AppContext);
  const navbar = useFetch(endpoints.navbar);
  const projects = useFetch(endpoints.projects);
  const social = useFetch(endpoints.social);

  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState('');
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocusRef = useRef(null);

  // Global shortcuts: Ctrl/⌘+K toggles, "/" opens when not typing.
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) onClose(); else onOpen();
      } else if (event.key === '/' && !open && !isTypingTarget(event.target)) {
        event.preventDefault();
        onOpen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpen, onClose]);

  // Reset, focus the input and lock page scroll while open.
  useEffect(() => {
    if (!open) return undefined;
    returnFocusRef.current = document.activeElement;
    setQuery('');
    setActive(0);
    setNotice('');
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = overflow;
      returnFocusRef.current?.focus?.();
    };
  }, [open]);

  const items = useMemo(() => {
    const list = [];
    (navbar?.sections || []).forEach((section) => {
      if (section.type === 'link') {
        list.push({
          id: `link-${section.title}`,
          group: 'Links',
          label: section.title,
          hint: 'Opens in new tab',
          icon: 'file',
          run: () => openExternal(section.href),
        });
      } else {
        list.push({
          id: `nav-${section.href}`,
          group: 'Navigate',
          label: section.title,
          hint: section.href === '/' ? '~/' : `~${section.href}`,
          icon: SECTION_ICONS[section.title] || 'arrowRight',
          run: () => history.push(section.href),
        });
      }
    });
    (projects?.projects || []).forEach((project) => {
      const live = project.links?.[0];
      list.push({
        id: `project-${project.title}`,
        group: 'Projects',
        label: project.title,
        hint: live ? 'Open live site' : 'View details',
        icon: live ? 'arrowUpRight' : 'folder',
        run: () => (live ? openExternal(live.href) : history.push('/projects')),
      });
    });
    (social?.social || []).forEach((entry) => {
      const meta = SOCIAL[entry.network] || { label: entry.network, icon: 'link' };
      list.push({
        id: `social-${entry.network}`,
        group: 'Contact',
        label: meta.label,
        hint: entry.href.replace(/^(mailto:|tel:|https?:\/\/(www\.)?)/, ''),
        icon: meta.icon,
        run: () => openExternal(entry.href),
      });
    });
    const email = social?.social?.find((entry) => entry.network === 'email');
    if (email && navigator.clipboard) {
      list.push({
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: 'Clipboard',
        icon: 'copy',
        run: () => navigator.clipboard.writeText(email.href.replace(/^mailto:/, ''))
          .then(() => 'Email copied to clipboard'),
      });
    }
    list.push({
      id: 'theme',
      group: 'Actions',
      label: darkMode.value ? 'Switch to light theme' : 'Switch to dark theme',
      hint: 'Theme',
      icon: darkMode.value ? 'sun' : 'moon',
      run: () => darkMode.toggle(),
    });
    return list;
  }, [navbar, projects, social, darkMode, history]);

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items.filter((item) => {
      const haystack = `${item.group} ${item.label} ${item.hint}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [items, query]);

  useEffect(() => { setActive(0); }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const runItem = (item) => {
    if (!item) return;
    Promise.resolve(item.run())
      .then((message) => {
        if (typeof message === 'string') {
          setNotice(message);
          setTimeout(onClose, 900);
        } else {
          onClose();
        }
      })
      .catch(() => onClose());
  };

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => (filtered.length ? (index + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => (filtered.length ? (index - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runItem(filtered[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  let lastGroup = null;

  return (
    <div className="cmdk" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="cmdk__panel" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="cmdk__search">
          <Icon name="search" size={18} />
          <input
            ref={inputRef}
            className="cmdk__input"
            placeholder="Search pages, projects, contact…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={filtered[active] ? `cmdk-${filtered[active].id}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck="false"
          />
          <kbd className="cmdk__esc">esc</kbd>
        </div>

        <ul className="cmdk__list" id="cmdk-list" role="listbox" ref={listRef}>
          {filtered.length === 0 && (
            <li className="cmdk__empty">
              No results for &ldquo;
              {query}
              &rdquo;
            </li>
          )}
          {filtered.map((item, index) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <React.Fragment key={item.id}>
                {showGroup && <li className="cmdk__group" role="presentation">{item.group}</li>}
                <li
                  id={`cmdk-${item.id}`}
                  data-index={index}
                  role="option"
                  aria-selected={index === active}
                  className={`cmdk__item${index === active ? ' is-active' : ''}`}
                  onMouseMove={() => { if (index !== active) setActive(index); }}
                  onClick={() => runItem(item)}
                  onKeyDown={() => {}}
                >
                  <span className="cmdk__icon"><Icon name={item.icon} size={16} /></span>
                  <span className="cmdk__label">{item.label}</span>
                  <span className="cmdk__hint">{item.hint}</span>
                </li>
              </React.Fragment>
            );
          })}
        </ul>

        <div className="cmdk__footer" aria-live="polite">
          {notice ? (
            <span className="cmdk__notice">{notice}</span>
          ) : (
            <>
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd>
                {' '}
                navigate
              </span>
              <span>
                <kbd>↵</kbd>
                {' '}
                open
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

CommandPalette.propTypes = {
  open: PropTypes.bool.isRequired,
  onOpen: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default CommandPalette;
