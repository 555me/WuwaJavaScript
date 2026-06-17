"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnableSplineMoveModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    CHECK_BASE_CHARACTER_INTERVAL = 500;
class LevelEventEnableSplineMoveModel extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.jwu = void 0, this.dea = void 0, this.Cea = new Array, this.gea = () => {
            if (Global_1.Global.BaseCharacter?.IsValid()) {
                TimerSystem_1.GameplayTimerSystem.Remove(this.dea), this.dea = void 0;
                for (var [e, t] of this.Cea) this.ExecuteNew(e, t);
                this.Cea.length = 0
            }
        }
    }
    ExecuteNew(i, n) {
        if (i) {
            this.jwu = i;
            var s, o = this.jwu.Config;
            n instanceof LevelGeneralContextDefine_1.TriggerContext && (r = n.TriggerEntityId ? EntitySystem_1
                .EntitySystem.Get(n.TriggerEntityId) : void 0, s = n.OtherEntityId ? EntitySystem_1
                .EntitySystem.Get(n.OtherEntityId) : void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                "LevelEvent", 39, "EnableSplineMoveModel: Trigger触发", ["TargetType", o.Target.Type], [
                    "SplineMoveType", o.Type
                ], ["SplineEntityId", o.SplineEntityId], ["TriggerEntity", r?.GetComponent(0)
                    ?.GetPbDataId()
                ], ["OtherEntity", s?.GetComponent(0)
                    ?.GetPbDataId()
                ]);
            let e = void 0,
                t = !1;
            switch (o.Target.Type) {
                case "Triggered":
                    if (n instanceof LevelGeneralContextDefine_1.TriggerContext) {
                        if ((e = EntitySystem_1.EntitySystem.Get(n.OtherEntityId))
                            ?.Valid) break;
                        Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 6,
                            "EnableSplineMoveModel: 未找到合法的触发者实体", ["Type", o.Target.Type], ["ContextType", n
                                .Type
                            ])
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 6,
                        "EnableSplineMoveModel: Triggered类型必须对应TriggerContext", ["Type", o.Target.Type], [
                            "ContextType", n.Type
                        ]);
                    return void this.FinishExecute(!1);
                case "Player":
                    if (!Global_1.Global.BaseCharacter?.IsValid()) return this.Cea.push([i, n]), void(this
                        .dea || (this.dea = TimerSystem_1.GameplayTimerSystem.Forever(this.gea,
                            CHECK_BASE_CHARACTER_INTERVAL)));
                    e = Global_1.Global.BaseCharacter.GetEntityNoBlueprint(), t = 1 === o.Target
                        .PlayerTargetType;
                    break;
                default:
                    return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 6,
                        "EnableSplineMoveModel不接受此对象类型", ["Type", o.Target.Type]), void this.FinishExecute(!
                        1)
            }
            var r = e?.GetComponent(120);
            r?.Valid ? ("Open" === o.Type ? r.StartSplineMove(o.SplineEntityId, o.Pattern, t) : r.EndSplineMove(
                o.SplineEntityId), this.FinishExecute(!0)) : this.FinishExecute(!1)
        } else this.FinishExecute(!1)
    }
    OnReset() {
        this.jwu = void 0
    }
    OnUpdateGuarantee() {
        if (this.jwu) {
            var e = {
                Name: "DisableSplineMoveModel",
                Params: {
                    Config: {
                        Type: "Close",
                        Target: this.jwu.Config.Target,
                        SplineEntityId: this.jwu.Config.SplineEntityId
                    }
                }
            };
            switch (this.jwu.Config.Type) {
                case "Open":
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, this.Type, this
                        .BaseContext, e, !0);
                    break;
                case "Close":
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemGuaranteeAction, this.Type, this
                        .BaseContext, e, !0)
            }
        }
    }
}
exports.LevelEventEnableSplineMoveModel = LevelEventEnableSplineMoveModel;
//# sourceMappingURL=LevelEventEnableSplineMoveModel.js.map
