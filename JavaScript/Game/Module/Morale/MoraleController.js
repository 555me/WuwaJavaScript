"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoraleController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    MORALE_CHARACTER_BUFF_TIPS_PARAM = "0";
class MoraleController extends UiControllerBase_1.UiControllerBase {
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItemNotify, this.oiu), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountRefresh, this.niu), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnResponseCommonItemFinished, this.nCd), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnMoraleActiveChanged, this.k$1), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnMoraleSumLevelChanged, this.siu), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.CharOnBuffAddShowMoraleBuffTips, this._fu), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OpenTreasureBox, this.nDu)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemNotify, this.oiu),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountRefresh, this.niu),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnResponseCommonItemFinished, this.nCd),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleActiveChanged, this.k$1),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleSumLevelChanged, this.siu),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnBuffAddShowMoraleBuffTips, this
                ._fu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenTreasureBox, this.nDu)
        }
        static async RequestProgressReward(e) {
            var o = Protocol_1.Aki.Protocol.F91.create(),
                e = (o.BVn = e ?? [], Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 69, "F91", ["", o]),
                    await Net_1.Net.CallAsync(18430, o));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 69, "N91", ["", e]), ControllerHolder_1
                .ControllerHolder.ErrorCodeController.CheckErrorCode(e, 22133) || ModelManager_1.ModelManager
                .MoraleModel?.ProtoProgressRewardResponse(e)
        }
        static async RequestGetPlayerMoraleAreaId() {
            var e = Protocol_1.Aki.Protocol.duu.create(),
                e = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 69, "duu", ["", e]), await Net_1.Net
                    .CallAsync(17183, e));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 69, "muu", ["", e]), ModelManager_1.ModelManager
                .MoraleModel?.ProtoMoralePosResponse(e)
        }
        static async RequestGetExplorerBoxTrackList(e) {
            var o = Protocol_1.Aki.Protocol.pUu.create(),
                e = (o.puu = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Morale", 69, "pUu", ["", o]), await Net_1
                    .Net.CallAsync(27708, o));
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Morale", 69, "vUu", ["", e]), ControllerHolder_1
                .ControllerHolder.ErrorCodeController.CheckErrorCode(e, 26122) || ModelManager_1.ModelManager
                .MoraleModel?.ProtoMoraleTreasureBoxTraceResponse(e)
        }
    }(exports.MoraleController = MoraleController)
    .k$1 = e => {
        e && ModelManager_1.ModelManager.MoraleModel?.InitData()
    }, MoraleController.siu = (e, o, t, r) => {
        e !== o && ModelManager_1.ModelManager.MoraleModel?.CheckSumLevelChanged(e, o), 0 === t && 0 === r || (e = Math
            .max(e + t, o)) !== (t = o + r) && ModelManager_1.ModelManager.MoraleModel?.CheckSumLevelChanged(e, t)
    }, MoraleController.oiu = e => {
        e = e.find(e => ModelManager_1.ModelManager.MoraleModel?.IsProgressScoreId(e.s5n));
        e && ModelManager_1.ModelManager.MoraleModel.CheckProgressScoreChange(e.s5n, e.m9n)
    }, MoraleController.niu = (e, o, t) => {
        ModelManager_1.ModelManager.MoraleModel?.IsProgressScoreId(e.s5n) && ModelManager_1.ModelManager.MoraleModel
            .CheckProgressScoreChange(e.s5n, o - t, o)
    }, MoraleController.nCd = () => {
        ModelManager_1.ModelManager.MoraleModel?.IsInitData && ModelManager_1.ModelManager.MoraleModel
            .UpdateProgressScore()
    }, MoraleController._fu = (e, o, t, r) => {
        t && o.Parameters[0] === MORALE_CHARACTER_BUFF_TIPS_PARAM && (t = o.Parameters[1] ?? 0) && (o = Number(t)) &&
            ModelManager_1.ModelManager.MoraleModel?.TryAddAreaBuffActiveState(o)
    }, MoraleController.nDu = e => {
        ModelManager_1.ModelManager.MoraleModel?.CheckExplorerBoxOpen(e)
    };
//# sourceMappingURL=MoraleController.js.map
