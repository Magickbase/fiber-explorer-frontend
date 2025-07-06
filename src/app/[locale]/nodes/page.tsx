import { getTranslations, setRequestLocale } from 'next-intl/server';

import DataTable from './DataTable';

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

export default async function NodeListPage({ params: { locale } }: Props) {
  // Enable static rendering
  setRequestLocale(locale);

  // const t = useTranslations('common');

  return (
    <div className="">
      <DataTable />
    </div>
  );
}
