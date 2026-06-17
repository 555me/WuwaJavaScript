"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEntityActionSystem = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    FloroRanchActionBase_1 = require("../Data/ActionData/FloroRanchActionBase"),
    FloroRanchActionStopActionData_1 = require("../Data/ActionData/FloroRanchActionStopActionData"),
    FloroRanchBuffUpdateActionData_1 = require("../Data/ActionData/FloroRanchBuffUpdateActionData"),
    FloroRanchChangePointActionData_1 = require("../Data/ActionData/FloroRanchChangePointActionData"),
    FloroRanchDayStartActionData_1 = require("../Data/ActionData/FloroRanchDayStartActionData"),
    FloroRanchDebugInfoActionData_1 = require("../Data/ActionData/FloroRanchDebugInfoActionData"),
    FloroRanchEatActionData_1 = require("../Data/ActionData/FloroRanchEatActionData"),
    FloroRanchEatGroupActionData_1 = require("../Data/ActionData/FloroRanchEatGroupActionData"),
    FloroRanchEntityChangeActionData_1 = require("../Data/ActionData/FloroRanchEntityChangeActionData"),
    FloroRanchEvolveUpdateActionData_1 = require("../Data/ActionData/FloroRanchEvolveUpdateActionData"),
    FloroRanchFusionActionData_1 = require("../Data/ActionData/FloroRanchFusionActionData"),
    FloroRanchGroupActionData_1 = require("../Data/ActionData/FloroRanchGroupActionData"),
    FloroRanchResourceChangeActionData_1 = require("../Data/ActionData/FloroRanchResourceChangeActionData"),
    FloroRanchSacrificeActionData_1 = require("../Data/ActionData/FloroRanchSacrificeActionData"),
    FloroRanchSelfDefineValueActionData_1 = require("../Data/ActionData/FloroRanchSelfDefineValueActionData"),
    FloroRanchStageTributeChange_1 = require("../Data/ActionData/FloroRanchStageTributeChange"),
    FloroRanchToyLevelUpActionData_1 = require("../Data/ActionData/FloroRanchToyLevelUpActionData"),
    FloroRanchWageSettleAction_1 = require("../Data/ActionData/FloroRanchWageSettleAction"),
    FloroRanchDefine_1 = require("../FloroRanchDefine");
class FloroRanchEntityActionSystem {
    static async DayStart(a) {
        var t;
        this.o3u() && ((t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetGamePlayView())
            .SetMaskPanelActive(!0), ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnDayStart(a), this
            .vxu = new FloroRanchDayStartActionData_1.FloroRanchDayStartAction(a), await this.vxu
            .ExecuteAction(), this.vxu = void 0, await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_DAY_START_TASK_WAIT_TIME), t
            .SetMaskPanelActive(!1))
    }
    static async ExecuteActionList(a) {
        var t, o;
        this.o3u() && ((t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetGamePlayView())
            .SetMaskPanelActive(!0), o = new FloroRanchGroupActionData_1.FloroRanchGroupActionData, (this.vxu =
                o)
            .InitActionData(a), await o.ExecuteAction(), this.vxu = void 0, await ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(FloroRanchDefine_1
                .FLORO_RANCH_DAY_ACTION_WAIT_TIME), t.SetMaskPanelActive(!1))
    }
    static async ExecuteWageSettleAction(a) {
        var t;
        this.o3u() && ((t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetGamePlayView())
            .SetMaskPanelActive(!0), this.vxu = new FloroRanchWageSettleAction_1.FloroRanchWageSettleAction(a),
            await this.vxu.ExecuteAction(), this.vxu = void 0, a = ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.GetWageSettleWaitTime() + ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.GetBezierCurveTime() + ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .GetPopupRewardStayTime(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("FloroRanchGamePlay", 78,
                "ExecuteWageSettleAction 等待时间", ["speed", ModelManager_1.ModelManager.FloroRanchGamePlayModel
                    .GetTimeDilation()
                ], ["waitTime", a]), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(a), t.SetMaskPanelActive(!1))
    }
    static o3u() {
        return !this.vxu || (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
            "FloroRanchEntityActionSystem ExecuteActionList 正在执行"), !1)
    }
    static Pause() {
        this.vxu && this.vxu.Pause()
    }
    static Resume() {
        this.vxu && this.vxu.Resume()
    }
    static Exit() {
        this.vxu && (this.vxu.Exit(), this.vxu = void 0)
    }
    static CreateActionData(a) {
        switch (a.ASu) {
            case Protocol_1.Aki.Protocol.kSu.Proto_OpBuff:
                return new FloroRanchBuffUpdateActionData_1.FloroRanchBuffUpdateActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_OpUnit:
                return new FloroRanchEntityChangeActionData_1.FloroRanchEntityChangeActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_UnitResourcesChange:
                return new FloroRanchResourceChangeActionData_1.FloroRanchResourceChangeActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_Eating:
                return new FloroRanchEatGroupActionData_1.FloroRanchEatGroupActionData(a);
            case Protocol_1.Aki.Protocol.kSu.mLu:
                return new FloroRanchEvolveUpdateActionData_1.FloroRanchEvolveUpdateActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_Mix:
                return new FloroRanchFusionActionData_1.FloroRanchFusionActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_Sacrifice:
                return new FloroRanchSacrificeActionData_1.FloroRanchSacrificeActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_DebugActionInfo:
                return new FloroRanchDebugInfoActionData_1.FloroRanchDebugInfoActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_BeEat:
                return new FloroRanchEatActionData_1.FloroRanchEatActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_ChangePoint:
                return new FloroRanchChangePointActionData_1.FloroRanchChangePointActionData(a);
            case Protocol_1.Aki.Protocol.kSu.q_d:
                return new FloroRanchActionStopActionData_1.FloroRanchActionStopActionData(a);
            case Protocol_1.Aki.Protocol.kSu.OCp:
                return new FloroRanchToyLevelUpActionData_1.FloroRanchToyLevelUpActionData(a);
            case Protocol_1.Aki.Protocol.kSu.Proto_StageTributeChange:
                return new FloroRanchStageTributeChange_1.FloroRanchStageTributeChange(a);
            case Protocol_1.Aki.Protocol.kSu.bc0:
                return new FloroRanchSelfDefineValueActionData_1.FloroRanchSelfDefineValueActionData(a);
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
                        "FloroRanchEntityActionSystem CreateActionData 未知的行为类型:" + a.ASu),
                    new FloroRanchActionBase_1.FloroRanchActionDataBase(a)
        }
    }
    static DayEnd() {
        var a = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
        a && a.SetNewDayButtonActive(!0)
    }
    static async AddEntities(a) {
        var t = [];
        for (const o of a) t.push(this.AddEntity(o));
        await Promise.all(t)
    }
    static async AddEntity(a) {
        var a = ModelManager_1.ModelManager.FloroRanchGamePlayModel.AddEntity(a),
            t = a.GetUiItemComponent();
        t && 0 <= a.CheckGetComponent(0)
            .Point && await t.PlayShowAnim()
    }
    static async RemoveEntity(a) {
        var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(a);
        t ? (ModelManager_1.ModelManager.FloroRanchGamePlayModel.RemoveOwnEntityData(t), (t = t
        .GetUiItemComponent()) && await t.PlayHideAnim()) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "FloroRanchGamePlay", 78, "FloroRanchEntityActionSystem RemoveEntity 实体不存在", ["entityId", a])
    }
}(exports.FloroRanchEntityActionSystem = FloroRanchEntityActionSystem)
.vxu = void 0;
//# sourceMappingURL=FloroRanchEntityActionSystem.js.map
