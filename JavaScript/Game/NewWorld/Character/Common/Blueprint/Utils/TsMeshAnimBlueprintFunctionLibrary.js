"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    TsBaseCharacter_1 = require("../../../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    AudioUtils_1 = require("../../../../../Utils/AudioUtils");
class TsMeshAnimBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static MainAnimInstance(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 191)
            ?.MainAnimInstance
    }
    static MainAnimInstanceForVehicle(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 252)
            ?.MainAnimInstance
    }
    static GetSightDirect(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 49)
            ?.GetSightDirect()
    }
    static GetHeadBaseYawBuffer(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 49)
            ?.GetHeadBaseYawBuffer() ?? 0
    }
    static GetHulu(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.Hulu
    }
    static GetBattleIdleTime(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 191)
            ?.BattleIdleEndTime
    }
    static GetDisableBlink(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 49)
            ?.DisableBlink ?? !1
    }
    static GetIgnoreMontageBlinkCurve(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 49)
            ?.IgnoreMontageBlinkCurve ?? !1
    }
    static EnterBattleIdle(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 191)
            ?.EnterBattleIdle()
    }
    static SetTransformWithModelBuffer(t, e, i) {
        var n = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        (n = n || EntitySystem_1.EntitySystem.GetComponent(t, 252)) && n.SetTransformWithModelBuffer(e, i)
    }
    static SetSightDirectEnable(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 49);
        t && (t.EnableSightDirect = e)
    }
    static HideWeaponsWhenHideBones(t, e, i) {
        EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.HideWeaponsWhenHideBones(e, i)
    }
    static ChangeWeaponHangState(t, e, i, n, r) {
        EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.ChangeWeaponHangState(e, (0, puerts_1.$unref)(n), (0, puerts_1.$unref)(r), i,
                "TsMeshAnimBlueprintFunctionLibrary")
    }
    static GetCurrentWeaponHangState(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?._Pr
    }
    static GetIsCurrentWeaponHideEffectPlaying(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.IsCurrentWeaponHideEffectPlaying() ?? !1
    }
    static ChangeWeapon(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.ChangeWeaponByWeaponSocketItem(e)
    }
    static GetRandomStandActionIndex(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 191)
            ?.GetRandomStandActionIndex()
    }
    static HideWeapon(t, e, i, n, r = !1) {
        EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.HideWeapon(i, e, n, !1, r ? 1 : 0, "TsMeshAnimBlueprintFunctionLibrary")
    }
    static HideHulu(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 88)
            ?.SetHuluHidden(e)
    }
    static GetDegMovementSlope(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 191)
            ?.DegMovementSlope
    }
    static GetRoleFootStepState(t) {
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 0),
            e = t.GetEntityType();
        if (e === Protocol_1.Aki.Protocol.kks.Proto_Player) {
            e = t.GetPlayerId(), e = ModelManager_1.ModelManager.PlayerInfoModel.GetId() === e, t = t
            .GetRoleId(), t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t, e);
            if (t) {
                e = t.GetRoleConfig();
                if (e) return e.FootStepState
            }
        }
    }
    static SetIkMeshOffset(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        t && (t.IkMeshOffset = e)
    }
    static GetWeaponBreachLevel(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 88);
        return t ? t.GetWeaponBreachLevel() : -1
    }
    static UpdateAnimInfoMeshAnim(t, e) {
        var i, n, r = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        r?.Valid && (e = e, i = r.AnimLogicParamsSetter, n = r.BattleIdleEndTime, i.BattleIdleTime !== n && (i
                .BattleIdleTime = n, e.BattleIdleTimeRef = n), n = r.DegMovementSlope, i
            .DegMovementSlope !== n && (i.DegMovementSlope = n, e.DegMovementSlopeRef = n), n = r
            .GetTsSightDirect(), i.SightDirect.Equals(n) || (i.SightDirect.DeepCopy(n), e.SightDirectRef = n
                .ToUeVectorOld()), n = r.DisableBlink, i.DisableBlink !== n && (i.DisableBlink = n, e
                .DisableBlinkRef = n), n = r.IgnoreMontageBlinkCurve, i.IgnoreMontageBlinkCurve !== n && (i
                .IgnoreMontageBlinkCurve = n, e.IgnoreMontageBlinkCurve = n), r = EntitySystem_1
            .EntitySystem.GetComponent(t, 79)
            .GetRagRollQuitState(), i.RagQuitState !== r) && (i.RagQuitState = r, e.RagQuitStateRef = r)
    }
    static UpdateAnimInfoMeshAnimRoleNpc(t, e) {
        var i, n, t = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        t?.Valid && (e = e, i = t.AnimLogicParamsSetter, n = t.DegMovementSlope, i.DegMovementSlope !== n && (i
                .DegMovementSlope = n, e.DegMovementSlopeRef = n), n = t.GetTsSightDirect(), i.SightDirect
            .Equals(n) || (i.SightDirect.DeepCopy(n), e.SightDirectRef = n.ToUeVectorOld()), n = t
            .DisableBlink, i.DisableBlink !== n && (i.DisableBlink = n, e.DisableBlinkRef = n), n = t
            .IgnoreMontageBlinkCurve, i.IgnoreMontageBlinkCurve !== n && (i.IgnoreMontageBlinkCurve = n, e
                .IgnoreMontageBlinkCurve = n), n = t.GetTsLookAt(), i.LookAt.Equals(n) || (i.LookAt
                .DeepCopy(n), e.LookAtRef = n.ToUeVector2D()), i.EnableBlendSpaceLookAt !== t
            .EnableBlendSpaceLookAt && (i.EnableBlendSpaceLookAt = t.EnableBlendSpaceLookAt, e
                .EnableBlendSpaceLookAtRef = t.EnableBlendSpaceLookAt), i.EnableLowerBlend !== t
            .EnableLowerBlend && (i.EnableLowerBlend = t.EnableLowerBlend, e.StateLowerBlend = t
                .EnableLowerBlend), i.EnableLeftArmBlend !== t.EnableLeftArmBlend && (i.EnableLeftArmBlend =
                t.EnableLeftArmBlend, e.StateLeftArmBlend = t.EnableLeftArmBlend), i.EnableRightArmBlend !==
            t.EnableRightArmBlend && (i.EnableRightArmBlend = t.EnableRightArmBlend, e.StateRightArmBlend =
                t.EnableRightArmBlend), n = t.DisableHumanIk, i.DisableHumanIk !== n) && (i.DisableHumanIk =
            n, e.DisableHumanIkRef = n)
    }
    static UpdateAnimInfoHoldingHandsRoleNpc(t, e) {
        var i, n = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        n?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 332)) && (e = e, n = n
            .AnimLogicParamsSetter, (i = t.GetHandIkTarget(0)) && !n.LeftHandIkTarget.Equals(i) && (n
                .LeftHandIkTarget.DeepCopy(i), i = t.GetHandIkTargetUe(0)) && (e.LeftHandIKTargetCS = i), (
                i = t.GetHandIkTarget(1)) && !n.RightHandIkTarget.Equals(i) && (n.RightHandIkTarget
                .DeepCopy(i), i = t.GetHandIkTargetUe(1)) && (e.RightHandIKTargetCS = i), (i = t
                .GetIsHoldingHands()) !== n.IsHoldingHands && (n.IsHoldingHands = i, e.IsHoldingHands = i),
            (i = t.GetIsBeHoldingHands()) !== n.IsBeHoldingHands && (n.IsBeHoldingHands = i, e
                .IsBeHoldingHands = i), (i = t.GetHandReachable(0) || t.GetHandReachable(1)) !== n
            .IsHoldingHandsReachable && (n.IsHoldingHandsReachable = i, e.IsHoldingHandsReachable = i), (i =
                t.GetIsAcceptingInvitation()) !== n.IsAcceptingInvitation) && (n.IsAcceptingInvitation = i,
            e.IsAcceptingInvitation = i)
    }
    static UpdateFootstepAudioEvent(t, i, n) {
        var r = n.碰撞信息;
        if (n["状态-地面-Sprint"] || r.bBlockingHit) {
            t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
            if (t?.Valid) {
                var a = t.Owner;
                if (a instanceof TsBaseCharacter_1.default) {
                    EventSystem_1.EventSystem.EmitWithTarget(t.Entity, EventDefine_1.EEventName
                        .OnCharFootOnTheGround, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCharFootOnTheGround, !1);
                    t = t.Entity.GetComponent(54);
                    if (t?.Valid) {
                        var s = t.GetAkComponentBySocketName(FNameUtil_1.FNameUtil.GetDynamicFName("hitcase"));
                        if (s?.IsValid()) {
                            var o = a.CharRenderingComponent.GetInWater() ? n.缓存角色位置 : r.Location;
                            let e = "";
                            var y = GlobalData_1.GlobalData.World;
                            if (a.CharRenderingComponent.GetInWater()) UE.AkGameplayStatics.SetRTPCValue(void 0,
                                t.WaterDepth, 0, void 0, FNameUtil_1.FNameUtil.NONE), e = "WaterSurface";
                            else {
                                if (!y?.IsValid()) return;
                                {
                                    a = UE.KismetMathLibrary.Conv_VectorToVectorDouble(o), y = AudioUtils_1
                                        .AudioUtils.QueryFoliageAudioPhysicalMaterial(a);
                                    let t = r.PhysMaterial;
                                    o = (t = y.IsHitFoliage && y.PhysicalMaterial ? y.PhysicalMaterial : t)
                                        ?.SurfaceType, a = o ? UE.KuroAudioMaterialSettings
                                        .GetFootstepTextureName(o) : FNameUtil_1.FNameUtil.NONE;
                                    e = 0 < (e = a === FNameUtil_1.FNameUtil.NONE ? a.toString() : "")
                                        .length ? e : "DirtSurface"
                                }
                            }
                            s.SetSwitch(void 0, "FootStep_Ground_Texture", e), t.FootSwitch = e, s.SetSwitch(
                                    void 0, "FootStep_Shoes", TsMeshAnimBlueprintFunctionLibrary
                                    .GetRoleFootStepState(i)), n["状态-地面-Walk"] || n["状态-跑停-WalkStop"] ? s
                                .PostAkEvent(n.WalkAkAudioEvent, 0, void 0, "") : n["状态-地面-Run"] || n[
                                    "状态-跑停-RunStop"] ? s.PostAkEvent(n.RunAkAudioEvent, 0, void 0, "") : n[
                                    "状态-地面-Sprint"] || n["状态-跑停-SprintStop"] ? s.PostAkEvent(n
                                    .SprintAkAudioEvent, 0, void 0, "") : s.PostAkEvent(n.FallbackAkAudioEvent,
                                    0, void 0, "")
                        }
                    }
                }
            }
        }
    }
    static ChangeTickOverlap(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 128)
            .SetTakeOverTick(e)
    }
    static AnimTurnLog(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "AnimTurn 1058338", ["EntityId", t], [
            "CurrentFacing", e.ActorRotationProxy
        ], ["InputFace", e.InputRotatorProxy])
    }
    static IsNpcTurning(t) {
        return !!EntitySystem_1.EntitySystem.GetComponent(t, 195)
            ?.IsTurning
    }
    static SetSightSpeedAndRatio(t, e, i) {
        EntitySystem_1.EntitySystem.GetComponent(t, 191)
            ?.SetSightSpeedAndRatio(e, i)
    }
    static UpdateAndGetRotateBonesMap(t, e, i, n) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        t && t.RotateBonesToTargetMgr && (t.RotateBonesToTargetMgr.Update(e), t.RotateBonesToTargetMgr
            .GetActivateBones((0, puerts_1.$unref)(i)), t.RotateBonesToTargetMgr.GetTargetOffset((0,
                puerts_1.$unref)(n)))
    }
    static SetSightDirectLimitAngles(t, e, i, n) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 49);
        t && t.SetSightLimit([-e, e], [i, n], !0)
    }
    static SetRotateBonesToTagertDefault(t, e, i, n) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        t && t.RotateBonesToTargetMgr && t.RotateBonesToTargetMgr.SetDefaultTarget(e, i, n)
    }
    static SetRotateBonesToTagertWithTime(t, e, i) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        t && t.RotateBonesToTargetMgr && t.RotateBonesToTargetMgr.SetBoneToTarget((0, puerts_1.$unref)(e), i)
    }
}
exports.default = TsMeshAnimBlueprintFunctionLibrary;
//# sourceMappingURL=TsMeshAnimBlueprintFunctionLibrary.js.map
