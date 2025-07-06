import { getTranslations, setRequestLocale } from 'next-intl/server';
import NodeInfo from './NodeInfo';
import Channels from './Channels';
import Transactions from './Transactions';

type Props = {
  params: { locale: string; nodeId: string };
};

export async function generateMetadata({ params: { locale, nodeId } }: Omit<Props, 'children'>) {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('home.title'),
    description: t('home.description'),
  };
}

export default async function NodePage({ params: { locale, nodeId } }: Props) {
  // Enable static rendering
  setRequestLocale(locale);

  // const t = useTranslations('common');

  return (
    <div className="">
      <NodeInfo nodeId={nodeId} />
      <div className="flex gap-8">
        <div className="flex-1">
          <Channels nodeId={nodeId} />
        </div>
        <div className="flex-1">
          <Transactions nodeId={nodeId} />
        </div>
      </div>
    </div>
  );
}
