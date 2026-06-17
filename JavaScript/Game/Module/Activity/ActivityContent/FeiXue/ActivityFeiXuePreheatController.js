"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFeiXuePreheatController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityFeiXuePreheatData_1 = require("./ActivityFeiXuePreheatData"),
    ActivitySubViewFeiXuePreheat_1 = require("./ActivitySubViewFeiXuePreheat");
class ActivityFeiXuePreheatController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.OnFeiXuePreheatInfoUpdateNotify = e => {
                var t = ActivityFeiXuePreheatController.GetActivityData();
                if (t) {
                    for (const r of e.M8g) t.UpdateFeiXuePreheatInfo(r);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                        ActivityFeiXuePreheatController.ActivityId)
                }
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_FeixueMain"
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewFeiXuePreheat_1.ActivitySubViewFeiXuePreheat
        }
        OnCreateActivityData(e) {
            return ActivityFeiXuePreheatController.ActivityId = e.s5n, new ActivityFeiXuePreheatData_1
                .ActivityFeiXuePreheatData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(25452, this.OnFeiXuePreheatInfoUpdateNotify)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(25452)
        }
        static GetActivityData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(ActivityFeiXuePreheatController
                .ActivityId);
            if (e) return e;
            Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "飞雪预热活动数据更新错误，没有活动数据:", ["ActivityId:",
                ActivityFeiXuePreheatController.ActivityId
            ])
        }
        RequestTaskReward(e, t) {
            var r, i = ActivityFeiXuePreheatController.GetActivityData();
            i && ((r = new Protocol_1.Aki.Protocol.v8g)
                .w6n = e, e = i.GetClaimableTaskIdList(), r.E8g = e, Net_1.Net.Call(19682, r, e => {
                    e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24434) : (EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                                ActivityFeiXuePreheatController.ActivityId), t?.()))
                }))
        }
        async OnOpenSubView(e) {
            var t = ActivityFeiXuePreheatController.GetActivityData();
            return t && "FeiXuePreheatMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync(
                "FeiXuePreheatMainView", t) : Promise.resolve(!1)
        }
    }(exports.ActivityFeiXuePreheatController = ActivityFeiXuePreheatController)
    .ActivityId = 0;
//# sourceMappingURL=ActivityFeiXuePreheatController.js.map
