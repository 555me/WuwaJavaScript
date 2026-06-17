"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityMotorDevelopController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityMotorDevelopData_1 = require("./ActivityMotorDevelopData"),
    ActivitySubViewMotorDevelop_1 = require("./ActivitySubViewMotorDevelop"),
    FIRSTUNLOCK = 2;
class ActivityMotorDevelopController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.OnMotorDevelopTaskUpdateNotify = e => {
                var t = ActivityMotorDevelopController.GetActivityData();
                t && (t.UpdateMotorDevelopTask(e.vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnMotorDevelopTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshCommonActivityRedDot, ActivityMotorDevelopController.ActivityId))
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_ActivityMotoCultivate"
        }
        OnActivityFirstUnlock(e) {
            e.SetActivityFirstUnlockUnReadFlag(1)
        }
        static RefreshFirstUnlockUnReadRedDot() {
            var e = ActivityMotorDevelopController.GetActivityData(),
                t = ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(ActivityMotorDevelopController
                    .ActivityId, 0, FIRSTUNLOCK, 0, 0);
            e.IsUnLock() && t && (e.SetActivityFirstUnlockUnReadFlag(0), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.RefreshCommonActivityRedDot, ActivityMotorDevelopController
                .ActivityId))
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewMotorDevelop_1.ActivitySubViewMotorDevelop
        }
        OnCreateActivityData(e) {
            return ActivityMotorDevelopController.ActivityId = e.s5n, new ActivityMotorDevelopData_1
                .ActivityMotorDevelopData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(23794, this.OnMotorDevelopTaskUpdateNotify)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(23794)
        }
        static GetActivityData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(ActivityMotorDevelopController
                .ActivityId);
            if (e) return e;
            Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "摩托开发任务活动数据更新错误，没有活动数据:", ["ActivityId:",
                ActivityMotorDevelopController.ActivityId
            ])
        }
        static RewardReceiveRequest(e) {
            var t = new Protocol_1.Aki.Protocol.Gkg;
            t.BVn = e, Net_1.Net.Call(16366, t, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17661), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                        ActivityMotorDevelopController.ActivityId))
            })
        }
    }(exports.ActivityMotorDevelopController = ActivityMotorDevelopController)
    .ActivityId = 0;
//# sourceMappingURL=ActivityMotoDevelopController.js.map
