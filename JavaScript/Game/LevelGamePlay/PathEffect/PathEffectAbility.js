"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathEffectAbility = void 0;
const Log_1 = require("../../../Core/Common/Log");
LevelEntityAbilityBase_1 = require("../../LevelEntityAbility/LevelEntityAbilityBase");
PathEffectLogicFactory_1 = require("./PathEffectLogicFactory");
class PathEffectAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.lbi = void 0
    }
    OnActivated(t)
    {
        var i;
        e = t.GetComponent(396)?.PathEffectConfig;
        e ? (i = PathEffectLogicFactory_1.PathEffectLogicFactory.CreateLogic(e.LogicType)) && (i.Start(t, e) ? this.lbi = i : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[PathEffectAbility] 路径效果逻辑启动失败", ["LogicType", e.LogicType])) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[PathEffectAbility] PathEffectComponent 未设置配置，无法开启路径效果", ["EntityId", t.Id])
    }
    OnTick(t, i)
    {
        this.lbi?.Tick(t, i)
    }
    OnDeactivated(t)
    {
        this.lbi?.Stop(t);
        this.lbi = void 0
    }
}
exports.PathEffectAbility = PathEffectAbility;
//# sourceMappingURL=PathEffectAbility.js.map
