"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorDecalLinkController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    MotorDecalLinkData_1 = require("./MotorDecalLinkData"),
    MotorDecalLinkUtil_1 = require("./MotorDecalLinkUtil"),
    MotorDecalLinkView_1 = require("./View/MotorDecalLinkView");
class MotorDecalLinkController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.dzC = e => {
            var t = e.vlu?.s5n;
            if (void 0 !== t) {
                var r = ModelManager_1.ModelManager.ActivityModel?.GetCurrentActivitiesByType(Protocol_1.Aki
                    .Protocol.uks.Proto_MotorDecalActivity);
                if (r)
                    for (const n of r) {
                        var o = n;
                        if (o.ContainsTaskId(t)) return o.OnTaskUpdateNotify(e), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, o.Id),
                            void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RefreshCommonActivityRedDot, o.Id)
                    }
            }
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(19723, this.dzC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(19723)
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiView_MotoLinkageActivityMain33"
    }
    OnCreateSubPageComponent(e) {
        return new MotorDecalLinkView_1.MotorDecalLinkView
    }
    OnCreateActivityData(e) {
        return new MotorDecalLinkData_1.MotorDecalLinkData(e.s5n)
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    async RequestRandomMotorIpAndRefreshView(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
        if (t && t.CheckIfInOpenTime() && t.IsUnLock()) {
            var r = new Protocol_1.Aki.Protocol.v$C;
            r.w6n = e;
            const o = await Net_1.Net.CallAsync(28710, r);
            void 0 !== o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 15320) : (MotorDecalLinkUtil_1
                    .MotorDecalLinkUtil.Debug("随机IP结果", ["response.Proto_MotorIp", o.qLm]), e = t
                    .MainViewModel.IpList.findIndex(e => e.IpId === o.qLm), t.MainViewModel.SelectIpIndex(
                        0 <= e ? e : 0)))
        }
    }
    async ReceiveRewardByIpRequest(e, t) {
        var r, e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
        MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("ReceiveRewardByIpRequest", ["ipId", t]), e && e
            .CheckIfInOpenTime() && ((r = new Protocol_1.Aki.Protocol.f$C)
                .qLm = t, void 0 !== (r = await Net_1.Net.CallAsync(26765, r))) && (r.Q4n !== Protocol_1.Aki
                .Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(r.Q4n, 21976) : (MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("领奖请求", [
                        "requestIpId", t
                    ], ["successTaskIds", r.BVn]), e.OnRewardReceiveByTaskIds(r.BVn ?? []), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, e.Id), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e.Id)))
    }
    OnFirstRead(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
        t && (t.SetHasFirstRead(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, e))
    }
}
exports.MotorDecalLinkController = MotorDecalLinkController;
//# sourceMappingURL=MotorDecalLinkController.js.map
