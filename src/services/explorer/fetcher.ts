import { toCamelcase, toSnakeCase } from '~/utils/util';

import { requester } from './requester';
import { type Fiber, type Response } from './types';

export const getStatistics = () => {
  return requester.get('/statistics').then((res) => toCamelcase<Response.Response<Fiber.Graph.Statistics>>(res.data));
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
        Response.Response<
          {
            id: string;
            type: string;
            attributes: Fiber.Graph.Node;
          }[]
        >
      >(res.data),
    );
};

export const getGraphNodeDetail = (id: string) => {
  return requester.get(`/graph_nodes/${id}`).then((res) =>
    toCamelcase<
      Response.Response<{
        attributes: Fiber.Graph.Node;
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
        Response.Response<
          {
            id: string;
            type: string;
            attributes: Fiber.Graph.Channel;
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
        Response.Response<
          {
            id: string;
            type: string;
            attributes: Fiber.Graph.Transaction;
          }[]
        >
      >(res.data),
    );
};

export const apiFetcher = {
  // ==================
  // Fiber
  // ==================
  getFiberPeerList: (page = 1, pageSize = 10) => {
    return requester
      .get(
        `/fiber/peers?${new URLSearchParams({
          page: page.toString(),
          page_size: pageSize.toString(),
        })}`,
      )
      .then((res) =>
        toCamelcase<
          Response.Response<{
            fiberPeers: Fiber.Peer.ItemInList[];
            meta: {
              total: number;
              pageSize: number;
            };
          }>
        >(res.data),
      );
  },

  getFiberPeerDetail: (id: string) => {
    return requester
      .get(`/fiber/peers/${id}`)
      .then((res) => toCamelcase<Response.Response<Fiber.Peer.Detail>>(res.data));
  },

  getFiberChannel: (id: string) => {
    return requester
      .get(`/fiber/channels/${id}`)
      .then((res) => toCamelcase<Response.Response<Fiber.Channel.Detail>>(res.data));
  },

  addFiberPeer: (params: { rpc: string; id: string; name?: string }) => {
    return requester
      .post(`/fiber/peers`, {
        name: params.name,
        rpc_listening_addr: params.rpc,
        peer_id: params.id,
      })
      .catch((e) => {
        if (Array.isArray(e.response?.data)) {
          const res = e.response.data[0];
          if (res) {
            throw new Error(res.title);
          }
        }
        throw e;
      });
  },

  getGraphChannels: (page = 1, pageSize = 10) => {
    return requester
      .get(
        `/fiber/graph_channels?${new URLSearchParams({
          page: page.toString(),
          page_size: pageSize.toString(),
          status: 'open',
        })}`,
      )
      .then((res) =>
        toCamelcase<
          Response.Response<{
            fiberGraphChannels: Fiber.Graph.Channel[];
            meta: {
              total: number;
              pageSize: number;
            };
          }>
        >(res.data),
      );
  },

  getGraphNodeIPs: () => {
    return requester
      .get('/fiber/graph_nodes/addresses')
      .then((res) => toCamelcase<Response.Response<Fiber.Graph.GraphNodeIps>>(res.data));
  },
};
