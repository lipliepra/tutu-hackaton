// Для скачивания используем тот же документ, что и в окне просмотра.
export const downloadPng = async (svg: SVGSVGElement, name: string) => {
    const image = new Image();
    const source = new XMLSerializer().serializeToString(svg);

    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`;
    await image.decode();

    const canvas = document.createElement('canvas');

    canvas.width = image.naturalWidth * 3;
    canvas.height = image.naturalHeight * 3;
    const context = canvas.getContext('2d');

    if (!context) throw new Error('Не удалось создать изображение');

    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const link = document.createElement('a');

    link.download = `${name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
};
