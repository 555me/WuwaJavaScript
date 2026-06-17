"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    AnniversaryActivityData_1 = require("./AnniversaryActivityData"),
    AnniversaryActivitySubView_1 = require("./AnniversaryActivitySubView");
class AnniversaryActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.LOe = 0, this.Hoo = !1, this.NCp = new Set, this.VCp = !1, this.$5e = () => {
            this.Hoo = !0, this.CheckOpenActivity()
        }, this.HCp = e => {
            if (0 !== this.LOe) {
                0 === this.NCp.size && this.jCp();
                for (const t of e)
                    if (this.NCp.has(t)) {
                        this.CheckOpenActivity(!0);
                        break
                    }
            }
        }, this.wNe = e => {
            var t;
            0 !== this.LOe && e !== this.LOe && (t = ModelManager_1.ModelManager.ActivityModel
                    ?.GetActivityById(this.LOe)) && t.IsRelativeActivityId(e) && TimerSystem_1
                .GameplayTimerSystem.Delay(() => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                        this.LOe)
                }, TimerSystem_1.MIN_TIME)
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiView_AnniversaryCelebrationMain"
    }
    OnCreateSubPageComponent(e) {
        return new AnniversaryActivitySubView_1.AnniversaryActivitySubView
    }
    OnCreateActivityData(e) {
        return this.LOe = e.s5n, this.CheckOpenActivity(), new AnniversaryActivityData_1.AnniversaryActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.$5e),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityOpen, this.HCp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.$5e),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityOpen, this.HCp), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    RequestThemePersonalScore(t) {
        const r = t.GetPersonalCanReceiveRewardIds();
        var e;
        r && 0 !== r.length && ((e = Protocol_1.Aki.Protocol.WkC.create())
            .BVn = r, Net_1.Net.Call(19632, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16471) : (t
                        .UpdatePersonalRewardIds(r), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnAnniversaryActivityRewardUpdate), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t
                            .Id)))
            }))
    }
    RequestThemeWorldScore(t) {
        const r = t.GetWorldCanReceiveRewardIds();
        var e;
        r && 0 !== r.length && ((e = Protocol_1.Aki.Protocol.QkC.create())
            .BVn = r, Net_1.Net.Call(22167, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22206) : (t
                        .UpdateWorldRewardIds(r), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnAnniversaryActivityRewardUpdate), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t
                            .Id)))
            }))
    }
    jCp() {
        this.NCp.clear();
        var e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig?.GetAnniversaryEntranceAll();
        if (e)
            for (const t of e) this.NCp.add(t.ActivityId)
    }
    SetCheckedOpenActivity(e) {
        this.VCp = e
    }
    CheckOpenActivity(t) {
        if (!PublicUtil_1.PublicUtil.GetIsSilentLogin() && 0 !== this.LOe && this.Hoo && !ControllerHolder_1
            .ControllerHolder.GameModeController.IsInInstance() && !this.VCp) {
            var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig?.GetAnniversaryEntranceAll();
            if (r) {
                var i = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                    .Proto_AnniversaryActivityFirstClick);
                let e = !1;
                for (const o of r) {
                    var n = ModelManager_1.ModelManager.ActivityModel.GetActivityById(o.ActivityId);
                    if (n && !i.Has(o.ActivityId)) {
                        e = !0;
                        break
                    }
                }
                e && (this.VCp = !0, r = new SplashScreenTask_1.SplashScreenTask(8, 0, () => {
                    this.VCp = !1, TimerSystem_1.GameplayTimerSystem.Delay(() => {
                        ControllerHolder_1.ControllerHolder.ActivityController
                            .OpenActivityById(this.LOe)
                    }, 100)
                }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(r,
                    t))
            }
        }
    }
}
exports.AnniversaryActivityController = AnniversaryActivityController;
//# sourceMappingURL=AnniversaryActivityController.js.map
