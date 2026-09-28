"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiMetaTool = exports.AiMetaToolsProvider = void 0;
const ListObjectTypesTool_1 = require("./ListObjectTypesTool");
aiVisibleObjectTypes = ["BehaviorTreeFragment", "Entity", "EntityTemplate", "Flow", "FlowState", "LevelPlay", "Prefab", "Quest"];
class AiMetaToolsProvider
{
    GetTools()
    {
        return [new ListObjectTypesTool_1.ListObjectTypesTool(aiVisibleObjectTypes)]
    }
}
exports.AiMetaToolsProvider = AiMetaToolsProvider;
exports.AiMetaTool = AiMetaToolsProvider;
//# sourceMappingURL=AiMetaToolsProvider.js.map
