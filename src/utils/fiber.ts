import BigNumber from 'bignumber.js';
import { Fiber } from '~/services/explorer/types';
import { formatWithDecimal } from './util';

export const formalizeChannelAsset = (ch: Fiber.Graph.Channel) => {
  const isUdtFunding = !!ch.ckbOpenTransactionInfo.udtInfo;

  let fundingValue = null;
  let fundingAmount = null;
  let fundingSymbol = null;
  let totalLiquidity = null;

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

  if (ch.ckbCloseTransactionInfo && ch.ckbCloseTransactionInfo.closeAccounts) {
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
          addr: a.address,
          value: v,
          amount,
          symbol,
        });
      } else {
        const v = formatWithDecimal(a.capacity, 8);
        const am = v;
        close.push({
          addr: a.address,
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
  const match = p2pAddr.match(IP_REGEXP);
  if (match) {
    return match[1];
  }
  return null;
};
