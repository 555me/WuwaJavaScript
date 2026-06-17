"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleGiftController = void 0;
const SplashScreenById_1 = require("../../../../../Core/Define/ConfigQuery/SplashScreenById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    RoleGiftData_1 = require("./RoleGiftData"),
    RoleGiftUtil_1 = require("./RoleGiftUtil"),
    RoleGiftView_1 = require("./View/RoleGiftView");
class RoleGiftController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.OAp = !1, this.rJp = !1, this.nye = () => {
            var e;
            PublicUtil_1.PublicUtil.GetIsSilentLogin() ? RoleGiftUtil_1.RoleGiftUtil.Debug(
                    "RoleGift 开屏任务跳过：静默登录") : SplashScreenById_1.configSplashScreenById.GetConfig(9) ? (e =
                    this.TryGetSingleActivityData()) ? this.FAp(e) : (this.OAp = !0, RoleGiftUtil_1
                    .RoleGiftUtil.Debug("RoleGift 开屏：暂无活动数据，待活动信息更新后重试")) : RoleGiftUtil_1.RoleGiftUtil
                .Debug("RoleGift 开屏任务跳过：开屏动画表无 RoleGiftActivity 配置")
        }, this.oJp = e => {
            e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
            e && e.Type === Protocol_1.Aki.Protocol.uks.Proto_RoleGiftActivity && this.FAp(e)
        }, this.AFe = (e, t) => {
            this.OAp && e === Protocol_1.Aki.Protocol.uks.Proto_RoleGiftActivity && (RoleGiftUtil_1
                .RoleGiftUtil.Debug("RoleGift 收到 RoleGift 活动数据同步", ["activityIds", t]), this.NAp())
        }
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnReceiveActivityData, this.AFe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ActivityViewRefreshCurrent, this.oJp)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnReceiveActivityData, this.AFe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this.oJp)
    }
    NAp() {
        var e;
        this.OAp && (!PublicUtil_1.PublicUtil.GetIsSilentLogin() && SplashScreenById_1.configSplashScreenById
            .GetConfig(9) ? (e = this.TryGetSingleActivityData()) && (this.OAp = !1, this.FAp(e, !0)) : this
            .OAp = !1)
    }
    FAp(e, t = !1) {
        if (ModelManager_1.ModelManager.GameModeModel?.IsMulti) RoleGiftUtil_1.RoleGiftUtil.Debug(
            "RoleGift 开屏任务跳过：多人在线模式");
        else if (e.NeedSplash())
            if (this.rJp) RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGift 开屏任务跳过：开屏动画已入过队");
            else {
                const i = e.Id;
                e = new SplashScreenTask_1.SplashScreenTask(9, 0, () => {
                    this.rJp = !0, UiManager_1.UiManager.OpenView("RoleGiftSplashView", i)
                });
                RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGift 开屏任务入队", ["activityId", i]), ControllerHolder_1
                    .ControllerHolder.SplashScreenController.PushSplashScreenTask(e, t)
            }
        else RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGift 开屏任务跳过：无满足条件的活动")
    }
    TryGetSingleActivityData() {
        var e = Protocol_1.Aki.Protocol.uks.Proto_RoleGiftActivity,
            e = ModelManager_1.ModelManager.ActivityModel?.GetActivitiesByType(e);
        if (!e || e.length <= 0) RoleGiftUtil_1.RoleGiftUtil.Debug("GetSingleActivityData", ["reason",
            "empty_list"
        ], ["count", e?.length ?? 0]);
        else if (1 < e.length) RoleGiftUtil_1.RoleGiftUtil.Error("RoleGift multiple activity data found", [
            "count", e.length
        ]);
        else {
            e = e[0];
            if (e && e.CheckIfInOpenTime()) return RoleGiftUtil_1.RoleGiftUtil.Debug("GetSingleActivityData", [
                "reason", "ok"
            ], ["activityId", e.Id]), e
        }
    }
    OnOpenView(e) {}
    OnRegisterNetEvent() {}
    OnUnRegisterNetEvent() {}
    OnGetActivityResource(e) {
        return "UiItem_PresentMain"
    }
    OnCreateSubPageComponent(e) {
        return new RoleGiftView_1.RoleGiftView
    }
    OnCreateActivityData(e) {
        return new RoleGiftData_1.RoleGiftData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    async RoleGiftRewardRequest(e) {
        var t, i, o = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
        o && o.CheckIfInOpenTime() ? (i = new Protocol_1.Aki.Protocol.$ep, (t = o.GetRoleGiftConfigId()) <= 0 ?
            RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftRewardRequest 中断：configId无效", ["activityId", e], [
                "configId", t
            ]) : (i.gps = t, void 0 === (i = await Net_1.Net.CallAsync(29903, i)) ? RoleGiftUtil_1
                .RoleGiftUtil.Debug("RoleGiftRewardRequest 中断：响应为空", ["configId", t]) : i.Q4n !== Protocol_1
                .Aki.Protocol.Q4n.KRs ? (RoleGiftUtil_1.RoleGiftUtil.Error("RoleGiftRewardRequest 失败：错误码", [
                        "configId", t
                    ], ["Q4n", i.Q4n]), ControllerHolder_1.ControllerHolder.ErrorCodeController
                    .OpenErrorCodeTipView(i.Q4n, 15612)) : (RoleGiftUtil_1.RoleGiftUtil.Debug(
                        "RoleGiftRewardRequest 成功", ["configId", t]), o.SetHadGetReward(!0), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, o.Id),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, o
                        .Id)))) : RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftRewardRequest 中断：无数据或不在开放时间", [
            "activityId", e
        ], ["hasData", !!o])
    }
}
exports.RoleGiftController = RoleGiftController;
//# sourceMappingURL=RoleGiftController.js.map
