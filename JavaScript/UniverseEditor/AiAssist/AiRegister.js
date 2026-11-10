"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.registerAiAssistServices = void 0;
const Extension_1 = require("../Common/Instantiation/Extension");
AiAkiExcelProvider_1 = require("./Providers/AiAkiExcelProvider");
AiAppearanceBlueprintProvider_1 = require("./Providers/AiAppearanceBlueprintProvider");
AiBlueprintAssetProvider_1 = require("./Providers/AiBlueprintAssetProvider");
AiBtProvider_1 = require("./Providers/AiBtProvider");
AiEditorContextProvider_1 = require("./Providers/AiEditorContextProvider");
AiObjectCreatorProvider_1 = require("./Providers/AiObjectCreatorProvider");
AiObjectDeleterProvider_1 = require("./Providers/AiObjectDeleterProvider");
AiObjectReaderProvider_1 = require("./Providers/AiObjectReaderProvider");
AiObjectWriterProvider_1 = require("./Providers/AiObjectWriterProvider");
AiRelationProvider_1 = require("./Providers/AiRelationProvider");
AiSchemeProvider_1 = require("./Providers/AiSchemeProvider");
AiSearchProvider_1 = require("./Providers/AiSearchProvider");
AiUeObjectDeleterProvider_1 = require("./Providers/AiUeObjectDeleterProvider");
AiToolRegistry_1 = require("./Runtime/AiToolRegistry");
IAiToolRegistry_1 = require("./Runtime/IAiToolRegistry");
IAiAkiExcelService_1 = require("./Services/IAiAkiExcelService");
IAiAppearanceBlueprintService_1 = require("./Services/IAiAppearanceBlueprintService");
IAiBlueprintAssetService_1 = require("./Services/IAiBlueprintAssetService");
IAiBtService_1 = require("./Services/IAiBtService");
IAiEditorContextService_1 = require("./Services/IAiEditorContextService");
IAiObjectCreatorService_1 = require("./Services/IAiObjectCreatorService");
IAiObjectDeleterService_1 = require("./Services/IAiObjectDeleterService");
IAiObjectReaderService_1 = require("./Services/IAiObjectReaderService");
IAiObjectWriterService_1 = require("./Services/IAiObjectWriterService");
IAiRelationService_1 = require("./Services/IAiRelationService");
IAiSchemeService_1 = require("./Services/IAiSchemeService");
IAiSearchService_1 = require("./Services/IAiSearchService");
IAiUeObjectDeleterService_1 = require("./Services/IAiUeObjectDeleterService");
IAiAppearanceBlueprintToolsProvider_1 = require("./ToolProviders/IAiAppearanceBlueprintToolsProvider");
IAiCreateToolsProvider_1 = require("./ToolProviders/IAiCreateToolsProvider");
IAiDeleteToolsProvider_1 = require("./ToolProviders/IAiDeleteToolsProvider");
IAiIntrospectToolsProvider_1 = require("./ToolProviders/IAiIntrospectToolsProvider");
IAiMetaToolsProvider_1 = require("./ToolProviders/IAiMetaToolsProvider");
IAiMutateToolsProvider_1 = require("./ToolProviders/IAiMutateToolsProvider");
IAiReadToolsProvider_1 = require("./ToolProviders/IAiReadToolsProvider");
IAiSearchToolsProvider_1 = require("./ToolProviders/IAiSearchToolsProvider");
IAiValidateToolsProvider_1 = require("./ToolProviders/IAiValidateToolsProvider");
AiAppearanceBlueprintToolsProvider_1 = require("./Tools/AppearanceBlueprint/AiAppearanceBlueprintToolsProvider");
AiCreateToolsProvider_1 = require("./Tools/Create/AiCreateToolsProvider");
AiDeleteToolsProvider_1 = require("./Tools/Delete/AiDeleteToolsProvider");
AiIntrospectToolsProvider_1 = require("./Tools/Introspect/AiIntrospectToolsProvider");
AiMetaToolsProvider_1 = require("./Tools/Meta/AiMetaToolsProvider");
AiMutateToolsProvider_1 = require("./Tools/Mutate/AiMutateToolsProvider");
AiReadToolsProvider_1 = require("./Tools/Read/AiReadToolsProvider");
AiSearchToolsProvider_1 = require("./Tools/Search/AiSearchToolsProvider");
AiValidateToolsProvider_1 = require("./Tools/Validate/AiValidateToolsProvider");

function registerAiAssistServices()
{
    Extension_1.singletonManager.Register(IAiAkiExcelService_1.IAiAkiExcelService, AiAkiExcelProvider_1.AiAkiExcelProvider, "Delayed"), Extension_1.singletonManager.Register(IAiAppearanceBlueprintService_1.IAiAppearanceBlueprintService, AiAppearanceBlueprintProvider_1.AiAppearanceBlueprintProvider, "Delayed"), Extension_1.singletonManager.Register(IAiBlueprintAssetService_1.IAiBlueprintAssetService, AiBlueprintAssetProvider_1.AiBlueprintAssetProvider, "Delayed"), Extension_1.singletonManager.Register(IAiSchemeService_1.IAiSchemeService, AiSchemeProvider_1.AiSchemeProvider, "Delayed"), Extension_1.singletonManager.Register(IAiEditorContextService_1.IAiEditorContextService, AiEditorContextProvider_1.AiEditorContextProvider, "Delayed"), Extension_1.singletonManager.Register(IAiUeObjectDeleterService_1.IAiUeObjectDeleterService, AiUeObjectDeleterProvider_1.AiUeObjectDeleterProvider, "Delayed"), Extension_1.singletonManager.Register(IAiObjectReaderService_1.IAiObjectReaderService, AiObjectReaderProvider_1.AiObjectReaderProvider, "Delayed"), Extension_1.singletonManager.Register(IAiObjectWriterService_1.IAiObjectWriterService, AiObjectWriterProvider_1.AiObjectWriterProvider, "Delayed"), Extension_1.singletonManager.Register(IAiObjectCreatorService_1.IAiObjectCreatorService, AiObjectCreatorProvider_1.AiObjectCreatorProvider, "Delayed"), Extension_1.singletonManager.Register(IAiObjectDeleterService_1.IAiObjectDeleterService, AiObjectDeleterProvider_1.AiObjectDeleterProvider, "Delayed"), Extension_1.singletonManager.Register(IAiRelationService_1.IAiRelationService, AiRelationProvider_1.AiRelationProvider, "Delayed"), Extension_1.singletonManager.Register(IAiBtService_1.IAiBtService, AiBtProvider_1.AiBtProvider, "Delayed"), Extension_1.singletonManager.Register(IAiSearchService_1.IAiSearchService, AiSearchProvider_1.AiSearchProvider, "Delayed"), Extension_1.singletonManager.Register(IAiSearchToolsProvider_1.IAiSearchToolsProvider, AiSearchToolsProvider_1.AiSearchToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiReadToolsProvider_1.IAiReadToolsProvider, AiReadToolsProvider_1.AiReadToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiValidateToolsProvider_1.IAiValidateToolsProvider, AiValidateToolsProvider_1.AiValidateToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiCreateToolsProvider_1.IAiCreateToolsProvider, AiCreateToolsProvider_1.AiCreateToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiMutateToolsProvider_1.IAiMutateToolsProvider, AiMutateToolsProvider_1.AiMutateToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiDeleteToolsProvider_1.IAiDeleteToolsProvider, AiDeleteToolsProvider_1.AiDeleteToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiMetaToolsProvider_1.IAiMetaToolsProvider, AiMetaToolsProvider_1.AiMetaToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiIntrospectToolsProvider_1.IAiIntrospectToolsProvider, AiIntrospectToolsProvider_1.AiIntrospectToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiAppearanceBlueprintToolsProvider_1.IAiAppearanceBlueprintToolsProvider, AiAppearanceBlueprintToolsProvider_1.AiAppearanceBlueprintToolsProvider, "Delayed"), Extension_1.singletonManager.Register(IAiToolRegistry_1.IAiToolRegistry, AiToolRegistry_1.AiToolRegistry, "Delayed")
}
exports.registerAiAssistServices = registerAiAssistServices;
//# sourceMappingURL=AiRegister.js.map
