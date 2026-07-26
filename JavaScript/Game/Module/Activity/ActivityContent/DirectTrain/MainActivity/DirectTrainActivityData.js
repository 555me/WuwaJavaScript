"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainActivityData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityData_1 = require("../../../ActivityData");
class DirectTrainActivityData extends ActivityData_1.ActivityBaseData
{
    PhraseEx(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] PhraseEx()->", ["主活动数据, data:", t]);
        t = t.Q10?.Jps;
        ModelManager_1.ModelManager.DirectTrainModel?.SetMainSubActivityIds(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] 主活动下发子活动列表", ["Jps", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainDataUpdate);
        this.HDv(t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] 所有子活动已完成或不存在，强制关闭主活动", ["mainActivityId";
this.Id]); this.ForceClose())
    }
    HDv(t)
    {
        if (t && 0 !== t.length)
            for (const i of t)
            {
                var e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(i);
                if (e && !e.FinishShowState) return !1
            }
        return !0
    }
    GetExDataRedPointShowState()
    {
        return ModelManager_1.ModelManager.DirectTrainModel?.HasUnReadSubActivity() ?? !1
    }
    GetExDataFinishShowState()
    {
        return !1
    }
    get RedPointShowState()
    {
        return !!this.CheckIfInShowTime() && !this.IsHiddenByConfig() && (!!this.GetIfFirstOpen() || this.GetExDataRedPointShowState())
    }
}
exports.DirectTrainActivityData = DirectTrainActivityData;
//# sourceMappingURL=DirectTrainActivityData.js.map
