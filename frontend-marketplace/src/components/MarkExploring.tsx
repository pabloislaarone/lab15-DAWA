'use client';

import { useEffect } from 'react';

// Se monta solo cuando un visitante sin sesión ve la tienda de verdad
// (las precargas no ejecutan efectos), y recuerda que ya está explorando.
export default function MarkExploring() {
  useEffect(() => {
    fetch('/explorar', { method: 'POST' }).catch(() => {});
  }, []);
  return null;
}
