"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDirectTrainModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityController_1 = require("../../ActivityController");
ActivityModel_1 = require("../../ActivityModel");
class ActivityDirectTrainModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.aU_ = 0;
        this.Yjm = new Map;
        this.ActivityDataList = [];
        this.ForceRemindIndex = void 0;
        this.HasValidDirectTrainProData = !1;
        this.AlreadyStartView = !1;
        this.P4l = !1
    }
    HasInitData()
    {
        return this.P4l
    }
    LoadDataFromInfoProto(t)
    {
        if (this.P4l = !0; this.Yjm.clear(); this.ActivityDataList.length = 0; this.HasValidDirectTrainProData = !1, t)
        {
            var e = t.kjm;
            if (!e || e.length <= 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[剧情直通车]ActivityDirectTrainModel.LoadDataFromProto()->活动数据为空", ["proto.Proto_Activitys", t.kjm]);
            else
            {
                for (const o of e)
                {
                    var i = ActivityController_1.ActivityController.CreateActivityData(o);
                    i.Phrase(o);
                    this.Yjm.set(i.Id, i);
                    this.ActivityDataList.push(i)
                }
                this.HasValidDirectTrainProData = 0 < this.ActivityDataList.length;
                t = ActivityModel_1.ActivityModel.SortFunc;
                if (this.ActivityDataList.sort(t), !this.ForceRemindIndex)
                    for (let t = 0; t < this.ActivityDataList.length; t++)
                    {
                        var r = this.ActivityDataList[t];
                        r = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(r.Id);
                        if (r && r.IsForceRemind)
                        {
                            this.ForceRemindIndex = t;
                            break
                        }
                    }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[剧情直通车]ActivityDirectTrainModel.LoadDataFromProto()->加载直通车数据完成", ["ForceRemindIndex";
this.ForceRemindIndex]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate, 0)
            }
        }
    }
    UpdateDataFromNotify(t)
    {
        var i = t?.kjm;
        if (!i || i.length <= 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[剧情直通车]ActivityDirectTrainModel.UpdateDataFromNotify()->活动数据为空", ["proto", t]);
        else
        {
            let e = !1;
            for (const n of i)
            {
                var r = n.s5n ?? 0;
                let t = this.Yjm.get(r);
                t ? t.Phrase(n) : ((t = ActivityController_1.ActivityController.CreateActivityData(n)).Phrase(n); this.Yjm.set(t.Id, t); this.ActivityDataList.push(t); e = !0), ModelManager_1.ModelManager.DirectTrainModel?.RefreshProSubActivityCache(r)
            }
            if (e)
            {
                this.HasValidDirectTrainProData = 0 < this.ActivityDataList.length;
                this.ActivityDataList.sort(ActivityModel_1.ActivityModel.SortFunc);
                this.ForceRemindIndex = void 0;
                for (let t = 0; t < this.ActivityDataList.length; t++)
                {
                    var o = this.ActivityDataList[t];
                    o = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(o.Id);
                    if (o && o.IsForceRemind)
                    {
                        this.ForceRemindIndex = t;
                        break
                    }
                }
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[剧情直通车]ActivityDirectTrainModel.UpdateDataFromNotify()->增量更新完成", ["count", i.length], ["hasNew", e], ["ForceRemindIndex";
this.ForceRemindIndex]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate, 0)
        }
    }
    SetServerRemindActivityId(t)
    {
        this.aU_ = t
    }
    GetActivityById(t)
    {
        return this.Yjm.get(t)
    }
    GetDirectTrainServerRemindId()
    {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[直通车活动] 检查是否有需要提醒的活动Id", ["ServerRemindActivityId";
this.aU_]);
        this.aU_
    }
    GetRecommendQuestId(t)
    {
        return ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(t).RecommendQuestId
    }
    GetRecommendQuestTipsTextId(t)
    {
        return ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(t).RecommendQuestLabel
    }
    GetSkipTipTitleTextId(t)
    {
        return ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(t).SkipTipTitle
    }
    GetSkipTipContentTextId(t)
    {
        return ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(t).SkipTipContent
    }
    GetPrefabResource(t)
    {
        return ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(t).PrefabResource
    }
    GetSkipQuestId(t)
    {
        return ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(t).SkipQuestId
    }
    CheckDirectTrainProRedDotById(t)
    {
        t = this.Yjm.get(t);
        return !!t && !(!t.IsUnLock() || t.FinishShowState) && t.IsShowRedDot()
    }
    CheckDirectTrainProEntryRedDot()
    {
        for (const t of this.ActivityDataList)
            if (this.CheckDirectTrainProRedDotById(t.Id)) return !0;
        return !1
    }
}
exports.ActivityDirectTrainModel = ActivityDirectTrainModel;
//# sourceMappingURL=ActivityDirectTrainModel.js.map
