"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateRequestSignal extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Signal = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, r, t)
    {
        e = e?.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId);
        a = e?.Entity?.GetComponent(341);
        s = e?.Entity?.GetComponent(339);
        if (!a || !s) return !1;
        a = s.GetHoldingHandsOtherEntity();
        s = a?.GetComponent(0);
        a = a?.GetComponent(341);
        if (!a || !s) return !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 51, "[InteractivePerform] 尝试请求交互表现", ["Source", e.PbDataId], ["Target";
s.GetPbDataId()], ["Signal";
this.Signal], ["Context", r?.GetName()]);
        s = {
            Signal: this.Signal,
            Source: e.Entity
        };
        return a.AddRequestSignal(s), !0
    }
    K2_NotifyEnd(e, r)
    {
        var t;
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (t = (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId))?.Entity?.GetComponent(341); e = e?.Entity?.GetComponent(339), !(!t || !e || !(t = e.GetHoldingHandsOtherEntity()?.GetComponent(341)) || (t.RemoveRequestSignal(this.Signal), 0)))
    }
    GetNotifyName()
    {
        return "请求交互动作"
    }
}
exports.default = TsAnimNotifyStateRequestSignal;
//# sourceMappingURL=TsAnimNotifyStateRequestSignal.js.map
