export const  formatDate = (dateStr) => {
    if (!dateStr) return '';

    return new Date (dateStr).toLocaleDateString ('en-US' ,{
        year : 'numeric',
        month : 'long',
        year : 'numeric',
    });
};

export const calcReadTime = (text = '' ) => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1 , Math.ceil (words / 200));
};

export const truncate = (text = '' , maxLength = 120) =>{ 
    const clean  = text.replace(/\n/g , '').trim();
    return clean.length <= maxLength
    ? clean 
    : clean.substring ( 0 , maxLength).trimEnd()+ '...';
};

export const getInitials = (name = '')=> {
    return name
        .split('')
        .map((n) => n[0])
        .join ('')
        .toUpperCase()
        .slice(0,2);
};

export const formatViews = (count = 0) => {
    if (count >=1000) return (count/1000).toFixed(1) + 'k';
    return count.toString();
};