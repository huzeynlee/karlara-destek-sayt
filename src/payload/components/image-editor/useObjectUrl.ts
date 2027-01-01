import { useLayoutEffect, useState } from 'react';

/** An address for a picture that is still only in the browser's memory; given back when the picture changes */
export function useObjectUrl(file: File | null) {
  const [url, setUrl] = useState('');
  useLayoutEffect(() => { // before the browser paints: no moment without a picture
    if (!file) return setUrl('');
    const src = URL.createObjectURL(file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  return file ? url : '';
}
