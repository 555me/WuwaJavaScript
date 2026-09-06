"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeNodeUnlockConditionFactory = void 0;
const ICondition_1 = require("../../../UniverseEditor/Interface/ICondition");
PublicUtil_1 = require("../../Common/PublicUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
SkipTaskManager_1 = require("../SkipInterface/SkipTaskManager");
JUMP_TYPE_HELP = "HelpWindow";
JUMP_TYPE_GOTO = "OpenBoard";
class QuestTreeNodeUnlockConditionFactory
{
    constructor()
    {
        this.BDd = new Map
    }
    static get Instance()
    {
        return this.cj || (this.cj = new QuestTreeNodeUnlockConditionFactory; this.cj.AU());
        this.cj
    }
    Create(e, t; n = 0)
    {
        var r = this.BDd.get(e.Type);
        if (r) return new r(e, t, n)
    }
    AU()
    {
        this.BDd.set("ExploreLevel", QuestTreeNodeUnlockConditionExploreLevel);
        this.BDd.set("PreQuest", QuestTreeNodeUnlockConditionPreQuest);
        this.BDd.set("PreChildQuest", QuestTreeNodeUnlockConditionPreChildQuest);
        this.BDd.set("Item", QuestTreeNodeUnlockConditionItem);
        this.BDd.set("PreLevelPlay", QuestTreeNodeUnlockConditionPreLevelPlay);
        this.BDd.set("Gender", QuestTreeNodeUnlockConditionGender);
        this.BDd.set("OpenDate", QuestTreeNodeUnlockConditionOpenDate);
        this.BDd.set("PreDungeon", QuestTreeNodeUnlockConditionPreDungeon);
        this.BDd.set("SystemState", QuestTreeNodeUnlockConditionSystemState)
    }
}(exports.QuestTreeNodeUnlockConditionFactory = QuestTreeNodeUnlockConditionFactory).cj = void 0;
class QuestTreeNodeUnlockConditionBase
{
    constructor(e, t, n)
    {
        this.Condition = e;
        this.QuestId = t;
        this.ConditionIndex = n;
        this.HasGotoByDefault = !1;
        this.Type = void 0;
        this.CustomConfig = void 0;
        this.DefaultGoto = () =>
        {};
        this.Goto = () =>
        {
            this.HasCustomJump && this.CustomConfig.JumpType === JUMP_TYPE_GOTO ? SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.CustomConfig.ParamsId) : this.DefaultGoto()
        };
        this.Type = e.Type;
        this.CustomConfig = ConfigManager_1.ConfigManager.QuestTreeConfig.GetCustomGotoConfigByQuestIdAndType(t; this.Type, n)
    }
    get HasCustomJump()
    {
        return !!this.CustomConfig && 0 < this.CustomConfig.ParamsId
    }
    get HasGoto()
    {
        return !(!this.HasCustomJump || this.CustomConfig.JumpType !== JUMP_TYPE_GOTO) || this.HasGotoByDefault
    }
    get DefaultText()
    {
        var e = ConfigManager_1.ConfigManager.QuestTreeConfig.GetNodeUnlockConditionDefaultConfigByType(this.Type);
        return e ? e.Desc : ""
    }
    get DefaultHelpId()
    {
        var e = ConfigManager_1.ConfigManager.QuestTreeConfig.GetNodeUnlockConditionDefaultConfigByType(this.Type);
        return e ? e.HelpId : 0
    }
    get Text()
    {
        return this.CustomConfig && this.CustomConfig.CustomTextKey ? this.CustomConfig.CustomTextKey : this.DefaultText
    }
    get HelpId()
    {
        return this.HasCustomJump && this.CustomConfig.JumpType === JUMP_TYPE_HELP ? this.CustomConfig.ParamsId : this.DefaultHelpId
    }
    get TextParam()
    {
        return []
    }
}
class QuestTreeNodeUnlockConditionExploreLevel extends QuestTreeNodeUnlockConditionBase
{
    constructor()
    {
        super(...arguments);
        this.Type = "ExploreLevel"
    }
    get IsFinished()
    {
        var e = this.Condition;
        return ModelManager_1.ModelManager.FunctionModel.GetPlayerLevel() >= e.ExploreLevel
    }
    get TextParam()
    {
        return [this.Condition.ExploreLevel]
    }
}
class QuestTreeNodeUnlockConditionPreQuest extends QuestTreeNodeUnlockConditionBase
{
    constructor()
    {
        super(...arguments);
        this.HasGotoByDefault = !0;
        this.DefaultGoto = () =>
        {
            var e = this.Condition.PreQuest;
            ControllerHolder_1.ControllerHolder.QuestTreeController.JumpToQuest(e)
        }
    }
    get IsFinished()
    {
        var e = this.Condition.PreQuest;
        return 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e)
    }
    get TextParam()
    {
        var e = this.Condition.PreQuest;
        e = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e);
        return [PublicUtil_1.PublicUtil.GetConfigTextByKey(e?.TidName ?? "")]
    }
}
class QuestTreeNodeUnlockConditionPreChildQuest extends QuestTreeNodeUnlockConditionBase
{
    constructor()
    {
        super(...arguments);
        this.HasGotoByDefault = !0;
        this.DefaultGoto = () =>
        {
            var e = this.Condition.PreQuest;
            ControllerHolder_1.ControllerHolder.QuestTreeController.JumpToQuest(e)
        }
    }
    get IsFinished()
    {
        var e = this.Condition;
        t = e.PreChildQuest.QuestId;
        n = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t);
        return 3 === n || 2 === n && !!(n = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t)) && !!(t = n.Tree?.GetNode(e.PreChildQuest.ChildQuestId)) && t.IsSuccess
    }
    get TextParam()
    {
        var e = this.Condition;
        t = e.PreChildQuest.QuestId;
        n = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(t);
        n = PublicUtil_1.PublicUtil.GetConfigTextByKey(n?.TidName ?? "");
        t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t);
        return t && (e = t.Tree?.GetNode(e.PreChildQuest.ChildQuestId)) && (t = ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetNodeTrackText(t.TreeId, e.NodeId)) ? [t] : [n]
    }
}
class QuestTreeNodeUnlockConditionItem extends QuestTreeNodeUnlockConditionBase
{
    get IsFinished()
    {
        for (const n of this.Condition.Items)
        {
            var e = n.ItemId;
            t = n.Count;
            if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) < t) return !1
        }
        return !0
    }
}
class QuestTreeNodeUnlockConditionPreLevelPlay extends QuestTreeNodeUnlockConditionBase
{
    get IsFinished()
    {
        var e = this.Condition.PreLevelPlay;
        return ModelManager_1.ModelManager.LevelPlayModel.CheckLevelPlayState(e, ICondition_1.ELevelPlayState.Complete, "Eq")
    }
    get TextParam()
    {
        var e = this.Condition.PreLevelPlay;
        e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e);
        return e ? [PublicUtil_1.PublicUtil.GetConfigTextByKey(e.Name)] : []
    }
}
class QuestTreeNodeUnlockConditionGender extends QuestTreeNodeUnlockConditionBase
{
    get IsFinished()
    {
        return ("女" === this.Condition.Gender ? 0 : 1) === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender()
    }
}
class QuestTreeNodeUnlockConditionOpenDate extends QuestTreeNodeUnlockConditionBase
{
    get IsFinished()
    {
        return !1
    }
}
class QuestTreeNodeUnlockConditionPreDungeon extends QuestTreeNodeUnlockConditionBase
{
    get IsFinished()
    {
        var e = this.Condition.Dungeon.DungeonId;
        return ModelManager_1.ModelManager.ExchangeRewardModel.IsFinishInstance(e)
    }
    get TextParam()
    {
        var e = this.Condition.Dungeon.DungeonId;
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        return e ? [PublicUtil_1.PublicUtil.GetConfigTextByKey(e.MapName)] : []
    }
}
class QuestTreeNodeUnlockConditionSystemState extends QuestTreeNodeUnlockConditionBase
{
    get IsFinished()
    {
        var e = this.Condition;
        switch (e.Config.Type)
        {
            case ICondition_1.ECheckSystemStateType.TrackMoonBuilding:
                return ModelManager_1.ModelManager.MoonChasingBuildingModel.GetBuildingDataById(e.Config.BuildingId).IsBuild === e.Config.IsBuilt;
            case ICondition_1.ECheckSystemStateType.TrackMoonPopularity:
                var t = e.Config.Popularity;
                n = ModelManager_1.ModelManager.MoonChasingModel.GetPopularityValue();
                switch (e.Config.Compare)
                {
                    case "Eq":
                        return n === t;
                    case "Gt":
                        return t < n;
                    case "Lt":
                        return n < t;
                    case "Ge":
                        return t <= n;
                    case "Le":
                        return n <= t;
                    case "Ne":
                        return n !== t;
                    default:
                        return !1
                }
            default:
                return !1
        }
    }
}
//# sourceMappingURL=QuestTreeNodeUnlockConditionUtils.js.map
