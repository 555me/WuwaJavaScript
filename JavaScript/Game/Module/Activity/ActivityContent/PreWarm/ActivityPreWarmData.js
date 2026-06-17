"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityPreWarmData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData");
class ActivityPreWarmData extends ActivityData_1.ActivityBaseData {
    PhraseEx(e) {
        ModelManager_1.ModelManager.ActivityPreWarmModel?.CreateCollectItemData(this.Id)
    }
    GetExDataRedPointShowState() {
        return this.IsHasNewQuestRedDot()
    }
    IsHasNewQuestRedDot() {
        var e = ModelManager_1.ModelManager.ActivityPreWarmModel?.GetAllCollectItemData();
        if (void 0 !== e)
            for (const r of e.values()) {
                var t = r.GetQuestId();
                if (void 0 !== t) {
                    var a = ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t);
                    if (2 === a)
                        if (1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 1, t,
                                0, 0)) return !0
                }
            }
        return !1
    }
    RemoveQuestRedDot(e) {
        1 === ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 1, e, 0, 0) && (
            ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, e, 0, 0, 0), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id))
    }
    GetExDataFinishShowState() {
        return !!this.IsUnLock() && !!this.GetPreGuideQuestFinishState() && ModelManager_1.ModelManager
            .ActivityPreWarmModel.IsAllFinish()
    }
}
exports.ActivityPreWarmData = ActivityPreWarmData;
//# sourceMappingURL=ActivityPreWarmData.js.map
