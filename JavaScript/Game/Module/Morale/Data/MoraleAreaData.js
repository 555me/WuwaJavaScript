"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i)
{
    var a;
    s = arguments.length;
    l = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(t, e, r, i);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (l = (s < 3 ? a(l) : 3 < s ? a(e, r, l) : a(e, r)) || l);
    return 3 < s && l && Object.defineProperty(e, r, l), l
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MoraleAreaData = void 0;
const Macro_1 = require("../../../../Core/Preprocessor/Macro");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
MoraleAreaFlagData_1 = require("./MoraleAreaFlagData");
class MoraleAreaData
{
    constructor(t)
    {
        this.Id = 0;
        this.P$1 = [];
        this.x$1 = [];
        this.U$1 = new Map;
        this.D$1 = new Map;
        this.Config = void 0;
        this.ExploreBoxReceivedCount = 0;
        this.ExploreBoxTotalCount = 0;
        this.IsNewActiveAreaBuff = !1;
        this.Config = t;
        this.Id = t.Id;
        this.ExploreBoxTotalCount = t.exploreboxLength()
    }
    static Create(t)
    {
        t = new MoraleAreaData(t);
        return t.AU(), t
    }
    AU()
    {
        ConfigManager_1.ConfigManager.MoraleConfig.GetFlagConfigListByAreaId(this.Id).forEach(t =>
        {
            t = MoraleAreaFlagData_1.MoraleAreaFlagData.Create(t);
            this.P$1.push(t);
            this.U$1.set(t.Id, t), t.TypeConfig.ShowUiMap && (this.x$1.push(t), t.AreaPlotDataList.forEach(t =>
            {
                this.D$1.set(t.Id, t)
            }))
        });
        this.x$1.sort((t, e) => t.Id - e.Id)
    }
    GetFlag(t)
    {
        return this.U$1.get(t)
    }
    GetFlagList()
    {
        return this.P$1
    }
    GetAllPlotIdList()
    {
        return this.Config.PlotIdList
    }
    GetPlotData(t)
    {
        return this.D$1.get(t)
    }
    GetActiveFlagNum()
    {
        return this.P$1.filter(t => t.IsActive).length
    }
    GetTotalFlagNum()
    {
        return this.P$1.length
    }
    IsAllFlagActive()
    {
        return this.GetActiveFlagNum() === this.GetTotalFlagNum()
    }
    GetUiFlagList()
    {
        return this.x$1
    }
    GetUiActiveFlagNum()
    {
        return this.x$1.filter(t => t.IsActive).length
    }
    GetUiTotalFlagNum()
    {
        return this.x$1.length
    }
    IsAllUiFlagActive()
    {
        return this.x$1.every(t => t.IsActive)
    }
    GetAreaFlagActiveNum(e)
    {
        return this.P$1.filter(t => t.IsFlagType(e) && t.IsActive).length
    }
    GetAreaFlagTotalNum(e)
    {
        return this.P$1.filter(t => t.IsFlagType(e)).length
    }
    IsExistFlagRewardCanGet()
    {
        return this.x$1.some(t => t.HasBoxCanGet())
    }
    IsAllFlagRewardReceived()
    {
        return this.x$1.filter(t => t.HasBox).every(t => t.IsGetBox)
    }
    GetUnlockPlotList()
    {
        return this.x$1.filter(t => t.IsActive && !t.IsNewUnlock).flatMap(t => t.AreaPlotDataList)
    }
    GetNewUnlockPlotList()
    {
        return this.x$1.filter(t => t.IsNewUnlock).flatMap(t => t.AreaPlotDataList)
    }
    UpdateExploreBoxReceived(t)
    {
        this.ExploreBoxReceivedCount = t
    }
    IsExistBox()
    {
        return 0 < this.ExploreBoxTotalCount || this.x$1.some(t => t.HasBox)
    }
    GetAllFlagBoxReceivedCount()
    {
        return this.x$1.reduce((t, e) => t + e.BoxReceivedCount, 0)
    }
    GetAllFlagBoxTotalCount()
    {
        return this.x$1.reduce((t, e) => t + e.BoxTotalCount, 0)
    }
    GetAllBoxReceivedCount()
    {
        return this.GetAllFlagBoxReceivedCount() + this.ExploreBoxReceivedCount
    }
    GetAllBoxTotalCount()
    {
        return this.GetAllFlagBoxTotalCount() + this.ExploreBoxTotalCount
    }
    IsPlayerInArea()
    {
        var t = ModelManager_1.ModelManager.MoraleModel?.PlayerMoraleAreaId;
        return this.Id === t
    }
    GetDefaultSelectFlagId()
    {
        if (ConfigManager_1.ConfigManager.MoraleConfig.GetMoraleSelectHighLevelFlag())
        {
            const t = this.x$1.find(t => t.IsHighDifficultyChallenge());
            if (t) return t.Id
        }
        const t = this.x$1.find(t => !t.IsActive);
        return (t || this.x$1[this.x$1.length - 1]).Id
    }
    IsAreaBuffActive()
    {
        return !!(ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(234))?.HasBuff(this.Config.BuffId) || !!(ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.GetComponent(223))?.HasBuff(this.Config.BuffId)
    }
    SetNewActiveAreaBuff(t)
    {
        this.IsNewActiveAreaBuff = t
    }
    HighDifficultyFlagSomeActive()
    {
        return this.x$1.some(t => t.IsActive && t.IsHighDifficultyChallenge())
    }
    HighDifficultyFlagSomeUnActive()
    {
        return this.x$1.some(t => !t.IsActive && t.IsHighDifficultyChallenge())
    }
    HighDifficultyFlagSomeNewActive()
    {
        return this.x$1.some(t => t.IsNewUnlock && t.IsHighDifficultyChallenge())
    }
    ExploreBoxIsAllGet()
    {
        return this.ExploreBoxReceivedCount >= this.ExploreBoxTotalCount
    }
    GetHighMonsterProgress()
    {
        return this.x$1.filter(t => t.IsActive && t.IsHighDifficultyChallenge()).length
    }
    GetHighMonsterProgressExcludeNew()
    {
        return this.x$1.filter(t => t.IsActive && !t.IsNewUnlock && t.IsHighDifficultyChallenge()).length
    }
    GetHighMonsterTotal()
    {
        return this.x$1.filter(t => t.IsHighDifficultyChallenge()).length
    }
    LogInfo()
    {}
}
__decorate([Macro_1.MethodPruner], MoraleAreaData.prototype, "LogInfo", null);
exports.MoraleAreaData = MoraleAreaData;
//# sourceMappingURL=MoraleAreaData.js.map
