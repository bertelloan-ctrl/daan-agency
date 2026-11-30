"use client";

import { useEffect } from "react";
// @ts-expect-error módulo JS sin tipos: el mismo archivo se usa en la vista previa estática
import { init } from "@/lib/interactions.js";

/** Activa todo el movimiento de la página. El HTML llega listo desde el servidor. */
export function Interactions() {
  useEffect(() => init(), []);
  return null;
}
