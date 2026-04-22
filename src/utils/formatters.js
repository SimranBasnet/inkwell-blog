export const  formatDate = (dateStr) => {
    if (!dateStr) return '';

    return new Date (dateStr).toLocaleDateString ('en-US' ,{  //formatDate(dateStr)
        year : 'numeric',
        month : 'long',
        day : 'numeric',
    });
};

export const calcReadTime = (text = '' ) => {  //calcReadTime(text)
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1 , Math.ceil (words / 200));
};

export const truncate = (text = '' , maxLength = 120) =>{   //short preview 
    const clean  = text.replace(/\n/g , '').trim();  // Remove newlines
    return clean.length <= maxLength
    ? clean 
    : clean.substring ( 0 , maxLength).trimEnd()+ '...';  //truncate + ellipsis
};

export const getInitials = (name = '')=> {  //getInitials(name.)
    return name
        .split(' ')
        .map((w) => w[0])
        .join ('')
        .toUpperCase()
        .slice(0,2);
};

export const formatViews = (count = 0) => {   //formatViews(count)
    if (count >=1000) return (count/1000).toFixed(1) + 'k'; 
    return count.toString();
};