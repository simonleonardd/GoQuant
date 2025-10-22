export const goMarketLocators = {
    goMarketDataPopup : '//div[contains(@class,"bg-gotradeSurface border-gotradeBorder")]//button[contains(@class,"absolute")]',
    symbolsDropdown : '#symbolsDropdown',
    searchSymbolInput : 'Search symbol...',
    symbolOption: (symbol) => `//div[contains(text(), "${symbol}")]`,
    selectedSymbol : (symbol) => `//span[contains(text(),"${symbol}")]`,
    symbolDiscovery : '#symbolDiscovery',
};