import BigNumber from 'bignumber.js';

import { type Channel } from '~/services/explorer/types';

import { formatWithDecimal } from './util';

export const formalizeChannelAsset = (ch: Channel) => {
  const isUdtFunding = !!ch.ckbOpenTransactionInfo.udtInfo;

  let fundingValue: string | null = null;
  let fundingAmount: string | null = null;
  let fundingSymbol: string | null = null;
  let totalLiquidity: string | null = null;

  if (ch.ckbOpenTransactionInfo.udtInfo) {
    // is udt funding
    const value = BigNumber(ch.ckbOpenTransactionInfo.udtInfo.amount);
    fundingValue = value.toFormat({ groupSeparator: '' });
    const a = value.dividedBy(BigNumber(10).pow(ch.ckbOpenTransactionInfo.udtInfo.decimal ?? 0));
    fundingAmount = a.toFormat({ groupSeparator: '' });
    if (ch.ckbOpenTransactionInfo.udtInfo.symbol) {
      fundingSymbol = ch.ckbOpenTransactionInfo.udtInfo.symbol;
    }
    totalLiquidity = fundingAmount;
  } else {
    // is ckb funding
    fundingValue = formatWithDecimal(ch.ckbOpenTransactionInfo.capacity, 8);
    fundingAmount = fundingValue;
    fundingSymbol = 'CKB';
    totalLiquidity = formatWithDecimal(ch.ckbOpenTransactionInfo.capacity, 8);
  }

  const close: Record<'addr' | 'value' | 'amount' | 'symbol', string>[] = [];

  if (ch?.ckbCloseTransactionInfo?.closeAccounts) {
    ch.ckbCloseTransactionInfo.closeAccounts.forEach((a) => {
      if (a.udtInfo) {
        const value = BigNumber(a.udtInfo.amount);
        const v = value.toFormat({ groupSeparator: '' });
        const am = value.dividedBy(BigNumber(10).pow(a.udtInfo.decimal ?? 0));
        const amount = am.toFormat({ groupSeparator: '' });
        let symbol = '';
        if (a.udtInfo.symbol) {
          symbol = a.udtInfo.symbol;
        }
        close.push({
          addr: a.addressHash,
          value: v,
          amount,
          symbol,
        });
      } else {
        const v = formatWithDecimal(a.capacity, 8);
        const am = v;
        close.push({
          addr: a.addressHash,
          value: v,
          amount: am,
          symbol: 'CKB',
        });
      }
    });
  }

  return {
    funding: {
      isUdtFunding,
      amount: fundingAmount,
      symbol: fundingSymbol,
      value: fundingValue,
    },
    close: close.length ? close : null,
    totalLiquidity,
  };
};

const IP_REGEXP = /\/ip4\/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/;

export const getIpFromP2pAddr = (p2pAddr: string) => {
  const match = IP_REGEXP.exec(p2pAddr);
  if (match) {
    return match[1];
  }
  return null;
};
