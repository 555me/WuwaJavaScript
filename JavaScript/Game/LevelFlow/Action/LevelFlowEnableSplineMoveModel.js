"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowEnableSplineMoveModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Global_1 = require("../../Global"),
    LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase"),
    CHECK_BASE_CHARACTER_INTERVAL = 500;
class LevelFlowEnableSplineMoveModel extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.jwu = void 0, this.nx = void 0, this.dea = void 0, this.gea = () => {
            Global_1.Global.BaseCharacter?.IsValid() && (TimerSystem_1.GameplayTimerSystem.Remove(this.dea),
                this.Execute())
        }
    }
    Init(e, t) {
        return this.jwu = e, this.nx = t, this
    }
    OnExecute() {
        var e, t = this.jwu.Config,
            i = this.nx;
        i instanceof LevelGeneralContextDefine_1.TriggerContext && (l = i.TriggerEntityId ? EntitySystem_1
            .EntitySystem.Get(i.TriggerEntityId) : void 0, e = i.OtherEntityId ? EntitySystem_1.EntitySystem
            .Get(i.OtherEntityId) : void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelEvent", 39,
            "EnableSplineMoveModel: Trigger触发", ["TargetType", t.Target.Type], ["SplineMoveType", t.Type], [
                "SplineEntityId", t.SplineEntityId
            ], ["TriggerEntity", l?.GetComponent(0)
                ?.GetPbDataId()
            ], ["OtherEntity", e?.GetComponent(0)
                ?.GetPbDataId()
            ]);
        let o = void 0;
        switch (t.Target.Type) {
            case "Triggered":
                if (i instanceof LevelGeneralContextDefine_1.TriggerContext) {
                    if ((o = EntitySystem_1.EntitySystem.Get(i.OtherEntityId))
                        ?.Valid) break;
                    Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 6,
                        "EnableSplineMoveModel: 未找到合法的触发者实体", ["Type", t.Target.Type], ["ContextType", i
                            .Type
                        ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 6,
                    "EnableSplineMoveModel: Triggered类型必须对应TriggerContext", ["Type", t.Target.Type], [
                        "ContextType", i.Type
                    ]);
                return void this.FinishExecute(!1);
            case "Player":
                if (!Global_1.Global.BaseCharacter?.IsValid()) return void(this.dea || (this.dea = TimerSystem_1
                    .GameplayTimerSystem.Forever(this.gea, CHECK_BASE_CHARACTER_INTERVAL)));
                o = Global_1.Global.BaseCharacter.GetEntityNoBlueprint();
                break;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 6,
                    "EnableSplineMoveModel不接受此对象类型", ["Type", t.Target.Type]), void this.FinishExecute(!1)
        }
        var l = o?.GetComponent(120);
        l?.Valid ? ("Open" === t.Type ? l.StartSplineMove(t.SplineEntityId, t.Pattern) : l.EndSplineMove(t
            .SplineEntityId), this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
}
exports.LevelFlowEnableSplineMoveModel = LevelFlowEnableSplineMoveModel;
//# sourceMappingURL=LevelFlowEnableSplineMoveModel.js.map
