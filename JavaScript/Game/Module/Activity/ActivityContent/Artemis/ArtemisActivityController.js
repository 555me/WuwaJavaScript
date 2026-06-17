"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ArtemisActivityData_1 = require("./ArtemisActivityData"),
    ArtemisSubView_1 = require("./ArtemisSubView");
class ArtemisActivityController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.tef = e => {
                var t;
                e && ((t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e.w6n))
                    ?.SetUnlockIndex(e.CIf), t?.SetRewardedIndex(e.pIf), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.RefreshCommonActivityRedDot, e.w6n), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnArtemisStateRefresh))
            }
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(15875, this.tef)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(15875)
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_AimisActivityMain"
        }
        OnCreateSubPageComponent(e) {
            return new ArtemisSubView_1.ArtemisSubView
        }
        OnCreateActivityData(e) {
            return new ArtemisActivityData_1.ArtemisActivityData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static RequestArtemisStatus(t, r, i) {
            var e = Protocol_1.Aki.Protocol.XEm.create();
            e.w6n = t.GetCacheActivityId, e.c5n = r, Net_1.Net.Call(25159, e, e => {
                i && i(void 0 === e || e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs), e && (e.fMs ===
                    Protocol_1.Aki.Protocol.Q4n.KRs ? (t?.SetRewardedIndex(r), EventSystem_1.EventSystem
                        .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t
                            .GetCacheActivityId), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnArtemisStateRefresh)) : ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.fMs, 24042))
            })
        }
    }(exports.ArtemisActivityController = ArtemisActivityController)
    .CurrentDayIndex = 0;
//# sourceMappingURL=ArtemisActivityController.js.map
