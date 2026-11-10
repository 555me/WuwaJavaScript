"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityPoiData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
class ActivityPoiData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.RoleGuideConfig = void 0;
        this.RoleQuestId = 0;
        this.A4S = (e, t) =>
        {
            this.OnQuestStateChange(e, t)
        }
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.A4S)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.A4S)
    }
    PhraseEx(e)
    {
        this.RoleGuideConfig = ConfigManager_1.ConfigManager.ActivityRoleGuideConfig.GetRoleTrialActivityConfig(this.Id);
        this.RoleGuideConfig && (this.RoleQuestId = this.RoleGuideConfig.RoleQuestId)
    }
    GetExDataFinishShowState()
    {
        return ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(this.RoleQuestId)
    }
    OnQuestStateChange(e, t)
    {
        return e === this.RoleQuestId && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Id), !0)
    }
    GetExDataRedPointShowState()
    {
        return !1
    }
    NeedSelfControlFirstRedPoint()
    {
        return !1
    }
}
exports.ActivityPoiData = ActivityPoiData;
//# sourceMappingURL=ActivityPoiData.js.map
