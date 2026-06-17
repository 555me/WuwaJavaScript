"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewcomerJourneyController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityNewcomerJourneyData_1 = require("./ActivityNewcomerJourneyData"),
    ActivitySubViewNewcomerJourney_1 = require("./ActivitySubViewNewcomerJourney");
class ActivityNewcomerJourneyController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.OAp = !1, this.AFe = (e, t) => {
                this.OAp && e === Protocol_1.Aki.Protocol.uks.Proto_NewbieAdventureV2 && (PublicUtil_1
                    .PublicUtil.GetIsSilentLogin() ? this.OAp = !1 : (e = this
                .TryGetSignInActivityData()) && this.eF0(e))
            }, this.nye = () => {
                var e;
                PublicUtil_1.PublicUtil.GetIsSilentLogin() || ((e = this.TryGetSignInActivityData()) ? this.eF0(
                    e) : this.OAp = !0)
            }, this.tF0 = e => {
                ModelManager_1.ModelManager.ActivityModel.GetActivityById(e.w6n)
                    .UpdateChapterData(e.h8n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .ActivityViewRefreshCurrent, e.w6n), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RefreshCommonActivityRedDot, e.w6n)
            }
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.OnReceiveActivityData, this.AFe)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnReceiveActivityData, this.AFe)
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(16138, this.tF0)
        }
        TryGetSignInActivityData() {
            var t = Protocol_1.Aki.Protocol.uks.Proto_Sign,
                t = ModelManager_1.ModelManager.ActivityModel?.GetActivitiesByType(t);
            if (t && !(t.length <= 0)) {
                let e = void 0;
                for (const o of t) {
                    var r = ConfigManager_1.ConfigManager.ActivitySevenDaySignConfig.GetActivitySignById(o.Id);
                    if (r && 3 === r.Type) {
                        e = o;
                        break
                    }
                }
                if (e && e.CheckIfInOpenTime()) return e
            }
        }
        eF0(e, t = !1) {
            var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .NewcomerSplashView) ?? !1;
            if (!r) {
                const o = e.Id;
                r = new SplashScreenTask_1.SplashScreenTask(10, 0, () => {
                    UiManager_1.UiManager.OpenView("NewcomerSplashView", o), LocalStorage_1.LocalStorage
                        .SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.NewcomerSplashView, !0)
                });
                ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(r, t)
            }
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(16138)
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_NewcomerExperienceMain"
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewNewcomerJourney_1.ActivitySubViewNewcomerJourney
        }
        OnCreateActivityData(e) {
            return ActivityNewcomerJourneyController.LOe = e.s5n, new ActivityNewcomerJourneyData_1
                .ActivityNewcomerJourneyData
        }
        static GetNewcomerJourneyData() {
            return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static GetTaskReward(e, t) {
            var r = Protocol_1.Aki.Protocol.hP0.create();
            r.w6n = e, r.B6n = t, Net_1.Net.Call(20673, r, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23937)
            })
        }
        static GetChapterReward(e, t) {
            var r = Protocol_1.Aki.Protocol._P0.create();
            r.w6n = e, r.g4c = t, Net_1.Net.Call(29212, r, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29280)
            })
        }
        static GetSelectRole(e, t, r) {
            var o = Protocol_1.Aki.Protocol.cP0.create();
            o.w6n = e, o.g4c = t, o.Q6n = r, Net_1.Net.Call(16009, o, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27517)
            })
        }
    }(exports.ActivityNewcomerJourneyController = ActivityNewcomerJourneyController)
    .LOe = 0;
//# sourceMappingURL=ActivityNewcomerJourneyController.js.map
