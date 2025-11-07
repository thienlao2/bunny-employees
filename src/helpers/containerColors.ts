export const containerColors = [
    {
        name: 'Майстер експерт',
        color: '#2b088e'
    },
    {
        name: 'Топ майстер',
        color: '#6137E0'
    },
    {
        name: 'Pro',
        color: '#F36DBB'
    },
    {
        name: 'Middle (манікюр + педикюр)',
        color: '#14B2C3'
    },
    {
        name: 'Middle (манікюр)',
        color: '#6B97FF'
    },
    {
        name: 'Майстер Start',
        color: '#EBC93F'
    }
]

export const getBorderColor = (name: string): string => {
    const match = containerColors.find(c => c.name === name);
    return match ? match.color : '#DEDEEB';
};