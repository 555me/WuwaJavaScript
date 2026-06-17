"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPlayWalkingOverlayMontage = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PlayMontageUtils_1 = require("../../NewWorld/Character/Npc/Logics/PlayMontageUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPlayWalkingOverlayMontage extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.gLe = void 0, this.sDe = void 0, this.Dud = 0, this.zpe = (e, t) => {
            this.sDe === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 26,
                    "实体被移除，PlayRegisteredMontaged保底结束", ["PbDataId", t.PbDataId]), EventSystem_1
                .EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity, this.zpe) &&
                EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName
                    .RemoveEntity, this.zpe), this.Dud && PlayMontageUtils_1.PlayMontageUtils
                .ClearAndStopMontage(this.Dud), this.FinishExecute(!0))
        }
    }
    ExecuteNew(e, t) {
        this.gLe = e, this.CreateWaitEntityTask(e.EntityId)
    }
    ExecuteWhenEntitiesReady() {
        var e, t;
        this.gLe && (e = (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.gLe.EntityId))
            ?.Entity?.GetComponent(191), t) && e && (this.sDe = t, t = new PlayMontageUtils_1
            .PlayMontageConfig(this.gLe.RepeatTimes, this.gLe.LoopDuration), this.Dud = PlayMontageUtils_1
            .PlayMontageUtils.LoadAndPlayMontageByOverlapId(e, this.gLe.OverlapMontageId, t), Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("LevelEvent", 42, "[OverlayMontage] 开始播放", ["PbDataId", this
            .gLe.EntityId
        ], ["Uid", this.Dud]), this.FinishExecute(!0)
    }
    OnReset() {
        this.Dud && PlayMontageUtils_1.PlayMontageUtils.ClearAndEndMontage(this.Dud), this.gLe = void 0, this
            .sDe = void 0, this.Dud = 0
    }
}
exports.LevelEventPlayWalkingOverlayMontage = LevelEventPlayWalkingOverlayMontage;
//# sourceMappingURL=LevelEventPlayWalkingOverlayMontage.js.map
