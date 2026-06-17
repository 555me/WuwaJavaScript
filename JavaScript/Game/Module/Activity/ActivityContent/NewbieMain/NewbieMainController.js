"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewbieMainController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    NewbieMainData_1 = require("./NewbieMainData"),
    NewbieMainSubView_1 = require("./NewbieMainSubView");
class NewbieMainController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.C30 = e => {
            var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e.w6n);
            t && (e.PP0 && t.UpdateTabs(e.PP0), void 0 !== e.UP0 && t.UpdateProgressScore(e.UP0),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t
                    .Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnNewbieMainTaskUpdate))
        }
    }
    OnInit() {
        return !0
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_NewcomerMainSignin"
    }
    OnCreateSubPageComponent(e) {
        return new NewbieMainSubView_1.NewbieMainSubView
    }
    OnCreateActivityData(e) {
        return new NewbieMainData_1.NewbieMainData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(23479, this.C30)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(23479)
    }
    static async RequestFetchScoreRewardAsync(e, t) {
        var r = Protocol_1.Aki.Protocol.pP0.create(),
            r = (r.w6n = e, r.sym = t, await Net_1.Net.CallAsync(19998, r));
        return !!r && (r.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(r.Cvs, 24944), !1) : ((r = ModelManager_1
            .ModelManager.ActivityModel.GetActivityById(e)) && r.AddTakenScoreRewardIds(t), !0))
    }
}
exports.NewbieMainController = NewbieMainController;
//# sourceMappingURL=NewbieMainController.js.map
