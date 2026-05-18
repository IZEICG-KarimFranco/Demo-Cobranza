import React from 'react';
import { useState, useEffect } from 'react';
import { withTaskContext } from '@twilio/flex-ui';

import { Theme } from '@twilio-paste/core/dist/theme';
import { Input } from '@twilio-paste/core/input';
import { Label } from '@twilio-paste/core/label';
import { HelpText } from '@twilio-paste/core/help-text';
import { Button } from '@twilio-paste/core/button';
import { Heading } from '@twilio-paste/core/heading';
import { Separator } from '@twilio-paste/core/separator';
import { Toast, Toaster } from '@twilio-paste/core/toast';
import { useToaster } from '@twilio-paste/core/toast';

import './CobranzaContextPanel.css';

/* ------------------------------------------------------------------ */
/*  Mapeo de flujos: etiquetas contextuales por motivo de escalamiento */
/* ------------------------------------------------------------------ */

const getFlowLabels = (motivo) => {
  const m = (motivo || '').toLowerCase();

  if (m.includes('problema con el pago') || m.includes('error')) {
    return {
      flowName: 'Error en Pago',
      badgeClass: 'cobranza-header__badge--error',
      label4: 'Punto de Fallo',
      help4: 'Etapa donde se produjo el error en el proceso de pago.',
      label5: 'Observaciones',
      help5: 'Notas adicionales del sistema sobre el error.',
    };
  }

  if (m.includes('prórroga') || m.includes('prorroga')) {
    return {
      flowName: 'Prórroga Registrada',
      badgeClass: 'cobranza-header__badge--new',
      label4: 'Fecha Promesa',
      help4: 'Fecha comprometida por el cliente para realizar el pago.',
      label5: 'Monto Promesa',
      help5: 'Monto que el cliente se comprometió a pagar.',
    };
  }

  if (m.includes('negociación') || m.includes('negociacion') || m.includes('plan personalizado')) {
    return {
      flowName: 'Negociación Personalizada',
      badgeClass: 'cobranza-header__badge--warning',
      label4: 'Resultado Negociación',
      help4: 'Resultado del intento de negociación automatizado.',
      label5: 'Siguiente Paso',
      help5: 'Acción recomendada para continuar la negociación.',
    };
  }

  if (m.includes('aclaración') || m.includes('aclaracion') || m.includes('no reconoce')) {
    return {
      flowName: 'Aclaración de Deuda',
      badgeClass: 'cobranza-header__badge--info',
      label4: 'Dato de Validación',
      help4: 'Últimos dígitos u otro dato para validar identidad del cliente.',
      label5: 'Tag / Clasificación',
      help5: 'Etiqueta asignada por el bot (ej. no_reconoce).',
    };
  }

  return {
    flowName: 'Atención General',
    badgeClass: 'cobranza-header__badge--neutral',
    label4: 'Detalle Adicional 1',
    help4: 'Información complementaria del flujo del bot.',
    label5: 'Detalle Adicional 2',
    help5: 'Información complementaria del flujo del bot.',
  };
};

/** Devuelve true si el valor es vacío o "N/A" */
const isNA = (value) => !value || value.trim().toUpperCase() === 'N/A';

/* ------------------------------------------------------------------ */
/*  Componente principal                                               */
/* ------------------------------------------------------------------ */

const CobranzaContextPanel = withTaskContext(({ task }) => {
  const [formData, setFormData] = useState({ detalle4: '', detalle5: '' });
  const [isSaving, setIsSaving] = useState(false);

  const toaster = useToaster();

  useEffect(() => {
    if (!task) return;
    const conv = task.attributes?.conversations ?? {};
    setFormData({
      detalle4: conv.conversation_attribute_4 ?? '',
      detalle5: conv.conversation_attribute_5 ?? '',
    });
  }, [task]);

  /* ---- Sin tarea ---- */
  if (!task) {
    return (
      <Theme.Provider theme="default" className="cobranza-theme">
        <div className="cobranza-body">
          <Heading as="h4" variant="heading40">
            Selecciona una tarea para ver el contexto de cobranza.
          </Heading>
        </div>
      </Theme.Provider>
    );
  }

  const conv = task.attributes?.conversations ?? {};
  const nombre = conv.conversation_attribute_1 ?? '—';
  const saldo = conv.conversation_attribute_2 ?? '—';
  const motivo = conv.conversation_attribute_3 ?? '—';
  const flow = getFlowLabels(motivo);

  /* ---- Handlers ---- */
  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simular latencia de red (mock)
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSaving(false);
    toaster.push({
      message: '¡Datos actualizados correctamente!',
      variant: 'success',
      dismissAfter: 4000,
    });
  };

  /* ---- Render ---- */
  return (
    <>
      <Theme.Provider theme="default" className="cobranza-theme">
        {/* ======== Header oscuro ======== */}
        <div className="cobranza-header">
          <span className="cobranza-header__title">Contexto de Cobranza</span>
          <span className={`cobranza-header__badge ${flow.badgeClass}`}>
            {flow.flowName}
          </span>
        </div>

        <div className="cobranza-body">
          {/* ======== Datos del Cliente (solo lectura) ======== */}
          <div className="cobranza-section">
            <Heading as="h4" variant="heading40">Datos del Cliente</Heading>
            <Separator orientation="horizontal" verticalSpacing="space40" />

            {/* Nombre */}
            <div className="cobranza-readonly">
              <Label htmlFor="ctx-nombre">Nombre del Cliente</Label>
              <p className="cobranza-readonly__value" id="ctx-nombre">{nombre}</p>
            </div>

            {/* Saldo */}
            <div className="cobranza-readonly">
              <Label htmlFor="ctx-saldo">Saldo Pendiente</Label>
              <div id="ctx-saldo">
                <span className="cobranza-readonly__badge cobranza-readonly__badge--saldo">
                  {saldo}
                </span>
              </div>
            </div>

            {/* Motivo */}
            <div className="cobranza-readonly">
              <Label htmlFor="ctx-motivo">Motivo de Escalamiento</Label>
              <div id="ctx-motivo">
                <span className="cobranza-readonly__badge cobranza-readonly__badge--motivo">
                  {motivo}
                </span>
              </div>
            </div>
          </div>

          {/* ======== Detalles del Flujo (editables) ======== */}
          <div className="cobranza-section">
            <Heading as="h4" variant="heading40">Detalles del Flujo</Heading>
            <Separator orientation="horizontal" verticalSpacing="space40" />

            {/* Detalle 4 */}
            <div className="cobranza-input-group">
              <Label htmlFor="detalle4" required={!isNA(conv.conversation_attribute_4)}>
                {flow.label4}
              </Label>
              <Input
                id="detalle4"
                name="detalle4"
                type="text"
                value={isNA(conv.conversation_attribute_4) ? 'N/A' : formData.detalle4}
                onChange={handleChange('detalle4')}
                disabled={isNA(conv.conversation_attribute_4)}
                placeholder={isNA(conv.conversation_attribute_4) ? '' : `Ingresa ${flow.label4.toLowerCase()}...`}
              />
              <HelpText id="detalle4-help">
                {isNA(conv.conversation_attribute_4)
                  ? 'Este campo no aplica para el flujo actual.'
                  : flow.help4}
              </HelpText>
            </div>

            {/* Detalle 5 */}
            <div className="cobranza-input-group">
              <Label htmlFor="detalle5" required={!isNA(conv.conversation_attribute_5)}>
                {flow.label5}
              </Label>
              <Input
                id="detalle5"
                name="detalle5"
                type="text"
                value={isNA(conv.conversation_attribute_5) ? 'N/A' : formData.detalle5}
                onChange={handleChange('detalle5')}
                disabled={isNA(conv.conversation_attribute_5)}
                placeholder={isNA(conv.conversation_attribute_5) ? '' : `Ingresa ${flow.label5.toLowerCase()}...`}
              />
              <HelpText id="detalle5-help">
                {isNA(conv.conversation_attribute_5)
                  ? 'Este campo no aplica para el flujo actual.'
                  : flow.help5}
              </HelpText>
            </div>

            {/* Botón guardar */}
            <div className="cobranza-actions">
              <Button variant="primary" onClick={handleSave} loading={isSaving}>
                Guardar Cambios
              </Button>
            </div>
          </div>
        </div>

        <Toaster left={['space40', 'unset', 'unset']} {...toaster} />
      </Theme.Provider>
    </>
  );
});

export default CobranzaContextPanel;
