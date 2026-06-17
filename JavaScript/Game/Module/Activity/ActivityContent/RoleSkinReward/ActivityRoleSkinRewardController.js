"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRoleSkinRewardController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityRoleSkinRewardData_1 = require("./ActivityRoleSkinRewardData"),
    ActivityRoleSkinRewardSubView_1 = require("./ActivityRoleSkinRewardSubView");
class ActivityRoleSkinRewardController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.T1g = e => {
                e.ob_ && (ActivityRoleSkinRewardController.GetSkinRewardData()
                    .UpdateSkinRewardState(e.ob_.v9n, e.ob_.Y4n), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.ActivityViewRefreshCurrent,
                        ActivityRoleSkinRewardController.ActivityId))
            }
        }
        OnOpenView(e) {}
        OnRegisterNetEvent() {
            Net_1.Net.Register(23184, this.T1g)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(23184)
        }
        OnGetActivityResource(e) {
            return "UiItem_ActivityRoverSkinMain"
        }
        OnCreateSubPageComponent(e) {
            return new ActivityRoleSkinRewardSubView_1.ActivityRoleSkinRewardSubView
        }
        OnCreateActivityData(e) {
            return ActivityRoleSkinRewardController.ActivityId = e.s5n, new ActivityRoleSkinRewardData_1
                .ActivityRoleSkinRewardData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static GetSkinRewardData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_SkinRewardActivity);
            let t = void 0;
            return t = e ? e[0] : t
        }
    }(exports.ActivityRoleSkinRewardController = ActivityRoleSkinRewardController)
    .ActivityId = 0;
//# sourceMappingURL=ActivityRoleSkinRewardController.js.map
