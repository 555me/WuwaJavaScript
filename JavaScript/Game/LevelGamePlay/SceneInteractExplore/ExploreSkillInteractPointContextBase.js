"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreSkillInteractPointContextBase = void 0;
const ExploreSkillInteractById_1 = require("../../../Core/Define/ConfigQuery/ExploreSkillInteractById");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
BindingSceneInteractPointContext_1 = require("../SceneInteract/Point/Context/BindingSceneInteractPointContext");
SceneInteractLockWeightUtils_1 = require("../SceneInteract/Point/SceneInteractLockWeightUtils");
class ExploreSkillInteractPointContextBase extends BindingSceneInteractPointContext_1.EntitySceneInteractPointContext
{
    constructor(e, t)
    {
        super(t);
        this.Config = e
    }
    GetInteractType()
    {
        switch (this.Config.Option.Type)
        {
            case IComponent_1.EExploreSkillInteractType.FoxJumpInteractPoint:
                return 1;
            case IComponent_1.EExploreSkillInteractType.FollowShooterInteractPoint:
                return 2;
            default:
                return 0
        }
    }
    GetCondition()
    {
        return this.Config.Condition
    }
    GetMatchRoleOption()
    {
        return this.Config.MatchRoleOption
    }
    GetSearchTargetCfg()
    {
        return this.Config.SearchTargetCfg
    }
    CheckExploreSkillInteractEntityCondition()
    {
        var e, t;
        return !!this.EntityBindingSlot?.IsValid() && !!(e = this.GetEntityHandle()?.Entity?.CheckGetComponent(1)?.Owner)?.IsValid() && !!this.CheckRoleMatch() && (!(t = this.GetCondition()) || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(t, e, LevelGeneralContextDefine_1.EntityContext.Create(this.GetEntityHandle()?.Id)))
    }
    CheckActorValid()
    {
        return this.ActorBindingSlot?.IsValid() ?? !1
    }
    CheckContextAndCheckExploreSkillInteractEntityCondition()
    {
        return !!this.IsValid() && this.CheckExploreSkillInteractEntityCondition()
    }
    CheckRoleMatch()
    {
        var e = this.GetMatchRoleOption();
        return !e || e.length <= 0 ? !ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam : ControllerHolder_1.ControllerHolder.SceneTeamController.IsMatchRoleOption(e)
    }
    GetLockWeight(e, t)
    {
        return SceneInteractLockWeightUtils_1.SceneInteractLockWeightUtils.GetLockWeight(this.GetSearchTargetCfg(), e, t)
    }
    BuildLockWeightDebugText(e, t)
    {
        return SceneInteractLockWeightUtils_1.SceneInteractLockWeightUtils.BuildLockWeightDebugText(this.GetSearchTargetCfg(), e, t)
    }
    UseTwoPhaseBlockCheck()
    {
        return 1 === this.GetInteractType()
    }
    GetInteractTagId()
    {
        switch (this.Config.Option.Type)
        {
            case IComponent_1.EExploreSkillInteractType.PullGiant:
                return -611134292;
            case IComponent_1.EExploreSkillInteractType.StatueInteractPoint:
                return -2047045017;
            case IComponent_1.EExploreSkillInteractType.RagDollCrushingRock:
                return -798481435;
            case IComponent_1.EExploreSkillInteractType.RagDollDestroySolidRock:
                return -154105489;
            case IComponent_1.EExploreSkillInteractType.LonelyDollPollutant:
                return 795459287;
            case IComponent_1.EExploreSkillInteractType.QuantumDiffusion:
                return -861653675;
            case IComponent_1.EExploreSkillInteractType.MechascoutDrag:
                return 1702161495;
            case IComponent_1.EExploreSkillInteractType.FoxJumpInteractPoint:
                return 1950367978;
            case IComponent_1.EExploreSkillInteractType.Custom:
                var e = this.Config.Option.LockConfigId;
                e = ExploreSkillInteractById_1.configExploreSkillInteractById.GetConfig(e)?.Tag;
                if (e) return GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)
        }
    }
}
exports.ExploreSkillInteractPointContextBase = ExploreSkillInteractPointContextBase;
//# sourceMappingURL=ExploreSkillInteractPointContextBase.js.map
