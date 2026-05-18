import React from 'react';
import { FlexPlugin } from '@twilio/flex-plugin';
import { Tab } from "@twilio/flex-ui";

// Importamos el componente de contexto de cobranza (Twilio Paste)
import CobranzaContextPanel from './components/CobranzaContextPanel';

const PLUGIN_NAME = 'CobranzaPlugin';

export default class CobranzaPlugin extends FlexPlugin {
  constructor() {
    super(PLUGIN_NAME);
  }

  /**
   * Este código se ejecuta cuando el plugin inicia.
   * Usamos esto para modificar la interfaz (UI) o adjuntar acciones.
   *
   * @param flex { typeof import('@twilio/flex-ui') }
   * @param manager { import('@twilio/flex-ui').Manager }
   */
  async init(flex, manager) {
    // Agregamos el tab de contexto de cobranza al panel de tareas
    flex.TaskCanvasTabs.Content.add(
      <Tab label='Info Cobranza' key='cobranza-panel-tab-key' uniqueName='cobranza-panel-tab'>
        {/* Flex inyecta automáticamente el objeto "task" como prop al componente */}
        <CobranzaContextPanel key='cobranza-panel' />
      </Tab>
    );
  }
}