import { getTranslations, setRequestLocale } from 'next-intl/server';

import Details from './Details';

type Props = {
  params: { locale: string; id: string };
};

export async function generateMetadata({ params: { locale, id } }: Omit<Props, 'children'>) {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: id,
    description: t('home.description'),
  };
}

export default async function NodePage({ params: { locale, id } }: Props) {
  // Enable static rendering
  setRequestLocale(locale);

  // const t = useTranslations('common');

  return (
    <div className="">
      {id}
      <Details id={id} />
    </div>
  );
}
