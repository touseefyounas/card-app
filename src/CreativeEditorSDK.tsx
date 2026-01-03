import CreativeEditor from '@cesdk/cesdk-js/react';
import CreativeEditorSDK from '@cesdk/cesdk-js';

// Configure CreativeEditor SDK
const config = {
    license: 'tCxHbb1-PhEcvEVYhSRBSpNIX55TBNlBN_Q9Qz4I117B20UscKaqZoSB9LzAiSg0',
};

// Initialization function called after SDK instance is created
const init = async (cesdk: CreativeEditorSDK) => {
  // Do something with the instance of CreativeEditor SDK (e.g., populate
  // the asset library with default / demo asset sources)
  await Promise.all([
    cesdk.addDefaultAssetSources(),
    cesdk.addDemoAssetSources({
      sceneMode: 'Design',
      withUploadAssetSources: true,
    }),
    cesdk.ui.setTheme('dark'),
  ]);

  // Create a new design scene in the editor
  await cesdk.createDesignScene();
};

export default function CreativeEditorSDKComponent() {
  return (
    // The CreativeEditor wrapper component
    <CreativeEditor config={config} init={init} width="100vw" height="100vh" />
  );
}