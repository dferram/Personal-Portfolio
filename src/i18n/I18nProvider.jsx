import { useEffect, useMemo, useState } from 'react';
import { translations } from './translations';
import { DEFAULT_LANGUAGE, I18nContext } from './useI18n';

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].common.documentTitle;
  }, [language]);

  const value = useMemo(() => {
    const dictionary = translations[language] ?? translations[DEFAULT_LANGUAGE];

    const translate = (path) => {
      if (!path) return undefined;
      return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), dictionary);
    };

    return {
      language,
      setLanguage,
      dictionary,
      t: translate,
    };
  }, [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
