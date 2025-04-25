export function getFooterHeight(): number {
    const footer = document.getElementById('footer') as HTMLDivElement | null;
    if (footer === null) {
        throw new Error('Footer is undefined');
    }
    return footer.clientHeight;
}

export function setContainerPadding(): void {
    const container = document.getElementById('container');
    if (container !== null) {
      container.style.paddingBottom = `${getFooterHeight().toString()}px`;
    }
}