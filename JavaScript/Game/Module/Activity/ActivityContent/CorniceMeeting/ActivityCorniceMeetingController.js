"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityCorniceMeetingController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityCorniceMeetingData_1 = require("./ActivityCorniceMeetingData"),
    ActivitySubViewCorniceMeeting_1 = require("./ActivitySubViewCorniceMeeting");
class ActivityCorniceMeetingController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.vSn = e => {
                var t = ActivityCorniceMeetingController.GetCurrentActivityData();
                t && (t = t.GetLevelEntryData(e._ps)) && (e.tM_ && (t.MaxScore = e.SMs), t.CurrentScore = e.SMs,
                    e.iM_ && (t.RemainTime = e.ZS_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .RefreshCorniceMeetingRedDot, e._ps), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RefreshCommonActivityRedDot, ConfigManager_1.ConfigManager
                        .ActivityCorniceMeetingConfig.GetCorniceMeetingChallengeConfig(e._ps)
                        .ActivityId), UiManager_1.UiManager.OpenView("CorniceMeetingSettleView", e))
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_AbnormalData"
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(18080, this.vSn)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(18080)
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewCorniceMeeting_1.ActivitySubViewCorniceMeeting
        }
        OnCreateActivityData(e) {
            return ActivityCorniceMeetingController.ActivityId = e.s5n, new ActivityCorniceMeetingData_1
                .ActivityCorniceMeetingData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static GetCurrentActivityData() {
            return ModelManager_1.ModelManager.ActivityModel?.GetActivityById(ActivityCorniceMeetingController
                .ActivityId)
        }
        static MultiCorniceMeetingRewardRequest(e, o, a) {
            const r = {};
            o.forEach((e, t) => {
                r[t] = {
                    Cem: e
                }
            });
            var t = new Protocol_1.Aki.Protocol.mem;
            t.w6n = e, t.gem = r, Net_1.Net.Call(29384, t, e => {
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29384);
                else {
                    var t, r, i = this.GetCurrentActivityData();
                    for ([t, r] of o) {
                        for (const n of r) i.UpdateRewarded(t, n);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCorniceMeetingRedDot,
                            t)
                    }
                    a()
                }
            })
        }
        static CorniceMeetingChallengeTransRequest(e) {
            var t = new Protocol_1.Aki.Protocol.Cf_;
            t._ps = e, Net_1.Net.Call(29883, t, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && e.Q4n !== Protocol_1.Aki.Protocol.Q4n
                    .Proto_ErrPlayerIsTeleportCanNotDoTeleport && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29883)
            })
        }
    }(exports.ActivityCorniceMeetingController = ActivityCorniceMeetingController)
    .ActivityId = 0;
//# sourceMappingURL=ActivityCorniceMeetingController.js.map
