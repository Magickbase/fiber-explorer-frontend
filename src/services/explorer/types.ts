export namespace Response {
  export interface Response<T> {
    data: T;
    meta?: Meta;
    error?: Error[];
  }

  export interface Error {
    id: string;
    code: number;
    status: number;
    title: string;
    detail: string;
    href: string;
  }

  export interface Meta {
    currentPage: number;
    totalCount: number;
  }

  export interface Wrapper<A, T = string> {
    id: number;
    type: T;
    attributes: A;
  }
}

export enum HashType {
  DATA = 'data',
  TYPE = 'type',
  DATA1 = 'data1',
  DATA2 = 'data2',
}

export namespace Fiber {
  export namespace Peer {
    interface Base {
      peerId: string;
      rpcListeningAddr: string[];
      firstChannelOpenedAt: null; // TODO
      lastChannelUpdatedAt: null; // TODO
    }
    export interface ItemInList extends Base {
      name: string;
      channelsCount: number;
      totalLocalBalance: string; // shannon amount
    }

    export interface Detail extends Base {
      fiberChannels: {
        peerId: string;
        channelId: string;
        stateName: string; // TODO: should be enum
        stateFlags: []; // TODO
      }[];
    }
  }
  export namespace Channel {
    export interface Peer {
      name?: string;
      peerId: string;
      rpcListeningAddr: string[];
    }
    export interface Detail {
      channelId: string;
      stateName: string; // TODO should be name
      stateFlags: []; // TODO
      shutdownAt: null; // TODO
      createdAt: string; // utc time
      updatedAt: string; // utc time
      localBalance: string; // shannon
      offeredTlcBalance: string; // shannon
      receivedTlcBalance: string; // shannon
      remoteBalance: string; // shannon
      localPeer: Peer;
      remotePeer: Peer;
    }
  }

  export namespace Graph {
    interface UdtConfigInfo {
      fullName: string;
      symbol: string;
      decimal: string;
      icon: string;
      typeHash: string;
      autoAcceptAmount: string;
      totalLiquidity: string;
    }

    interface OpenTransactionInfo {
      addressHash: string;
      blockNumber: number;
      blockTimestamp: number;
      capacity: string;
      txHash: string;
      udtInfo?: {
        symbol?: string;
        decimal?: string;
        amount: string;
        typeHash: string;
        iconFile?: string;
      };
    }

    export type Transaction =
      | {
          isOpen: true;
          isUdt: boolean;
          txHash: string;
          blockNumber: number;
          blockTimestamp: number;
          capacity: string;
          udtInfo?: {
            symbol: string;
            amount: string;
            decimal: string;
            typeHash: string;
            published: boolean;
          };
          addressHash: string;
        }
      | {
          isOpen: false;
          isUdt: boolean;
          txHash: string;
          blockNumber: number;
          blockTimestamp: number;
          closeAccounts: {
            capacity: string;
            udtInfo?: {
              fullName: string;
              symbol: string;
              decimal: string;
              icon: string;
              typeHash: string;
            };
            addressHash: string;
          }[];
        };

    interface ClosedTransactionInfo {
      blockNumber: number;
      blockTimestamp: number;
      txHash: string;
      closeAccounts: {
        addressHash: string;
        capacity: string;
        udtInfo?: {
          symbol?: string;
          decimal?: string;
          amount: string;
        };
      }[];
    }

    export interface Node {
      nodeName: string;
      nodeId: string;
      addresses: string[];
      createdTimestamp: string;
      timestamp: string;
      lastUpdatedTimestamp: string;
      deletedAtTimestamp: string | null;
      chainHash: string;
      autoAcceptMinCkbFundingAmount: string;
      udtCfgInfos: UdtConfigInfo[];
      totalCapacity: string;
      connectedNodeIds: string[];
      openChannelsCount: string;
      peerId: string;
    }

    export interface Channel {
      chainHash: string;
      channelOutpoint: string;
      createdTimestamp: string;
      capacity: string;
      ckbUdtInfo: {
        fullName: string;
        symbol: string;
        decimal: string;
        icon: string;
        typeHash: '';
      };
      node1: string;
      node2: string;
      updateInfoOfNode1: {
        enabled: boolean;
        feeRate: string;
        timestamp: string;
        tlcExpiryDelta: string;
        tlcMinimumValue: string;
      };
      updateInfoOfNode2: {
        enabled: boolean;
        feeRate: string;
        timestamp: string;
        tlcExpiryDelta: string;
        tlcMinimumValue: string;
        outboundLiquidity: string;
      };
      ckbOpenTransactionInfo: OpenTransactionInfo;
      ckbCloseTransactionInfo: ClosedTransactionInfo | null;
    }

    export type Statistics = {
      id: string;
      type: string;
      attributes: {
        totalLiquidity: Record<string, string>;
        totalCapacity: string;
        totalChannels: string;
        totalNodes: string;
        createdTimestamp: string;
      };
    }[];

    export type GraphNodeIps = {
      nodeId: string;
      addresses: string[];
      connections: string[];
    }[];
  }
}
