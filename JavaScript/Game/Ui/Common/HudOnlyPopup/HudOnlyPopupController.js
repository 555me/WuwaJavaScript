"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HudOnlyPopupController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiControllerBase_1 = require("../../Base/UiControllerBase"),
    UiManager_1 = require("../../UiManager"),
    UiModel_1 = require("../../UiModel"),
    HudOnlyPopupQueue_1 = require("./HudOnlyPopupQueue");
class HudOnlyPopupController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.lB0), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ActiveBattleView, this.JDe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.lB0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, this.JDe), this.mp.Clear()
    }
    static Push(e) {
        this.mp.Push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCommon", 108, "[HudOnlyPopup] 任务入队", [
            "ViewName", e.ViewName
        ], ["DedupKey", e.DedupKey ?? ""], ["QueueLen", this.mp.Length]), this._B0()
    }
    static Cancel(e) {
        return this.mp.RemoveByKey(e)
    }
    static ClearAll() {
        this.mp.Clear()
    }
    static CanShowNow() {
        var e = UiModel_1.UiModel.NormalStack.Peek();
        return !(!e || e.Info?.Name !== UiModel_1.UiModel.MainViewName || 0 < UiModel_1.UiModel.PopList
            .length || ControllerHolder_1.ControllerHolder.MovieModeController?.IsInMovieMode() ||
            UiManager_1.UiManager.IsViewOpen("GuideFocusView"))
    }
    static _B0() {
        let e = this.mp.Length;
        for (; 0 < e-- && !this.mp.IsEmpty && this.CanShowNow();) {
            var t = this.mp.Shift();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCommon", 108, "[HudOnlyPopup] 任务出队播放", ["ViewName", t
                .ViewName
            ], ["DedupKey", t.DedupKey ?? ""]), UiManager_1.UiManager.OpenView(t.ViewName, t.ViewParam)
        }
    }
}
exports.HudOnlyPopupController = HudOnlyPopupController, (_a = HudOnlyPopupController)
    .mp = new HudOnlyPopupQueue_1.HudOnlyPopupQueue, HudOnlyPopupController.lB0 = () => {
        _a.mp.IsEmpty || _a._B0()
    }, HudOnlyPopupController.JDe = () => {
        _a.mp.IsEmpty || _a._B0()
    };
//# sourceMappingURL=HudOnlyPopupController.js.map
