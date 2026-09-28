"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getVisionSkill1SkillId = exports.visionSkill1OnRelease = exports.visionSkill1OnPress = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../../../../../Global");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiBlueprintFunctionLibrary_1 = require("../../../../../../Module/BpBridge/UiBlueprintFunctionLibrary");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
ScrollingTipsController_1 = require("../../../../../../Module/ScrollingTips/ScrollingTipsController");
ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain");
VehicleController_1 = require("../../../../../Vehicle/Controller/VehicleController");
CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes");
FollowUtils_1 = require("../../Abilities/Follow/FollowUtils");
SpecialSkillAimisi_1 = require("../../Skill/SpecialSkill/SpecialSkillAimisi");
InputDefine_1 = require("./InputDefine");
InputFunctionCommon_1 = require("./InputFunctionCommon");
class InputFunctionContext
{
    constructor(e, i)
    {
        this.Entity = e;
        this.SkillId = i
    }
    IsValid()
    {
        return this.Entity.Valid
    }
}
class DisableHandler extends ResponsibilityChain_1.AbstractHandler
{
    CanHandle(e)
    {
        return !0
    }
    ExecuteProcessing(e)
    {}
    ExecuteStopping(e)
    {}
}
class MotorFunctionDisableHandler extends DisableHandler
{
    ShouldStop(e)
    {
        return !VehicleController_1.VehicleController.CheckMotorAllowed()
    }
}
class CharacterResponseInputDisableHandler extends DisableHandler
{
    ShouldStop(e)
    {
        return !(0, InputFunctionCommon_1.canCharacterResponseInput)()
    }
}
class PositionStateDisableHandler extends DisableHandler
{
    ShouldStop(e)
    {
        var i = e.Entity.GetComponent(117)?.PositionState;
        switch (e.SkillId)
        {
            case InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE:
            case InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE_AUTOPILOT:
                return i !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground && i !== CharacterUnifiedStateTypes_1.ECharPositionState.Air;
            case InputDefine_1.SKILL_ID_SUMMON_PARK_MOTOCYCLE:
                return i !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground;
            default:
                return !1
        }
    }
}
class TagDisableHandler extends DisableHandler
{
    ShouldStop(e)
    {
        var i = e.Entity.GetComponent(225);
        if (i) switch (e.SkillId)
        {
            case InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE:
                return i.HasAnyTag(TagDisableHandler.xpg);
            case InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE_AUTOPILOT:
                return i.HasTag(1996802261);
            case InputDefine_1.SKILL_ID_SUMMON_PARK_MOTOCYCLE:
                return i.HasAnyTag(TagDisableHandler.Okg)
        }
        return !1
    }
}
TagDisableHandler.xpg = [1996802261, 229891237];
TagDisableHandler.Okg = [...TagDisableHandler.xpg, -1178928415, 283451623, -2112257652, 1950824539, 1949638808];
class EntityDisableHandler extends DisableHandler
{
    ShouldStop(e)
    {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        n = FollowUtils_1.FollowUtils.GetPlayerFollowVehicle(i, "Motorcycle")?.Entity?.GetComponent(274);
        switch (e.SkillId)
        {
            case InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE:
            case InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE_AUTOPILOT:
                return !e.Entity.Id || !n || void 0 === n.GetMotorcycleSummonTrans(e.Entity.Id);
            case InputDefine_1.SKILL_ID_SUMMON_PARK_MOTOCYCLE:
                return !e.Entity.Id || !n;
            default:
                return !1
        }
    }
}
class OnlineDisableHandler extends DisableHandler
{
    ShouldStop(e)
    {
        return e.SkillId === InputDefine_1.SKILL_ID_SUMMON_PARK_MOTOCYCLE && ModelManager_1.ModelManager.GameModeModel.IsMulti
    }
}
const motorcycleDisableChain = new MotorFunctionDisableHandler;
SOAR_HEIGHT_LIMIT = (motorcycleDisableChain.SetNext(new CharacterResponseInputDisableHandler).SetNext(new PositionStateDisableHandler).SetNext(new TagDisableHandler).SetNext(new EntityDisableHandler).SetNext(new OnlineDisableHandler), 650);
soarLandDetectOffset = new UE.VectorDouble(1100, 0, -500);
ROLE_ID_CALBRENA = 1208;
PROFILE_KEY = "SoarEnterDetect";
tmpVector = Vector_1.Vector.Create();

function visionSkill1TraceDetectHasGround(e)
{
    var i;
    e = e.GetComponent(3);
    return !!e && ((i = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace()).WorldContextObject = e.Actor; i.Radius = e.ScaledRadius, TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, e.FloorLocation), tmpVector.FromUeVector(e.ActorTransform.TransformVectorNoScale(soarLandDetectOffset)), tmpVector.AdditionEqual(e.FloorLocation), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, tmpVector), i.ActorsToIgnore.Empty(), TraceElementCommon_1.TraceElementCommon.ShapeTrace(e.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY))
}

function isFollowerDisable(e)
{
    return e.HasAnyTag([1637209445, 1769145221, 525585922, -307714774, 1996624497, -1503953470])
}

function tryExploreDerive(e, i, n, r, l)
{
    if (l === InputDefine_1.SKILL_ID_HOOK)
    {
        var t = e.CharacterActorComponent.CreatureData.GetPbDataId();
        if (ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(t) === ROLE_ID_CALBRENA && n.HasTag(-869438579)) return {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_FLYING_FEATHER
        };
        if (n.HasTag(-1526637662)) return {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_XA_KITE
        };
        if (n.HasTag(-1771378495)) return {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_XA_MOVABLE
        };
        if (n.HasTag(-677422311)) return {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_ROLE_EJECT_START
        };
        if (i.GetComponent(112)?.CanActivateFixHook()) return n.HasTag(-1958756056) ?
        {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_FIX_HOOK_2
        } :
        {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_FIX_HOOK_1
        };
        if (n.HasTag(-1009010563)) return {
            Derived: !0,
            SkillId: 0
        };
        if (n.HasTag(-1002623896)) return {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ExploreToolsDisable011007")
            }
        };
        if (n.HasTag(-833935142)) return {
            Derived: !0,
            SkillId: 0
        }
    }
    else if (l === InputDefine_1.SKILL_ID_SHOW_VISION_ENTRY)
    {
        if (n.HasAnyTag([40422668, 855966206, 504239013, 761126017, -1281364710])) return {
            Derived: !1,
            SkillId: 0
        }
    }
    else if (l === InputDefine_1.SKILL_ID_MANIPULATE)
    {
        if (n.HasTag(-611134292)) return {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_MANIPULATE_EX
        };
        if (n.HasTag(-2047045017)) return {
            Derived: !0,
            SkillId: InputDefine_1.SKILL_ID_STATUE_INTERACT
        };
        if (n.HasTag(504239013) || !n.HasTag(1193763416)) return {
            Derived: !1,
            SkillId: 0
        }
    }
    else if (l === InputDefine_1.SKILL_ID_FOLLOWSHOOTER_AIM_START)
    {
        if (!n.HasTag(-405107291))
        {
            if (n.HasTag(-1488322179) || n.HasTag(-1036349300)) return {
                Derived: !1,
                SkillId: 0,
                OnRejected: () =>
                {
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ExploreToolsShooterDisable")
                }
            };
            if (isFollowerDisable(n)) return {
                Derived: !1,
                SkillId: 0
            }
        }
    }
    else if (l === InputDefine_1.SKILL_ID_XA)
    {
        if (n.HasTag(-143158229)) return {
            Derived: !1,
            SkillId: 0
        };
        if (n.HasTag(-2027866845)) return {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                e.KuroSetMovementMode(
                {
                    Mode: 3,
                    Context: "[visionSkill1Function]"
                })
            }
        };
        const o = i.GetComponent(67)?.CheckSoarAllowed();
        if (!o?.[0]) return {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 40, "Soar not allowed", ["Reason", o?.[1]]), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Flying_Tip_002")
            }
        };
        if (n.HasTag(1996802261)) return {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Flying_Tip_002")
            }
        };
        t = i.GetComponent(117)?.PositionState;
        if (t !== CharacterUnifiedStateTypes_1.ECharPositionState.Air) return t === CharacterUnifiedStateTypes_1.ECharPositionState.Ground ?
        {
            Derived: !1,
            SkillId: InputDefine_1.SKILL_ID_XA_GROUND
        } :
        {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Flying_Tip_002")
            }
        };
        t = i.GetComponent(50)?.GetHeightAboveGround(SOAR_HEIGHT_LIMIT);
        if ((!t || t < SOAR_HEIGHT_LIMIT) && visionSkill1TraceDetectHasGround(i)) return {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Flying_Tip")
            }
        }
    }
    else if (l === InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE || l === InputDefine_1.SKILL_ID_SUMMON_PARK_MOTOCYCLE || l === InputDefine_1.SKILL_ID_SUMMON_MOTOCYCLE_AUTOPILOT)
    {
        if (motorcycleDisableChain.Stop(new InputFunctionContext(i, l))) return {
            Derived: !1,
            SkillId: 0,
            OnRejected: () =>
            {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Flying_Tip_002")
            }
        }
    }
    else if (r === SpecialSkillAimisi_1.AIMISI_MORPH_EXPLORE_SKILL_ID && (!n.HasTag(225676701) || n.HasTag(1175208527))) return {
        Derived: !1,
        SkillId: 0
    };
    return {
        Derived: !1,
        SkillId: l
    }
}

function visionSkill1Function(e)
{
    var i = Global_1.Global.BaseCharacter;
    if (i)
    {
        var n = i.CharacterActorComponent?.Entity;
        if (n)
        {
            var r = n.GetComponent(225);
            if (r && r.Valid && n.GetComponent(50)?.CanResponseInput() && !r.HasTag(-2100129479))
            {
                var l = (0, InputFunctionCommon_1.createInputCommandFromDataTable)(n.Id, 7, 1);
                if (l && !l.TransformData.PriorityBelowExploreDerive) return l.Command;
                l = l?.TransformData.PriorityBelowExploreDerive ? l.Command : void 0;
                if (r.HasTag(-376090703))
                {
                    if (n.GetComponent(196)?.IsOnGroundOrOnWater()) return (0, InputFunctionCommon_1.createSkillCommand)(n, InputDefine_1.SKILL_ID_YUANNIAOZE_TORNADO)
                }
                else
                {
                    if (r.HasTag(-1652473093)) return r.HasTag(2081853303) ? (0, InputFunctionCommon_1.createSkillCommand)(n, InputDefine_1.SKILL_ID_CHENGXIAOSHAN_TIMEDILATION_STOP) : (0, InputFunctionCommon_1.createSkillCommand)(n, InputDefine_1.SKILL_ID_CHENGXIAOSHAN_TIMEDILATION);
                    if (r.HasTag(-648597304)) return isFollowerDisable(r) ? void 0 : (0, InputFunctionCommon_1.createSkillCommand)(n, InputDefine_1.SKILL_ID_FOLLOWSHOOTER_AIM_START)
                }
                var t = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId;
                if (!t) return l;
                let e = 0;
                var o = PhantomUtil_1.PhantomUtil.GetVisionData(t);
                i = tryExploreDerive(i, n, r, t; e = o && 2 === o.类型 ? o.技能ID : e);
                if (e = i.SkillId, !i.Derived)
                {
                    if (l) return l;
                    i.OnRejected?.()
                }
                if (0 !== e)
                {
                    if (ModelManager_1.ModelManager.ExploreSkillFlagModel.GetExploreSkillFlagEnable(e)) return r = n?.GetComponent(61), ModelManager_1.ModelManager.RouletteModel.TrySendExploreToolGeneralUseLogData(t, e, r?.FocusTarget?.EntityConfigId), (0, InputFunctionCommon_1.createSkillCommand)(n, e);
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ExploreTeleporterBan")
                }
            }
        }
    }
}

function visionSkill1OnPress(e)
{
    if (!Info_1.Info.IsInTouch()) return visionSkill1Function(e)
}

function visionSkill1OnRelease(e)
{
    if (Info_1.Info.IsInTouch() && !UiBlueprintFunctionLibrary_1.default.IsLongPressExploreButton()) return visionSkill1Function(e)
}

function getVisionSkill1SkillId()
{
    var e = visionSkill1Function(0);
    if (e) return e.IntValue
}
exports.visionSkill1OnPress = visionSkill1OnPress;
exports.visionSkill1OnRelease = visionSkill1OnRelease;
exports.getVisionSkill1SkillId = getVisionSkill1SkillId;
//# sourceMappingURL=InputFunctionVisionSkill1.js.map
