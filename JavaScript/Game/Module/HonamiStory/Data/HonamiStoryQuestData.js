"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStorySubQuestData = exports.HonamiStoryMainQuestData = exports.HonamiStoryQuestDataBase = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../Activity/ActivityCommonDefine");
HonamiStoryUtil_1 = require("../HonamiStoryUtil");
class HonamiStoryQuestDataBase
{

    constructor()
    {

        this.ActivityData = void 0;
        this.TaskType = 1;
        this.Id = 0;
        this.ActivityData = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        this.Id = HonamiStoryQuestDataBase.FFe++
    }
    get IsInDungeon()
    {

        return HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()
    }
    DoMapTrack(t)
    {

        return !!this.CanMapTrack() && this.MapTrack(t)
    }
}(exports.HonamiStoryQuestDataBase = HonamiStoryQuestDataBase).FFe = 0;
class HonamiStoryMainQuestData extends HonamiStoryQuestDataBase
{

    constructor()
    {

        super();
        this.ncm = 0;
        this.TaskType = 1;
        this.ncm = this.ActivityData.ActivityQuestId
    }
    GetLevelPlayInfo()
    {

        if (this.IsInDungeon)
        {

            var t = ModelManager_1.ModelManager.HonamiStoryModel.CurAreaId;
            t = this.ActivityData.GetHonamiStoryAreaData(t);
            if (t) return ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(t.LevelPlayId)
        }
    }
    GetNameKey()
    {

        if (this.IsInDungeon)
        {

            var t = this.GetLevelPlayInfo();
            if (t) return t.NameKey
        }
        t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.ncm);
        return t ? t.NameKey : ""
    }
    GetDesc()
    {

        var t;
        return !this.IsInDungeon && (t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.ncm)) ? t.QuestDescribe : ""
    }
    GetRewardId()
    {

        if (this.IsInDungeon)
        {

            var t = this.GetLevelPlayInfo();
            if (t) return t.RewardId
        }
        t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.ncm);
        return t ? t.RewardId ?? 0 : 0
    }
    IsFinished()
    {

        return HonamiStoryUtil_1.HonamiStoryUtil.CheckActivityQuestFinished()
    }
    CanMapTrack()
    {

        return !1
    }
    MapTrack(t)
    {

        return Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "主线任务不能追踪"), !1
    }
    GetTreeShowData()
    {

        var t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInActivityQuest();
        return !this.IsInDungeon && t ? (t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.ncm)) ? t.Tree?.GetBlackBoard()?.CreateShowData(!0) : void 0 : (t = this.GetLevelPlayInfo()) ? t.Tree?.GetBlackBoard()?.CreateShowData(!0) : void 0
    }
}
exports.HonamiStoryMainQuestData = HonamiStoryMainQuestData;
class HonamiStorySubQuestData extends HonamiStoryQuestDataBase
{

    constructor(t)
    {

        super();
        this.vAm = 0;
        this.h0i = 1;
        this.le = 0;
        this.sor = 1;
        this.vAm = t;
        this.TaskType = 2
    }
    UpdateData(t)
    {

        this.h0i = ActivityCommonDefine_1.taskStateResolver[t.H6n];
        this.le = t.lMs;
        this.sor = t.j6n, Log_1.Log.CheckInfo() && Log_1.Log.Info("HonamiStory", 78, "HonamiStoryLimitTaskData UpdateData", ["taskId";
this.vAm.toString()], ["status";
this.h0i], ["current";
this.le], ["target";
this.sor])
    }
    get Config()
    {

        return ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryAreaTaskById(this.vAm)
    }
    GetNameKey()
    {

        return this.Config.Name
    }
    GetDesc()
    {

        var t = this.Config.Desc;
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? t
    }
    GetRewardId()
    {

        return this.Config.DropId
    }
    IsFinished()
    {

        return 2 === this.h0i
    }
    CanMapTrack()
    {

        return this.IsInDungeon
    }
    GetLevelPlayInfo()
    {

        if (this.IsInDungeon)
        {

            var t = this.Config.BTId;
            if (0 !== t) return ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(t)
        }
    }
    MapTrack(t)
    {

        if (this.IsInDungeon)
        {

            var e = this.GetLevelPlayInfo();
            if (e)
            {

                if (e.CanTrack) Log_1.Log.CheckInfo() && Log_1.Log.Info("HonamiStory", 78, "支线任务追踪 - " + e.Name, ["isTrack", t]), t ? e.SetTrackPriorityOverride(0) : e.ResetTrackPriorityOverride();
                e.SetTrack(t);
                else
                {

                    e = e.MarkConfig;
                    if (!e) return !1;
                    ControllerHolder_1.ControllerHolder.MapController.RequestTrackMapMark(
                    {

                        MarkType: 29,
                        MarkId: e.MarkId,
                        Track: t
                    })
                }
                return !0
            }
        }
        return !1
    }
    GetTreeShowData()
    {

        var t = this.GetLevelPlayInfo();
        if (t) return t.Tree?.GetBlackBoard()?.CreateShowData(!0)
    }
}
exports.HonamiStorySubQuestData = HonamiStorySubQuestData;
//# sourceMappingURL=HonamiStoryQuestData.js.map
