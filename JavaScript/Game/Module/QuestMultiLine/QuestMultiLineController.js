"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager");
class QuestMultiLineController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.uqd(), !0
    }
    static OnClear() {
        return this.gbp(), !0
    }
    static OpenViewWithTestData() {
        this.OpenQuestMultiLineView(0, !0)
    }
    static async SendSelectBranchRequest(e, t) {
        e = Protocol_1.Aki.Protocol.sCp.create({
            gCp: e,
            fCp: t
        }), t = await Net_1.Net.CallAsync(15521, e);
        t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 15471) : ModelManager_1.ModelManager
            .QuestMultiLineModel.RefreshOneBranchPage(t.CCp))
    }
    static async OpenQuestMultiLineView(e = 0, t = !1, r = !1) {
        e = 0 === e ? ModelManager_1.ModelManager.QuestMultiLineModel?.GetLastUnlockTimePoint()
            ?.Id ?? 0 : e, e = {
                TimePoints: ModelManager_1.ModelManager.QuestMultiLineModel?.GetQuestTimePoints() ?? [],
                ShowTimePointId: e,
                PlayTimePointComponentAnim: t
            };
        if (!r) return UiManager_1.UiManager.OpenViewAsync("QuestMultiLineView", e);
        UiManager_1.UiManager.OpenViewByPlot("QuestMultiLineView", e)
    }
    static async OpenQuestMultiLineTipsViewAsync(e, t = !1, r = !1) {
        e = {
            TimePointId: e,
            EnableAnimation: r
        };
        return t ? (UiManager_1.UiManager.OpenViewByPlot("QuestMultiLineTipsView", e), !0) : !!await UiManager_1
            .UiManager.OpenViewAsync("QuestMultiLineTipsView", e)
    }
    static uqd() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnterGameSuccess, this.TJt), Net_1.Net.Register(
            24296, this.fbp)
    }
    static gbp() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnterGameSuccess, this.TJt), Net_1.Net
            .UnRegister(24296)
    }
    static async RequestQuestBranchData() {
        var e = Protocol_1.Aki.Protocol.oCp.create(),
            e = await Net_1.Net.CallAsync(17117, e);
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22986) : e.mCp && ModelManager_1.ModelManager
            .QuestMultiLineModel.SetData(e.mCp))
    }
}
exports.QuestMultiLineController = QuestMultiLineController, (_a = QuestMultiLineController)
    .fbp = e => {
        e.mCp && ModelManager_1.ModelManager.QuestMultiLineModel.AddData(e.mCp)
    }, QuestMultiLineController.TJt = () => {
        _a.RequestQuestBranchData()
    };
//# sourceMappingURL=QuestMultiLineController.js.map
