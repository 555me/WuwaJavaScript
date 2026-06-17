"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityPreWarmController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityPreWarmData_1 = require("./ActivityPreWarmData"),
    ActivitySubViewPreWarm_1 = require("./ActivitySubViewPreWarm");
class ActivityPreWarmController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.DSe = (e, t) => {
            ModelManager_1.ModelManager.ActivityPreWarmModel?.IsHasQuest(e) && void 0 !== this.Data && (
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this
                    .Data?.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshCommonActivityRedDot, this.Data?.Id))
        }
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange, this.DSe)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this.DSe)
    }
    OnOpenView(e) {}
    async OnOpenSubView(e) {
        var t = ModelManager_1.ModelManager.ActivityPreWarmModel?.GetProgressId();
        return void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityPreWarm", 87, "找不到当前正在进行的id"),
            Promise.resolve(!1)) : (t = {
            Id: t,
            IsParsing: !0,
            ActivityId: this.Data?.Id
        }, UiManager_1.UiManager.OpenView(e, t), Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "ActivityPreWarm", 87, "打开预热活动界面（解析）"), Promise.resolve(!0))
    }
    OnGetActivityResource(e) {
        return "UiItem_PreheatActivityMain"
    }
    OnCreateSubPageComponent(e) {
        return new ActivitySubViewPreWarm_1.ActivitySubViewPreWarm
    }
    OnCreateActivityData(e) {
        return this.Data = new ActivityPreWarmData_1.ActivityPreWarmData, this.Data
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
}
exports.ActivityPreWarmController = ActivityPreWarmController;
//# sourceMappingURL=ActivityPreWarmController.js.map
