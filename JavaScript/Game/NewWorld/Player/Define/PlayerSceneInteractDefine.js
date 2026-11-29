"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getSceneInteractActionName = void 0;
const InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
sceneInteractActionConfigs = new Map([[2,
{
    DefaultActionName: InputMappingsDefine_1.actionMappings.幻象1
}], [1,
{
    DefaultActionName: InputMappingsDefine_1.actionMappings.跳跃
}]]);

function getSceneInteractActionName(e, n)
{
    e = sceneInteractActionConfigs.get(e);
    if (e) return e.PlayerStateOverrides?.get(n) ?? e.DefaultActionName
}
exports.getSceneInteractActionName = getSceneInteractActionName;
//# sourceMappingURL=PlayerSceneInteractDefine.js.map
