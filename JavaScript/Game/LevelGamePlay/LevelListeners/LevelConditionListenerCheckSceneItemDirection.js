"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckSceneItemDirection = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckSceneItemDirection extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.Zge = (...e) => {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName
                .OnSceneItemRotateStopped, ...e))
        }, this.fMm = void 0, this.kHa = void 0
    }
    OnListen(e, t, i) {
        "Target" === e.Target.Type ? this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId(
            "LevelConditionListenerCheckSceneItemDirection", e.Target.EntityId, () => {
                this.kHa = void 0, this.fMm = LevelGamePlayUtils_1.LevelGamePlayUtils
                    .GetEntityHandleByCheckTargetEntityConfig(e.Target, void 0, i)
                    ?.Entity, this.pMm()
            }, void 0, !1, !0) : (this.fMm = LevelGamePlayUtils_1.LevelGamePlayUtils
            .GetEntityHandleByCheckTargetEntityConfig(e.Target, void 0, i)
            ?.Entity, this.pMm())
    }
    pMm() {
        this.fMm?.Valid ? EventSystem_1.EventSystem.HasWithTarget(this.fMm, EventDefine_1.EEventName
                .OnSceneItemRotateStopped, this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this,
                this.fMm, EventDefine_1.EEventName.OnSceneItemRotateStopped, this.Zge) : Log_1.Log
        .CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体朝向条件监听失败: 实体无效")
    }
    OnUnListen() {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.kHa && this.kHa.Cancel(), this.kHa = void 0
    }
}
exports.LevelConditionListenerCheckSceneItemDirection = LevelConditionListenerCheckSceneItemDirection;
//# sourceMappingURL=LevelConditionListenerCheckSceneItemDirection.js.map
