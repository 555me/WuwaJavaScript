"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SelfieLogic = exports.SelfieMontageData = exports.SELFIE_MONTAGE_DT_PATH = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../../../Core/Utils/DataTableUtil");
Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../../../GlobalData");
HoldingHandsUtils_1 = require("../../../../../../Module/HoldHands/HoldingHandsUtils");
CharacterNameDefines_1 = require("../../../CharacterNameDefines");
SELFIE_TAG_ID = (exports.SELFIE_MONTAGE_DT_PATH = "/Game/Aki/Character/Role/Common/Data/DT/DT_SelfieMontageConfig.DT_SelfieMontageConfig", -682463892);
SELFIE_FORBID_CLIMB_TAG_ID = 1448371427;
SELFIE_ABP_CLASS_NAME = new UE.FName("ABP_BaseRole_Gameplay_Selfie_C");
SELFIE_DEBUG_ARROW_LENGTH = 100;
SELFIE_DEBUG_ARROW_SIZE = 20;
SELFIE_DEBUG_ARROW_THICKNESS = 2;
SELFIE_DEBUG_IK_SPHERE_RADIUS = 4;
SELFIE_DEBUG_IK_SPHERE_SEGMENTS = 6;
selfieDebugSightColor = new UE.LinearColor(1, 0, 0, 1);
selfieDebugCameraColor = new UE.LinearColor(0, 1, 0, 1);
selfieDebugIkColor = new UE.LinearColor(0, 0, 1, 1);
class SelfieMontageData
{
    constructor(t)
    {
        this.ConfigId = 0;
        this.MontageType = 0;
        this.MontageRef = void 0;
        this.ConfigId = t.ConfigId;
        this.MontageType = t.MontageType;
        this.MontageRef = t.MontageRef
    }
}
exports.SelfieMontageData = SelfieMontageData;
class SelfieMontageSlot
{
    constructor()
    {
        this.Token = 0;
        this.ConfigId = 0;
        this.DataTablePath = "";
        this.Montage = void 0;
        this.AnimInstance = void 0
    }
    Clear()
    {
        this.ConfigId = 0;
        this.DataTablePath = "";
        this.Montage = void 0;
        this.AnimInstance = void 0
    }
    IsCurrent(t, i)
    {
        return this.ConfigId === t && this.DataTablePath === i
    }
}
class SelfieSightLimitSnapshot
{
    constructor(t)
    {
        this.ALS = void 0;
        this.ALS = t.GetSightLockData();
        this.ALS || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] ApplyLimit SightLockDataCache 为空")
    }
    ApplyLimit(t, i, e, s, h)
    {
        this.ALS ? t.SetSightBoneLimit(e[0], e[1], i[0], i[1], 0, s ?? this.ALS.SightDirectInSightBone, h ?? this.ALS.UpAxisInSightBone) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] ApplyLimit SightLockDataCache 为空")
    }
    Restore(t)
    {
        this.ALS ? t.SetSightBoneLimit(this.ALS.YawLimit[0]; this.ALS.YawLimit[1]; this.ALS.PitchLimit[0]; this.ALS.PitchLimit[1]; this.ALS.AssistLimit; this.ALS.SightDirectInSightBone; this.ALS.UpAxisInSightBone) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] Restore SightLockDataCache 为空")
    }
}
class SelfieLogic
{
    constructor()
    {
        this.Jh = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.Lie = void 0;
        this.shS = new HoldingHandsUtils_1.IkTarget;
        this.ahS = new UE.IKTarget;
        this.hhS = Transform_1.Transform.Create();
        this.lhS = Vector_1.Vector.Create();
        this.Fih = !1;
        this.chS = !1;
        this.dhS = Vector_1.Vector.Create();
        this.mhS = Vector_1.Vector.Create();
        this.ghS = Vector_1.Vector.Create();
        this.fhS = !1;
        this.vhS = !1;
        this.yhS = void 0;
        this.ShS = !1;
        this.IhS = !1;
        this.OBM = !1;
        this.ThS = new Map;
        this.RhS = "";
        this.LhS = !1;
        this.whS = new Map;
        this.bhS = new Map
    }
    EnterSelfie(t, i, e, s)
    {
        return this.fhS && this.LeaveSelfie();
        this.eQt(t);
        this.Gce && this.oRe && this.Lie ? (this.fhS = !0; this.PhS(); this.oRe.EnableSelfieSight(); this.DhS(i, e, s), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 106, "[Selfie] Enter", ["EntityId", t.Id]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] Enter 组件无效", ["EntityId", t.Id]); this.uwp(), !1)
    }
    LeaveSelfie()
    {
        this.fhS && (this.AhS(); this.ClearLeftHandIk(); this.oRe?.DisableSelfieSight(); this.UhS(); this.fhS = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("PhotoCamera", 106, "[Selfie] Leave", ["EntityId";
this.Jh?.Id ?? 0]);
        this.uwp()
    }
    IsInSelfie()
    {
        return this.fhS
    }
    UpdateSelfieSightLimit(t, i)
    {
        this.fhS && this.oRe && this.yhS && this.LcS(t, i)
    }
    SetSightByCameraLocation(t)
    {
        this.fhS && (this.oRe?.SetSelfieCameraWorldLocation(t); this.Fih) && this.xhS(t)
    }
    SetLeftHandIkByCameraPose(t, i, e)
    {
        var s, h, o;
        this.fhS && (h = (s = this.oRe?.MainAnimInstance)?.LogicParams; o = this.oRe?.Actor?.Mesh, s) && h && o && (this.hhS.FromUeTransform(o.D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.ROOT)); this.lhS.DeepCopy(t); this.hhS.InverseTransformPosition(this.lhS; this.shS.Location); this.hhS.InverseTransformRotation(i; this.shS.Rotation); this.ahS.Location = this.shS.Location.ToUeVectorOld(); this.ahS.Rotation = this.shS.Rotation.ToUeQuat(); this.ahS.Alpha = 1; h.LeftHandIKTargetCS = this.ahS; h.SelfiePhotoArmAngle = -e; this.chS) && (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), SELFIE_DEBUG_IK_SPHERE_RADIUS, SELFIE_DEBUG_IK_SPHERE_SEGMENTS, selfieDebugIkColor, 0, SELFIE_DEBUG_ARROW_THICKNESS); this.hhS.TransformPosition(this.shS.Location; this.lhS), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), SELFIE_DEBUG_IK_SPHERE_RADIUS, SELFIE_DEBUG_IK_SPHERE_SEGMENTS, new UE.LinearColor(0, 1, 1, 1), 0, SELFIE_DEBUG_ARROW_THICKNESS))
    }
    ClearLeftHandIk()
    {
        var t = this.oRe?.MainAnimInstance?.LogicParams;
        t && (this.shS.Alpha = 0; this.ahS.Alpha = 0; t.LeftHandIKTargetCS = this.ahS)
    }
    ClearSight()
    {
        this.oRe?.ClearSelfieCameraWorldLocation()
    }
    PlaySelfieMontageByConfigId(t, i; e = exports.SELFIE_MONTAGE_DT_PATH)
    {
        if (!this.fhS || !this.Jh) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 未进入自拍，跳过播放蒙太奇", ["ConfigId", t]), !1;
        var s = this.GetSelfieMontageConfig(t, i, e);
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇配置不存在", ["ConfigId", t]), !1;
        const h = s.MontageRef?.ToAssetPathName();
        if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇软引用为空", ["ConfigId", t]), !1;
        const o = this.BhS(i);
        a = (this.khS(o); o.ConfigId = t; o.DataTablePath = e, ++o.Token);
        return ResourceSystem_1.ResourceSystem.LoadAsync(h, UE.AnimMontage; t =>
        {
            var i;
            this.fhS && a === o.Token && (t?.IsValid() ? (i = this.GhS()) ? i.Montage_Play(t, 1, 0, 0, !1) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇播放失败", ["path", h]), o.Clear()) : (o.Montage = t; o.AnimInstance = i) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 获取 GameplayABP 实例失败", ["EntityId";
this.Jh?.Id ?? 0]), o.Clear()) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇加载失败", ["path", h]), o.Clear()))
        }), !0
    }
    GetSelfieMontageConfig(t, i; e = exports.SELFIE_MONTAGE_DT_PATH)
    {
        if (this.qhS(e)) return this.OhS(i)?.get(t)
    }
    CancelSelfieMontageByConfigId(t, i; e = exports.SELFIE_MONTAGE_DT_PATH; s = 0)
    {
        i = this.ThS.get(i);
        return i && i.IsCurrent(t, e) ? (this.khS(i, s), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 取消的蒙太奇不是当前播放目标", ["ConfigId", t]), !1)
    }
    CancelSelfieMontageByType(t; i = -1)
    {
        t = this.ThS.get(t);
        return t && this.khS(t, i), !0
    }
    BhS(t)
    {
        let i = this.ThS.get(t);
        return i || (i = new SelfieMontageSlot; this.ThS.set(t, i)), i
    }
    khS(t; i = 0)
    {
        t.Token++;
        var e = t.AnimInstance;
        s = t.Montage;
        s?.IsValid() && (e?.IsValid() ? e.Montage_Stop(i, s) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] GameplayABP 实例已失效，蒙太奇可能未正常停止", ["ConfigId", t.ConfigId])), t.Clear()
    }
    AhS(t = 0)
    {
        for (const i of this.ThS.values()) this.khS(i, t)
    }
    Dispose()
    {
        this.LeaveSelfie()
    }
    DhS(t, i, e)
    {
        this.ShS || this.Lie?.AddTag(SELFIE_TAG_ID);
        this.oRe.EnableSightDirect = !0;
        this.LcS(t, i);
        this.NhS();
        this.qBM(e)
    }
    UhS()
    {
        this.Gce?.ActorComp?.Owner && this.FBM();
        this.jhS();
        this.ShS || this.Lie?.RemoveTag(SELFIE_TAG_ID);
        this.oRe && (this.oRe.EnableSightDirect = this.vhS; this.yhS?.Restore(this.oRe))
    }
    eQt(t)
    {
        this.Jh = t;
        this.Gce = t.GetComponent(51);
        this.oRe = t.GetComponent(196);
        this.Lie = t.GetComponent(229)
    }
    PhS()
    {
        this.vhS = this.oRe?.EnableSightDirect ?? !1;
        this.yhS = this.oRe ? new SelfieSightLimitSnapshot(this.oRe) : void 0;
        this.ShS = this.Lie?.HasTag(SELFIE_TAG_ID) ?? !1;
        this.IhS = this.Lie?.HasTag(SELFIE_FORBID_CLIMB_TAG_ID) ?? !1
    }
    qhS(t)
    {
        if (!this.LhS || this.RhS !== t)
        {
            var i = ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable);
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇配置表加载失败", ["path", t]), !1;
            this.whS.clear();
            this.bhS.clear();
            for (const e of DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(i)) this.$hS(e);
            this.RhS = t;
            this.LhS = !0
        }
        return !0
    }
    $hS(t)
    {
        var i = this.OhS(t.MontageType);
        i ? (i.has(t.ConfigId) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 重复的自拍蒙太奇配置", ["ConfigId", t.ConfigId]), i.set(t.ConfigId, new SelfieMontageData(t))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 未支持的自拍蒙太奇类型", ["MontageType", t.MontageType])
    }
    OhS(t)
    {
        switch (t)
        {
            case 0:
                return this.whS;
            case 1:
                return this.bhS;
            default:
                return
        }
    }
    LcS(t, i)
    {
        var e;
        this.oRe && this.yhS && ((e = this.oRe?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)) && UE.KuroStaticLibrary.IsObjectClassByName(e, SELFIE_ABP_CLASS_NAME) ? this.yhS.ApplyLimit(this.oRe, t, i, e.SightDirectInSightBone, e.UpAxisInSightBone) : this.yhS.ApplyLimit(this.oRe, t, i, void 0, void 0))
    }
    qBM(t)
    {
        t <= 0 || !this.Gce || (this.OBM = !0; this.Gce.SetOverrideMaxSpeed(t))
    }
    FBM()
    {
        this.OBM && (this.OBM = !1; this.Gce) && (this.Gce.ResetOverrideMaxSpeed(); this.Gce.ResetMaxSpeed(this.Jh?.GetComponent(118)?.MoveState))
    }
    NhS()
    {
        this.IhS || this.Lie?.AddTag(SELFIE_FORBID_CLIMB_TAG_ID)
    }
    jhS()
    {
        this.IhS || this.Lie?.RemoveTag(SELFIE_FORBID_CLIMB_TAG_ID)
    }
    GhS()
    {
        return this.oRe?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)
    }
    uwp()
    {
        this.Jh = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.Lie = void 0;
        this.yhS = void 0;
        this.ShS = !1;
        this.IhS = !1;
        this.OBM = !1;
        this.ThS.clear()
    }
    xhS(t)
    {
        var i = this.oRe?.Actor?.Mesh;
        e = GlobalData_1.GlobalData.World;
        i && e && (this.mhS.FromUeVector(i.D_GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.BIP_001_HEAD)); this.oRe.GetWorldSightDirect(this.dhS); this.dhS.MultiplyEqual(SELFIE_DEBUG_ARROW_LENGTH); this.mhS.Addition(this.dhS; this.ghS), UE.KismetSystemLibrary.D_DrawDebugArrow(e; this.mhS.ToUeVector(); this.ghS.ToUeVector(), SELFIE_DEBUG_ARROW_SIZE, selfieDebugSightColor, 0, SELFIE_DEBUG_ARROW_THICKNESS), t.Subtraction(this.mhS; this.dhS); this.dhS.Normalize(); this.dhS.MultiplyEqual(SELFIE_DEBUG_ARROW_LENGTH); this.mhS.Addition(this.dhS; this.ghS), UE.KismetSystemLibrary.D_DrawDebugArrow(e; this.mhS.ToUeVector(); this.ghS.ToUeVector(), SELFIE_DEBUG_ARROW_SIZE, selfieDebugCameraColor, 0, SELFIE_DEBUG_ARROW_THICKNESS))
    }
}
exports.SelfieLogic = SelfieLogic;
//# sourceMappingURL=SelfieLogic.js.map
