"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterUtils = void 0;
const Log_1 = require("../../../Core/Common/Log");
CalabashMeshById_1 = require("../../../Core/Define/ConfigQuery/CalabashMeshById");
MonsterBattleConfById_1 = require("../../../Core/Define/ConfigQuery/MonsterBattleConfById");
MonsterBattleConfByRoleId_1 = require("../../../Core/Define/ConfigQuery/MonsterBattleConfByRoleId");
MonsterPerformanceConfById_1 = require("../../../Core/Define/ConfigQuery/MonsterPerformanceConfById");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
FollowUtils_1 = require("./Common/Component/Abilities/Follow/FollowUtils");
CustomMovementDefine_1 = require("./Common/Component/Move/CustomMovementDefine");
class CharacterUtils
{
    static IsCharacterMonsterOrSummoned(e)
    {
        return !!e?.Valid && !(!(e = e.Entity.GetComponent(0))?.Valid || !e.IsCharacterMonster() && !e.IsSummonByCharacterMonster())
    }
    static CanCharacterMonsterOrSummonedDisplayEffect(e)
    {
        var t;
        return !!e?.Valid && !!(t = e.Entity.GetComponent(0))?.Valid && (t.IsCharacterMonster() ? this.Jil(e) : !t.IsSummonByCharacterMonster() || (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.GetSummonerId()); this.Jil(e)))
    }
    static Jil(t)
    {
        if (t?.Valid)
        {
            var r = t.Entity.GetComponent(0);
            n = t.Entity.GetComponent(46);
            o = t.Entity.GetComponent(229);
            let e = void 0;
            t = r.GetMonsterComponent()?.FightConfigId;
            t = (t && (e = MonsterBattleConfById_1.configMonsterBattleConfById.GetConfig(t)); r.GetRoleId());
            r = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(t);
            if (e = r ? MonsterBattleConfByRoleId_1.configMonsterBattleConfByRoleId.GetConfig(r) : e)
            {
                var t = MonsterPerformanceConfById_1.configMonsterPerformanceConfById.GetConfigList(e.MonsterPerformanceId);
                M = n.CurrentSkill?.SkillId ?? 0;
                for (const s of t ?? [])
                    if (s.SkillIds.includes(M))
                    {
                        var a = s.Tag;
                        if (!a) return !0;
                        a = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(a);
                        if (a && o.HasTag(a)) return !0
                    }
            }
        }
        return !1
    }
    static GetHuluModelId(e)
    {
        var t = CalabashMeshById_1.configCalabashMeshById.GetConfig(e);
        return t ? t.MeshId : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 29, "势力.xlsx里没有配葫芦模型ID", ["partyId", e]), 0)
    }
    static GetMovementModeName(e)
    {
        switch (e)
        {
            case 0:
                return "MOVE_None";
            case 1:
                return "MOVE_Walking";
            case 2:
                return "MOVE_NavWalking";
            case 3:
                return "MOVE_Falling";
            case 4:
                return "MOVE_Swimming";
            case 5:
                return "MOVE_Flying";
            case 6:
                return "MOVE_Custom";
            case 7:
                return "MOVE_WalkingOnAir";
            default:
                return "请补充运动模式定义"
        }
    }
    static GetCustomMovementModeName(e)
    {
        switch (e)
        {
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_CLIMB:
                return "CUSTOM_MOVEMENTMODE_CLIMB";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM:
                return "CUSTOM_MOVEMENTMODE_SWIM";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_GLIDE:
                return "CUSTOM_MOVEMENTMODE_GLIDE";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_PENDULUM:
                return "CUSTOM_MOVEMENTMODE_PENDULUM";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SLIDE:
                return "CUSTOM_MOVEMENTMODE_SLIDE";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER:
                return "CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_LEISURE:
                return "CUSTOM_MOVEMENTMODE_LEISURE";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SOAR:
                return "CUSTOM_MOVEMENTMODE_SOAR";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SKI:
                return "CUSTOM_MOVEMENTMODE_SKI";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_ROLL:
                return "CUSTOM_MOVEMENTMODE_ROLL";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_KITE:
                return "CUSTOM_MOVEMENTMODE_KITE";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE:
                return "CUSTOM_MOVEMENTMODE_RIDE";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE:
                return "CUSTOM_MOVEMENTMODE_RAIL_SLIDE";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SPLINE_CLIMB:
                return "CUSTOM_MOVEMENTMODE_SPLINE_CLIMB";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWING:
                return "CUSTOM_MOVEMENTMODE_SWING";
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOATING:
                return "CUSTOM_MOVEMENTMODE_FLOATING";
            default:
                return "请补充自定义运动模式定义"
        }
    }
    static GetVehicleMovementModeName(e)
    {
        switch (e)
        {
            case 0:
                return "KURO_VEHICLE_MOVE_None";
            case 1:
                return "KURO_VEHICLE_MOVE_Falling";
            case 2:
                return "KURO_VEHICLE_MOVE_Shipping";
            case 3:
                return "KURO_VEHICLE_MOVE_Motorcycling";
            case 4:
                return "KURO_VEHICLE_MOVE_Custom";
            default:
                return "请补充载具运动模式定义"
        }
    }
    static CanEntityPossessedByAi(e)
    {
        var e = e.Entity;
        return !(!e || !e.IsInit || (e.GetComponent(17)?.IsDead() ?? !0) || !(e = e.GetComponent(54))) && e.HasAiConfig()
    }
    static SetEntityPossessedByAi(e, t)
    {
        var r, n, o;
        return !!this.CanEntityPossessedByAi(e) && !!(r = (e = e.Entity).GetComponent(54)) && (r.IsActorUnderControl() || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 116, "SetEntityControlByAi", ["entity", e]); n = e.GetComponent(71); o = e.GetComponent(3); e = e.GetComponent(197), n?.ClearMoveVectorCache(), n?.SetActive(!1), o?.ClearInput(), e?.StopMove(!1, t), o?.RestoreDefaultController(), e?.StopAllAddMove(); r.SetAiEnableByPlayerControl(!0), r.PerformPossess()), !0)
    }
    static GetMechaDriver(e)
    {
        e = e ?? ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        e = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(e);
        return e && e.Valid ? (e.Entity?.GetComponent(402))?.GetDriver() ?? 0 : 0
    }
    static SetMechaDriver(e, t)
    {
        var t = t ?? ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(t);
        t && t.Valid && (t = t.Entity?.GetComponent(402); 0 === e ? t?.ClearDriver() : t?.SetDriver(e))
    }
    static ClearMechaDriver(e = !1, t)
    {
        t = t ?? ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(t);
        t && t.Valid && (t.Entity?.GetComponent(402))?.ClearDriver(e)
    }
    static RestoreMechaDriver(e)
    {
        var t;
        e = e ?? ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        e = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(e);
        e && e.Valid && ((t = (e = e.Entity?.GetComponent(402))?.GetLastDriver()) ? e?.SetDriver(t) : e?.ClearDriver())
    }
}
exports.CharacterUtils = CharacterUtils;
//# sourceMappingURL=CharacterUtils.js.map
