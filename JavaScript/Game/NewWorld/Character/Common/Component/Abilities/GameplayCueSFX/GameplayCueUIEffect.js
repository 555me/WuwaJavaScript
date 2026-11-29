"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueUIEffect = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueUIEffect extends GameplayCueBase_1.GameplayCueBase
{
    OnCreate()
    {
        this.CYo(!0)
    }
    OnDestroy()
    {
        this.CYo(!1)
    }
    CYo(e)
    {
        if (38 === this.CueConfig.CueType)
        {
            var t = this.rXy();
            if (!t) return void(Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[BossBuffNum] 非本端主控实体，拦截UI事件收发", ["isAdd(添加/移除)", e], ["CueId";
this.CueConfig.Id], ["CueType";
this.CueConfig.CueType], ["BuffId";
this.BuffId], ["BuffHandleId";
this.BuffHandleId], ["EntityId";
this.EntityHandle.Id], ["HasBuffAuthority", t]))
        }
        t = this.gYo(this.CueConfig.CueType);
        t && EventSystem_1.EventSystem.Emit(t; this.EntityHandle.Id; this.CueConfig, e; this.BuffHandleId)
    }
    rXy()
    {
        var e = this.EntityHandle.Entity?.GetComponent(234);
        return !!e && e.HasBuffAuthority()
    }
    gYo(e)
    {
        switch (e)
        {
            case 2:
            case 14:
            case 24:
            case 37:
            case 38:
                return EventDefine_1.EEventName.CharOnBuffAddUITexture;
            case 39:
                return EventDefine_1.EEventName.OnRoverlikeQSkillBuff;
            case 4:
                return EventDefine_1.EEventName.CharOnBuffAddUIPrefab;
            case 5:
                return EventDefine_1.EEventName.CharOnBuffAddUIDamage;
            case 20:
                return EventDefine_1.EEventName.CharOnBuffAddRoleSideEnergyBar;
            case 22:
                return EventDefine_1.EEventName.CharOnBuffAddShowMoraleBuffTips;
            default:
                return
        }
    }
    static IsSingleInstance()
    {
        return !1
    }
}
exports.GameplayCueUIEffect = GameplayCueUIEffect;
//# sourceMappingURL=GameplayCueUIEffect.js.map
