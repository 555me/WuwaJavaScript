"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathEffectLogicFactory = void 0;
const Log_1 = require("../../../Core/Common/Log");
FollowMovementPathEffectLogic_1 = require("./Logic/FollowMovementPathEffectLogic");
class PathEffectLogicFactory
{
    static CreateLogic(o)
    {
        var e = this.B0S.get(o);
        if (e) return new e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[PathEffectLogicFactory] 未注册的路径效果逻辑类型", ["LogicType", o])
    }
}(exports.PathEffectLogicFactory = PathEffectLogicFactory).B0S = new Map([[0, FollowMovementPathEffectLogic_1.FollowMovementPathEffectLogic]]);
//# sourceMappingURL=PathEffectLogicFactory.js.map
