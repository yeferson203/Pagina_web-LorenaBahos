import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { appointmentWhatsAppUrl } from "@/lib/appointment-whatsapp";
import { Route } from "@/routes/index";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("agendar por WhatsApp", () => {
  it.each([
    [0, "Hola, buenos días"],
    [11, "Hola, buenos días"],
    [12, "Hola, buenas tardes"],
    [17, "Hola, buenas tardes"],
    [18, "Hola, buenas noches"],
    [23, "Hola, buenas noches"],
  ])("prepara el saludo para la hora %i", (hour, greeting) => {
    const url = new URL(appointmentWhatsAppUrl("Limpieza & hidratación", hour));

    expect(url.origin + url.pathname).toBe("https://wa.me/573237298148");
    expect(url.searchParams.get("text")).toBe(
      `${greeting}, Lorena. Quisiera agendar una cita para el siguiente servicio: Limpieza & hidratación. ¿Podrías informarme sobre la disponibilidad? Muchas gracias.`,
    );
  });

  it("abre el servicio elegido directamente con el mensaje actualizado", () => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    const Index = Route.options.component;
    if (!Index) throw new Error("No se encontró la página principal");

    render(<Index />);
    fireEvent.click(
      screen.getByRole("button", { name: /Limpieza facial profunda e hidratación/i }),
    );

    const link = screen.getByRole("link", { name: /Agendar este servicio/i });
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);

    expect(link).toHaveAttribute(
      "href",
      appointmentWhatsAppUrl("Limpieza facial profunda e hidratación", new Date().getHours()),
    );
    expect(link).toHaveAttribute("target", "_blank");
  });
});
