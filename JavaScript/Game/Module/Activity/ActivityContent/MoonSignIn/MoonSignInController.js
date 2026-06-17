"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonSignInController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    MoonSignInData_1 = require("./MoonSignInData"),
    MoonSignInSubView_1 = require("./MoonSignInSubView");
class MoonSignInController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.JCi = e => {
                var n = MoonSignInController.GetData();
                if (n)
                    for (const t of e) t.s5n === n.UseItemId && EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RefreshCommonActivityRedDot, n.Id)
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_ActivityMoonPhase"
        }
        OnCreateSubPageComponent(e) {
            return new MoonSignInSubView_1.MoonSignInSubView
        }
        OnCreateActivityData(e) {
            return MoonSignInController.LOe = e.s5n, new MoonSignInData_1.MoonSignInData
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItemNotify, this.JCi)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemNotify, this.JCi)
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static GetData() {
            return ModelManager_1.ModelManager.ActivityModel.GetActivityById(MoonSignInController.LOe)
        }
        static MoonPhaseRandomRequest(t) {
            var e = Protocol_1.Aki.Protocol.eid.create();
            Net_1.Net.Call(16500, e, e => {
                var n;
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29044) : (n = this.GetData(), e
                        .j7n && n && (n.HaveSelectMoonPhaseSelectList.push(e.j7n), n.SelectMoonPhaseList
                            .push(e.j7n.nid), n.CurrentMoonId = e.j7n.nid), n = {
                            MoonId: e.j7n.nid,
                            Wishing: !0
                        }, UiManager_1.UiManager.OpenView("MoonSignInDetailView", n), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t)))
            })
        }
        static MoonPhaseRewardRequest(n) {
            var e = Protocol_1.Aki.Protocol.iid.create();
            Net_1.Net.Call(28076, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22730), (e = MoonSignInController
                        .GetData()) && (e.MoonGrandReward = !0), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.MoonSignRewardRefresh), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.RefreshCommonActivityRedDot, n))
            })
        }
    }(exports.MoonSignInController = MoonSignInController)
    .LOe = 0;
//# sourceMappingURL=MoonSignInController.js.map
