"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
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
        super(...arguments), this.LOe = 0, this.Hoo = !1, this.$5e = () => {
            this.Hoo = !0, this.s8C()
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
        return this.LOe = e.s5n, this.s8C(), new AnniversaryActivityData_1.AnniversaryActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.$5e)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.$5e)
    }
    RequestThemePersonalScore(t) {
        const r = t.GetPersonalCanReceiveRewardIds();
        var e;
        r && 0 !== r.length && ((e = Protocol_1.Aki.Protocol.VUC.create()).BVn = r, Net_1.Net.Call(18241, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22577) : (t.UpdatePersonalRewardIds(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)))
        }))
    }
    RequestThemeWorldScore(t) {
        const r = t.GetWorldCanReceiveRewardIds();
        var e;
        r && 0 !== r.length && ((e = Protocol_1.Aki.Protocol.jUC.create()).BVn = r, Net_1.Net.Call(17158, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16926) : (t.UpdateWorldRewardIds(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)))
        }))
    }
    s8C() {
        if (!PublicUtil_1.PublicUtil.GetIsSilentLogin() && 0 !== this.LOe && this.Hoo && !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) {
            var t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig?.GetAnniversaryEntranceAll();
            if (t) {
                var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_AnniversaryActivityFirstClick);
                let e = !1;
                for (const i of t) {
                    var n = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i.ActivityId);
                    if (n && n.IsUnLock() && !r.Has(i.Id)) {
                        e = !0;
                        break
                    }
                }
                e && (t = new SplashScreenTask_1.SplashScreenTask(8, 0, () => {
                    ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.LOe)
                }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(t))
            }
        }
    }
}
exports.AnniversaryActivityController = AnniversaryActivityController;
//# sourceMappingURL=AnniversaryActivityController.js.map