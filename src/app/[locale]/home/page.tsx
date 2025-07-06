import { getTranslations, setRequestLocale } from 'next-intl/server';

import Statistics from './Statistics';

type Props = {
  params: { locale: string };
};

export async function generateMetadata({ params: { locale } }: Omit<Props, 'children'>) {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('home.title'),
    description: t('home.description'),
  };
}

export default async function HomePage({ params: { locale } }: Props) {
  // Enable static rendering
  setRequestLocale(locale);

  // const t = useTranslations('common');

  return (
    <div className="flex flex-col home-mobile:flex-row gap-2">
      <Statistics />
    </div>
  );
}
