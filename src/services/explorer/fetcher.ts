import { toCamelcase, toSnakeCase } from '~/utils/util';

import { requester } from './requester';
import { type Channel, type ChannelDetail, type Node, type Response, type Statistic, type Transaction } from './types';

export const getStatistics = () => {
  return requester.get('/statistics').then((res) =>
    toCamelcase<
      Response<
        {
          id: string;
          type: string;
          attributes: Statistic;
        }[]
      >
    >(res.data),
  );
};

export const getGraphNodes = ({ page = 1, pageSize = 10 }: { page?: number; pageSize?: number }) => {
  return requester
    .get(
      `/graph_nodes?${new URLSearchParams({
        page: page.toString(),
        page_size: pageSize.toString(),
      })}`,
    )
    .then((res) =>
      toCamelcase<
        Response<
          {
            id: string;
            type: string;
            attributes: Node;
          }[]
        >
      >(res.data),
    );
};

export const getGraphNodeDetail = (id: string) => {
  return requester.get(`/graph_nodes/${id}`).then((res) =>
    toCamelcase<
      Response<{
        attributes: Node;
      }>
    >(res.data),
  );
};

export const getGraphNodeChannels = (
  id: string,
  query: {
    page?: string;
    pageSize?: string;
    sort?: 'position_time.desc' | 'position_time.asc' | 'capacity.desc' | 'capacity.asc';
    typeHash?: string;
    minTokenAmount?: string;
    maxTokenAmount?: string;
    addressHash?: string;
    status?: 'open' | 'closed';
    startDate?: string;
    endDate?: string;
  } = {
    page: '1',
    pageSize: '10',
  },
) => {
  const filteredQuery = Object.fromEntries(Object.entries(query).filter(([, value]) => value !== undefined));
  return requester
    .get(
      `/graph_nodes/${id}/graph_channels?${new URLSearchParams(
        new URLSearchParams(toSnakeCase({ ...filteredQuery })),
      )}`,
    )
    .then((res) =>
      toCamelcase<
        Response<
          {
            id: string;
            type: string;
            attributes: Channel;
          }[]
        >
      >(res.data),
    );
};

export const getGraphNodeTransactions = (
  id: string,
  query: {
    page?: string;
    pageSize?: string;
    sort?: 'block_timestamp.desc' | 'block_timestamp.asc';
    typeHash?: string;
    minTokenAmount?: string;
    maxTokenAmount?: string;
    addressHash?: string;
    status?: 'open' | 'closed';
    startDate?: string;
    endDate?: string;
  } = {
    page: '1',
    pageSize: '10',
  },
) => {
  const filteredQuery = Object.fromEntries(Object.entries(query).filter(([, value]) => value !== undefined));
  return requester
    .get(`/graph_nodes/${id}/ckb_transactions?${new URLSearchParams(toSnakeCase({ ...filteredQuery }))}`)
    .then((res) =>
      toCamelcase<
        Response<
          {
            id: string;
            type: string;
            attributes: Transaction;
          }[]
        >
      >(res.data),
    );
};

export const getFiberChannel = (id: string) => {
  return requester.get(`/graph_channels/${id}`).then((res) => toCamelcase<Response<ChannelDetail>>(res.data));
};
