"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.applyOpenViewBlockReason = exports.FormationContextValidator = exports.BattleTeamContextValidator = exports.FORMATION_ID_NONE = exports.canOpenFormationViewChain = exports.FormationRuleChain = exports.ruleInBattleGroup = exports.ruleNotWalkingOnWater = exports.ruleNotInElevator = exports.ruleNotPhantomTransformedInAir = exports.ruleCanSwitchRole = exports.ruleNotClimbing = exports.ruleNotInFight = exports.ruleNotInAir = exports.ruleNotDrowning = exports.ruleNotInWater = exports.ruleNotInRoleTrial = exports.ruleNotOnVehicle = exports.ruleBuffComponentExists = exports.ruleTagComponentExists = exports.ruleTeamNotDead = exports.ruleEntityValid = exports.ruleNotPhantomTeam = exports.ruleNotLockByBehaviorTree = exports.ruleFunctionOpen = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
BuffItemControl_1 = require("../../BuffItem/BuffItemControl");
PhantomUtil_1 = require("../../Phantom/PhantomUtil");
RoleController_1 = require("../../RoleUi/RoleController");
RoleDefine_1 = require("../../RoleUi/RoleDefine");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
FORBIDDEN_STAT_TIPS = "EditBattleTeamForbitState";
FORBIDDEN_IN_FIGHT_TIPS = "ForbiddenActionInFight";
PHANTOM_TEAM_TIPS = "PhantomFormationEnterFormationTip";
TRIAL_ROLE_LIMIT_PROMPT = "TrialRoleTeamLimit";
ELEVATOR_BUFF_ID = 90003001;
pass = {
    Pass: !0
};
fail = e => (
{
    Pass: !1,
    Reason: e
});

function hasTag(e)
{
    return !0 === (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(227))?.HasTag(e)
}
const ruleFunctionOpen = () => ModelManager_1.ModelManager.FunctionModel.IsOpen(10007) ? pass : fail(1);
ruleNotLockByBehaviorTree = (exports.ruleFunctionOpen = ruleFunctionOpen, () => ModelManager_1.ModelManager.FunctionModel.IsLockByBehaviorTree(10007) ? fail(2) : pass);
ruleNotPhantomTeam = (exports.ruleNotLockByBehaviorTree = ruleNotLockByBehaviorTree, () => ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam ? fail(3) : pass);
ruleEntityValid = (exports.ruleNotPhantomTeam = ruleNotPhantomTeam, () =>
{
    return ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Valid ? pass : fail(4)
});
ruleTeamNotDead = (exports.ruleEntityValid = ruleEntityValid, () =>
{
    var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
    return 2 === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(e) ? fail(5) : pass
});
ruleTagComponentExists = (exports.ruleTeamNotDead = ruleTeamNotDead, () =>
{
    return (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(227))?.Valid ? pass : fail(6)
});
ruleBuffComponentExists = (exports.ruleTagComponentExists = ruleTagComponentExists, () =>
{
    return (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(193))?.Valid ? pass : fail(7)
});
ruleNotOnVehicle = (exports.ruleBuffComponentExists = ruleBuffComponentExists, () =>
{
    return (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(253))?.IsOnVehicle ? fail(8) : pass
});
ruleNotInRoleTrial = (exports.ruleNotOnVehicle = ruleNotOnVehicle, () => RoleController_1.RoleController.IsInRoleTrial() ? fail(9) : pass);
ruleNotInWater = (exports.ruleNotInRoleTrial = ruleNotInRoleTrial, () => hasTag(855966206) ? fail(10) : pass);
ruleNotDrowning = (exports.ruleNotInWater = ruleNotInWater, () => hasTag(191377386) ? fail(11) : pass);
ruleNotInAir = (exports.ruleNotDrowning = ruleNotDrowning, () => hasTag(40422668) ? fail(12) : pass);
ruleNotInFight = (exports.ruleNotInAir = ruleNotInAir, () => hasTag(1996802261) ? fail(13) : pass);
ruleNotClimbing = (exports.ruleNotInFight = ruleNotInFight, () => hasTag(504239013) ? fail(14) : pass);
ruleCanSwitchRole = (exports.ruleNotClimbing = ruleNotClimbing, () => hasTag(-1697149502) ? fail(15) : pass);
ruleNotPhantomTransformedInAir = (exports.ruleCanSwitchRole = ruleCanSwitchRole, () =>
{
    var e;
    return hasTag(-2100129479) && (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity) && (PhantomUtil_1.PhantomUtil.GetSummonedEntity(e, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity?.GetComponent(227))?.HasTag(40422668) ? fail(16) : pass
});
ruleNotInElevator = (exports.ruleNotPhantomTransformedInAir = ruleNotPhantomTransformedInAir, () =>
{
    return 0 < ((ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(193))?.GetBuffTotalStackById(ELEVATOR_BUFF_ID) ?? 0) ? fail(17) : pass
});
ruleNotWalkingOnWater = (exports.ruleNotInElevator = ruleNotInElevator, () =>
{
    var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(88);
    return e && 0 < e.WalkOnWaterStage ? fail(18) : pass
});
ruleInBattleGroup = (exports.ruleNotWalkingOnWater = ruleNotWalkingOnWater, () => 1 === ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType ? pass : fail(19));
exports.ruleInBattleGroup = ruleInBattleGroup;
class FormationRuleChain
{
    constructor(e)
    {
        this.cqv = [];
        this.cqv = e
    }
    Run()
    {
        for (const o of this.cqv)
        {
            var e = o();
            if (!e.Pass) return e.Reason
        }
        return 0
    }
}
exports.FormationRuleChain = FormationRuleChain;
exports.canOpenFormationViewChain = new FormationRuleChain([exports.ruleFunctionOpen, exports.ruleNotLockByBehaviorTree, exports.ruleNotPhantomTeam, exports.ruleEntityValid, exports.ruleTeamNotDead, exports.ruleTagComponentExists, exports.ruleBuffComponentExists, exports.ruleNotOnVehicle, exports.ruleNotInRoleTrial, exports.ruleNotInWater, exports.ruleNotDrowning, exports.ruleNotInAir, exports.ruleNotInFight, exports.ruleNotClimbing, exports.ruleNotPhantomTransformedInAir, exports.ruleCanSwitchRole, exports.ruleNotInElevator, exports.ruleNotWalkingOnWater, exports.ruleInBattleGroup]);
exports.FORMATION_ID_NONE = 0;
class BattleTeamContextValidator
{
    constructor()
    {
        this.CanJoinTeam = (e, o) =>
        {
            var r = ModelManager_1.ModelManager.BattleTeamModel;
            return !(RoleUtils_1.RoleUtils.IsSpecialTrialRole(e) && !r.CanUseSpecialTrialRole || r.IsInBattleTeam(e)) && r.Context.CanAddRoleToEditTeam(e)
        };
        this.IsNeedRevive = (e, o) =>
        {
            var r;
            return !(ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || ControllerHolder_1.ControllerHolder.AdamSmasherController.IsInAdamSmasherDungeon() || !ModelManager_1.ModelManager.GameModeModel.IsMulti || (r = ModelManager_1.ModelManager.BattleTeamModel.IsInBattleTeam(e), ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)?.IsTrialRole()) || r || !ModelManager_1.ModelManager.FormationModel.IsRoleDead(e))
        };
        this.CanSelectRole = (e, o) => RoleUtils_1.RoleUtils.HasMultiTrialRole(e, o) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamMultiTrialRole"), !1) : !RoleUtils_1.RoleUtils.HasSameRole(e, o) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamSameRole"), !1);
        this.CanQuickSelectConfirm = e =>
        {
            var o = ModelManager_1.ModelManager.FormationModel;
            if (e.length <= 0) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleEmpty"), !1;
            let r = !0;
            for (const t of e)
                if (!o.IsRoleDead(t))
                {
                    r = !1;
                    break
                } return !r || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditFormationAllDead"), !1)
        };
        this.ConfirmCheck = (e, o, r) =>
        {
            if (this.IsNeedRevive(e, o)) return BuffItemControl_1.BuffItemControl.TryUseResurrectionItem(e), !1;
            var o = ModelManager_1.ModelManager.BattleTeamModel;
            t = o.CurrentEditRoleSlotData;
            l = this.GetEditResultType(e);
            a = o.GetParentRolePositionInEditBattleTeam(e);
            if (2 !== l && -1 !== a && a !== r) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("SameRole"), !1;
            if (o.Context.IsMultiInstanceDungeon && t?.RoleConfigId === e && o.GetPlayerRoleNumber(t?.RoleData?.PlayerId) < 2) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("BattleTeamCanNotDownAllRole"), !1;
            if (o.CanUseSpecialTrialRole)
            {
                l = r - 1;
                a = o.SelfRoleSlotDataRoleIdList;
                if (RoleUtils_1.RoleUtils.HasMultiTrialRole(e, a, l)) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamMultiTrialRole"), !1;
                if (RoleUtils_1.RoleUtils.HasSameRole(e, a, l)) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamSameRole"), !1
            }
            return !0
        };
        this.IsConfirmButtonEnable = (e, o, r) =>
        {
            var t = ModelManager_1.ModelManager.BattleTeamModel;
            l = t.CurrentEditRoleSlotData?.RoleData;
            if (!t.Context.CanAddRoleToEditTeam(e) && e <= RoleDefine_1.ROBOT_DATA_MIN_ID) return !1;
            switch (this.GetEditResultType(e))
            {
                case 2:
                case 1:
                    return !0;
                case 3:
                    return !!l;
                default:
                    return !0
            }
        };
        this.GetConfirmButtonTextId = (e, o, r) =>
        {
            if (e)
            {
                if (this.IsNeedRevive(e, o)) return "EditBattleTeamRevive";
                var o = ModelManager_1.ModelManager.BattleTeamModel;
                t = o.CurrentEditRoleSlotData;
                if (!o.Context.CanAddRoleToEditTeam(e) && e <= RoleDefine_1.ROBOT_DATA_MIN_ID) return "JoinText";
                switch (this.GetEditResultType(e))
                {
                    case 2:
                        return "GoDownText";
                    case 1:
                        return t.HasRole ? "ChangeText" : "JoinText";
                    case 3:
                        return "ChangeText";
                    default:
                        return "JoinText"
                }
            }
        }
    }
    GetEditResultType(e)
    {
        var o, r;
        return e ? (r = (o = ModelManager_1.ModelManager.BattleTeamModel).CurrentEditRoleSlotData) ? r.RoleConfigId === e ? 2 : o.HasSameConfigIdInAnyOwnRoleSlot(e) ? 3 : 1 : 0 : 4
    }
}
exports.BattleTeamContextValidator = BattleTeamContextValidator;
class FormationContextValidator
{
    constructor()
    {
        this.CanJoinTeam = (e, o) => !ModelManager_1.ModelManager.FormationModel.IsInEditingFormation(o, e);
        this.IsNeedRevive = (e, o) =>
        {
            var r;
            return !(!ModelManager_1.ModelManager.GameModeModel.IsMulti || (o = (r = ModelManager_1.ModelManager.FormationModel).IsInEditingFormation(o, e), ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e)?.IsTrialRole() ?? !1) || o || !r.IsRoleDead(e))
        };
        this.CanSelectRole = (e, o) => RoleUtils_1.RoleUtils.HasMultiTrialRole(e, o) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamMultiTrialRole"), !1) : !RoleUtils_1.RoleUtils.HasSameRole(e, o) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamSameRole"), !1);
        this.CanQuickSelectConfirm = e =>
        {
            var o = ModelManager_1.ModelManager.FormationModel;
            if (e.length <= 0) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleEmpty"), !1;
            let r = !0;
            for (const t of e)
                if (!o.IsRoleDead(t))
                {
                    r = !1;
                    break
                } return !r || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditFormationAllDead"), !1)
        };
        this.ConfirmCheck = (e, o, r) =>
        {
            var t, l, a;
            return this.IsNeedRevive(e, o) ? (BuffItemControl_1.BuffItemControl.TryUseResurrectionItem(e), !1) : (t = (l = ModelManager_1.ModelManager.FormationModel).IsInEditingFormation(o, e); a = l.CurrentFormationId === o; o = 1 === (l = l.GetEditingRoleIdList(o)).length, a && t && o ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleEmpty"), !1) : (a = r - 1, RoleUtils_1.RoleUtils.HasMultiTrialRole(e, l, a) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamMultiTrialRole"), !1) : !RoleUtils_1.RoleUtils.HasSameRole(e, l, a) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamSameRole"), !1)))
        };
        this.IsConfirmButtonEnable = (e, o, r) =>
        {
            var t = ModelManager_1.ModelManager.FormationModel;
            e = t.IsInEditingFormation(o, e);
            return 0 === t.GetEditingRoleIdList(o).length || !(t.GetEditingRoleId(o, r) <= 0 && e)
        };
        this.GetConfirmButtonTextId = (e, o, r) =>
        {
            var t, l;
            if (e) return this.IsNeedRevive(e, o) ? "EditBattleTeamRevive" : (l = (t = ModelManager_1.ModelManager.FormationModel).IsInEditingFormation(o, e); e = t.GetEditingRolePosition(o, e); 0 === t.GetEditingRoleIdList(o).length ? "JoinText" : t.GetEditingRoleId(o, r) <= 0 ? l ? "ChangeText" : "JoinText" : l ? 0 === e ? "JoinText" : e === r ? "GoDownText" : "ChangeText" : "ChangeText")
        }
    }
}
exports.FormationContextValidator = FormationContextValidator;
const blockReasonEffects = {
    [1]:
    {
        LogMessage: "打开编队按钮时,未满足开启条件",
        LogOnly: !0
    },
    2:
    {
        LogMessage: "打开编队按钮时,行为树锁定中",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    3:
    {
        LogMessage: "打开编队按钮时,当前编队为声骸编队,无法打开",
        TipsId: PHANTOM_TEAM_TIPS
    },
    4:
    {
        LogMessage: "打开编队按钮时,当前实体不存在",
        LogOnly: !0
    },
    5:
    {
        LogMessage: "打开编队按钮时,当前编队已死亡",
        LogOnly: !0
    },
    6:
    {
        LogMessage: "打开编队按钮时,当前实体的 TagComponent 不存在",
        LogOnly: !0
    },
    7:
    {
        LogMessage: "打开编队按钮时,当前实体的 CharacterBuffComponent 不存在",
        LogOnly: !0
    },
    8:
    {
        LogMessage: "打开编队按钮时,当前角色在载具上",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    9:
    {
        LogMessage: "打开编队按钮时,有试用角色无法打开",
        TipsId: FORBIDDEN_STAT_TIPS,
        PromptCode: TRIAL_ROLE_LIMIT_PROMPT
    },
    10:
    {
        LogMessage: "打开编队按钮时,当前角色正在水中",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    11:
    {
        LogMessage: "打开编队按钮时,当前角色正在播放溺水",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    12:
    {
        LogMessage: "打开编队按钮时,当前角色处于空中",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    13:
    {
        LogMessage: "打开编队按钮时,当前角色在战斗中",
        TipsId: FORBIDDEN_IN_FIGHT_TIPS
    },
    14:
    {
        LogMessage: "打开编队按钮时,当前角色处于攀爬中",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    15:
    {
        LogMessage: "打开编队按钮时,当前角色不能切人",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    16:
    {
        LogMessage: "打开编队按钮时,当前角色为声骸变身状态且处于空中",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    17:
    {
        LogMessage: "打开编队按钮时,当前角色在电梯中",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    18:
    {
        LogMessage: "打开编队按钮时,当前角色在水面上行走",
        TipsId: FORBIDDEN_STAT_TIPS
    },
    19:
    {
        LogMessage: "打开编队按钮时,在非战斗编队中无法打开",
        LogOnly: !0
    }
};

function applyOpenViewBlockReason(e)
{
    var o;
    0 !== e && ((o = blockReasonEffects[e]) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, o.LogMessage), void 0 !== o.TipsId && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(o.TipsId), void 0 !== o.PromptCode && ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(o.PromptCode)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[FormationValidators] 未配置阻断副作用:{Reason}", ["{Reason}", String(e)]))
}
exports.applyOpenViewBlockReason = applyOpenViewBlockReason;
//# sourceMappingURL=FormationValidators.js.map
