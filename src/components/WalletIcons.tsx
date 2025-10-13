// 钱包官方图标组件
export const MetaMaskIcon = ({ size = 32 }: { size?: number }) => (
  <img 
    src="https://images.ctfassets.net/clixtyxoaeas/1ezuBGezqfIeifWdVtwU4c/d970d4cdf13b163efddddd5709164d2e/MetaMask-icon-Fox.svg"
    alt="MetaMask"
    width={size}
    height={size}
    style={{ borderRadius: '50%' }}
  />
);

export const OKXIcon = ({ size = 32 }: { size?: number }) => (
  <img 
    src="/assets/okx-logo.svg"
    alt="OKX Wallet"
    width={size}
    height={size}
    style={{ 
      borderRadius: '50%',
      filter: 'brightness(0.9) contrast(1.3)',
      padding: '2px',
      backgroundColor: 'rgba(255, 255, 255, 0.1)'
    }}
  />
);

export const PhantomIcon = ({ size = 32 }: { size?: number }) => (
  <img 
    src="/assets/phantom-logo.svg"
    alt="Phantom"
    width={size}
    height={size}
    style={{ 
      borderRadius: '50%',
      filter: 'brightness(1.1) saturate(1.2)',
      padding: '2px'
    }}
  />
);

export const CoinbaseIcon = ({ size = 32 }: { size?: number }) => (
  <img 
    src="https://www.coinbase.com/assets/sw-cache/a_Ct1dkDsA.png"
    alt="Coinbase Wallet"
    width={size}
    height={size}
    style={{ borderRadius: '50%' }}
  />
);
