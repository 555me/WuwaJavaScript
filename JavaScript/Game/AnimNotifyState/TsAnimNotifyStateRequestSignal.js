"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyStateRequestSignal extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.Signal = 0
    }
    Constructor() {}
    K2_NotifyBegin(e, r, t) {
        e = e?.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId),
            a = e?.Entity?.GetComponent(334),
            o = e?.Entity?.GetComponent(332);
        if (!a || !o) return !1;
        a = o.GetHoldingHandsOtherEntity(), o = a?.GetComponent(0), a = a?.GetComponent(334);
        if (!a || !o) return !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 50, "[InteractivePerform] 尝试请求交互表现", ["Source",
            e.PbDataId
        ], ["Target", o.GetPbDataId()], ["Signal", this.Signal], ["Context", r?.GetName()]);
        o = {
            Signal: this.Signal,
            Source: e.Entity
        };
        return a.AddRequestSignal(o), !0
    }
    K2_NotifyEnd(e, r) {
        var t, e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (t = (e = ModelManager_1.ModelManager.CreatureModel
                .GetEntityById(e.EntityId))
            ?.Entity?.GetComponent(334), e = e?.Entity?.GetComponent(332), !(!t || !e || !(t = e
                .GetHoldingHandsOtherEntity()
                ?.GetComponent(334)) || (t.RemoveRequestSignal(this.Signal), 0)))
    }
    GetNotifyName() {
        return "请求交互动作"
    }
}
exports.default = TsAnimNotifyStateRequestSignal;
//# sourceMappingURL=TsAnimNotifyStateRequestSignal.js.map
