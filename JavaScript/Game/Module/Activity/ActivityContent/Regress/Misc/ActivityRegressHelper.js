"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityRegressHelper = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
LogReportController_1 = require("../../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../../LogReport/LogReportDefine");
class ActivityRegressHelper
{

    static RefreshItemGrid(e, r, t, [o, i, a])
    {

        var s = r.Id;
        switch (ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(s))
        {

            case 1:
                var g = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(s);
                g = {

                    Data: r,
                    ElementId: g.ElementId,
                    Type: 2,
                    ItemConfigId: s,
                    BottomText: t.toString(),
                    QualityId: g.QualityId,
                    IsLockVisible: o,
                    IsReceivableVisible: i,
                    IsReceivedVisible: a,
                    IsRedDotVisible: i
                };
                e.Apply(g);
                break;
            case 3:
                g = {

                    Data: r,
                    Type: 3,
                    ItemConfigId: s,
                    BottomText: t.toString(),
                    IsLockVisible: o,
                    IsReceivableVisible: i,
                    IsReceivedVisible: a,
                    IsRedDotVisible: i
                };
                e.Apply(g);
                break;
            default:
                g = {

                    Data: r,
                    Type: 4,
                    ItemConfigId: s,
                    BottomText: t.toString(),
                    IsLockVisible: o,
                    IsReceivableVisible: i,
                    IsReceivedVisible: a,
                    IsRedDotVisible: i
                };
                e.Apply(g)
        }
    }
    static RefreshItemGridByData(e, r)
    {

        var t = r.ItemInfo;
        o = r.ItemCount;
        i = 0 === r.RewardState;
        a = 1 === r.RewardState;
        r = 2 === r.RewardState;
        ActivityRegressHelper.RefreshItemGrid(e, t, o, [i, a, r])
    }
    static ReportRecallLog1023(e)
    {

        ActivityRegressHelper.aga("1023", e)
    }
    static ReportRecallLog1024(e; r = 0)
    {

        ActivityRegressHelper.aga("1024", e, r)
    }
    static aga(e, r; t = 0)
    {

        var o = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData;
        i = new LogReportDefine_1.ActivityRecallLogData;
        i.event_id = e;
        i.i_activity_id = o.Id;
        i.i_activity_type = o.Type;
        i.i_time_left = o.GetActivityOpenTimeLeft();
        i.i_type = r;
        i.i_quest_id = t;
        i.i_grade_id = ModelManager_1.ModelManager.ActivityRegressModel.Grade, LogReportController_1.LogReportController.LogReport(i)
    }
    static ReportRecallLog1023New(e)
    {

        ActivityRegressHelper.IVp("1023", e)
    }
    static ReportRecallLog1024New(e; r = 0; t = 0)
    {

        ActivityRegressHelper.IVp("1024", e, r, t)
    }
    static IVp(e, r; t = 0; o = 0)
    {

        var i = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData;
        a = new LogReportDefine_1.ActivityRecallLogData;
        a.event_id = e;
        a.i_activity_id = i.Id;
        a.i_activity_type = i.Type;
        a.i_time_left = i.GetActivityOpenTimeLeft();
        a.i_type = r;
        a.i_quest_id = t;
        a.i_grade_id = ModelManager_1.ModelManager.ActivityRegressModel.Grade;
        a.i_id = o, LogReportController_1.LogReportController.LogReport(a)
    }
    static ReportRegressLog1060()
    {

        ActivityRegressHelper.RI1("1060")
    }
    static ReportRegressLog1061(e)
    {

        ActivityRegressHelper.RI1("1061", e)
    }
    static RI1(e; r = 0)
    {

        var t = new LogReportDefine_1.ActivityRegressLogData;
        t.event_id = e;
        t.i_activity_id = ModelManager_1.ModelManager.ActivityRegressModel.ActivityId;
        t.i_grade_id = ModelManager_1.ModelManager.ActivityRegressModel.Grade;
        t.i_question_id = r, LogReportController_1.LogReportController.LogReport(t)
    }
    static GetMinExploreAreaInfo()
    {

        var e = ModelManager_1.ModelManager.MapModel.GetAllUnlockedAreas();
        if (!(void 0 === e || e.size <= 0))
        {

            var r;
            t = [];
            for ([r] of e)
            {

                var o = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(r);
                void 0 !== o && t.push(o)
            }
            if (t.sort((e, r) => e.GetProgress() - r.GetProgress()), !(t.length <= 0))
            {

                let e = void 0;
                for (const s of t)
                {

                    var i = s.AreaId;
                    i = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(i);
                    if (void 0 !== i && 0 !== i.DeliveryMarkId)
                    {

                        var a = i.DeliveryMarkId;
                        a = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a);
                        if (ModelManager_1.ModelManager.MapModel.CheckFogUnlocked(a.FogHide))
                        {

                            e = i;
                            break
                        }
                    }
                }
                return e
            }
        }
    }
}
exports.ActivityRegressHelper = ActivityRegressHelper;
//# sourceMappingURL=ActivityRegressHelper.js.map
