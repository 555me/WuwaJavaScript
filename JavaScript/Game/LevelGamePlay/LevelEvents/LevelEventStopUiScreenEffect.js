"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventStopUiScreenEffect = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventStopUiScreenEffect extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r) {
        ResourceSystem_1.ResourceSystem.CheckAssetLoaded(e.EffectDaPath, UE.EffectScreenPlayData_C) ? (
            ModelManager_1.ModelManager.ScreenEffectModel?.EndScreenEffectByPath(e.EffectDaPath), this
            .IsAsync ? this.FinishExecute(!0) : (e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(e
                .EffectDaPath, UE.EffectScreenPlayData_C)) ? (e = e.End * CommonDefine_1
                .MILLIONSECOND_PER_SECOND) < TimerSystem_1.MIN_TIME ? this.FinishExecute(!0) : TimerSystem_1
            .GameplayTimerSystem.Delay(() => {
                this.FinishExecute(!0)
            }, e) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 39,
                "[LevelEventStopUiScreenEffect] 特效资源未加载, 无法获取End时间"), this.FinishExecute(!0))) : (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("LevelEvent", 39, "[LevelEventStopUiScreenEffect] 特效资源未加载"),
            this.FinishExecute(!0))
    }
}
exports.LevelEventStopUiScreenEffect = LevelEventStopUiScreenEffect;
//# sourceMappingURL=LevelEventStopUiScreenEffect.js.map
