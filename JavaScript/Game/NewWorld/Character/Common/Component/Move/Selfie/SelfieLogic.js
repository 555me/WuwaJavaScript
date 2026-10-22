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
        this.wSS = void 0;
        this.wSS = t.GetSightLockData();
        this.wSS || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] ApplyLimit SightLockDataCache 为空")
    }
    ApplyLimit(t, i, e, s, h)
    {
        this.wSS ? t.SetSightBoneLimit(e[0], e[1], i[0], i[1], 0, s ?? this.wSS.SightDirectInSightBone, h ?? this.wSS.UpAxisInSightBone) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] ApplyLimit SightLockDataCache 为空")
    }
    Restore(t)
    {
        this.wSS ? t.SetSightBoneLimit(this.wSS.YawLimit[0]; this.wSS.YawLimit[1]; this.wSS.PitchLimit[0]; this.wSS.PitchLimit[1]; this.wSS.AssistLimit; this.wSS.SightDirectInSightBone; this.wSS.UpAxisInSightBone) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] Restore SightLockDataCache 为空")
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
        this.QoS = new HoldingHandsUtils_1.IkTarget;
        this.XoS = new UE.IKTarget;
        this.YoS = Transform_1.Transform.Create();
        this.zoS = Vector_1.Vector.Create();
        this.Fih = !1;
        this.enS = !1;
        this.tnS = Vector_1.Vector.Create();
        this.inS = Vector_1.Vector.Create();
        this.rnS = Vector_1.Vector.Create();
        this.onS = !1;
        this.anS = !1;
        this.hnS = void 0;
        this.lnS = !1;
        this._nS = void 0;
        this.unS = void 0;
        this.cnS = !1;
        this.UvM = !1;
        this.dnS = new Map;
        this.mnS = "";
        this.gnS = !1;
        this.fnS = new Map;
        this.CnS = new Map
    }
    EnterSelfie(t, i, e, s, h)
    {
        return this.onS && this.LeaveSelfie();
        this.eQt(t);
        this.Gce && this.oRe && this.Lie ? (this.onS = !0; this.pnS(); this.oRe.EnableSelfieSight(); this.vnS(i, e, s, h), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 106, "[Selfie] Enter", ["EntityId", t.Id]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] Enter 组件无效", ["EntityId", t.Id]); this.uwp(), !1)
    }
    LeaveSelfie()
    {
        this.onS && (this.ynS(); this.ClearLeftHandIk(); this.oRe?.DisableSelfieSight(); this.SnS(); this.onS = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("PhotoCamera", 106, "[Selfie] Leave", ["EntityId";
this.Jh?.Id ?? 0]);
        this.uwp()
    }
    IsInSelfie()
    {
        return this.onS
    }
    UpdateSelfieSightLimit(t, i)
    {
        this.onS && this.oRe && this.hnS && this.n1S(t, i)
    }
    SetSightByCameraLocation(t)
    {
        this.onS && (this.oRe?.SetSelfieCameraWorldLocation(t); this.Fih) && this.MnS(t)
    }
    SetLeftHandIkByCameraPose(t, i, e)
    {
        var s, h, o;
        this.onS && (h = (s = this.oRe?.MainAnimInstance)?.LogicParams; o = this.oRe?.Actor?.Mesh, s) && h && o && (this.YoS.FromUeTransform(o.D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.ROOT)); this.zoS.DeepCopy(t); this.YoS.InverseTransformPosition(this.zoS; this.QoS.Location); this.YoS.InverseTransformRotation(i; this.QoS.Rotation); this.XoS.Location = this.QoS.Location.ToUeVectorOld(); this.XoS.Rotation = this.QoS.Rotation.ToUeQuat(); this.XoS.Alpha = 1; h.LeftHandIKTargetCS = this.XoS; h.SelfiePhotoArmAngle = -e; this.enS) && (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), SELFIE_DEBUG_IK_SPHERE_RADIUS, SELFIE_DEBUG_IK_SPHERE_SEGMENTS, selfieDebugIkColor, 0, SELFIE_DEBUG_ARROW_THICKNESS); this.YoS.TransformPosition(this.QoS.Location; this.zoS), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), SELFIE_DEBUG_IK_SPHERE_RADIUS, SELFIE_DEBUG_IK_SPHERE_SEGMENTS, new UE.LinearColor(0, 1, 1, 1), 0, SELFIE_DEBUG_ARROW_THICKNESS))
    }
    ClearLeftHandIk()
    {
        var t = this.oRe?.MainAnimInstance?.LogicParams;
        t && (this.QoS.Alpha = 0; this.XoS.Alpha = 0; t.LeftHandIKTargetCS = this.XoS)
    }
    ClearSight()
    {
        this.oRe?.ClearSelfieCameraWorldLocation()
    }
    PlaySelfieMontageByConfigId(t, i; e = exports.SELFIE_MONTAGE_DT_PATH)
    {
        if (!this.onS || !this.Jh) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 未进入自拍，跳过播放蒙太奇", ["ConfigId", t]), !1;
        var s = this.GetSelfieMontageConfig(t, i, e);
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇配置不存在", ["ConfigId", t]), !1;
        const h = s.MontageRef?.ToAssetPathName();
        if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇软引用为空", ["ConfigId", t]), !1;
        const o = this.EnS(i);
        a = (this.InS(o); o.ConfigId = t; o.DataTablePath = e, ++o.Token);
        return ResourceSystem_1.ResourceSystem.LoadAsync(h, UE.AnimMontage; t =>
        {
            var i;
            this.onS && a === o.Token && (t?.IsValid() ? (i = this.TnS()) ? i.Montage_Play(t, 1, 0, 0, !1) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇播放失败", ["path", h]), o.Clear()) : (o.Montage = t; o.AnimInstance = i) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 获取 GameplayABP 实例失败", ["EntityId";
this.Jh?.Id ?? 0]), o.Clear()) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇加载失败", ["path", h]), o.Clear()))
        }), !0
    }
    GetSelfieMontageConfig(t, i; e = exports.SELFIE_MONTAGE_DT_PATH)
    {
        if (this.RnS(e)) return this.LnS(i)?.get(t)
    }
    CancelSelfieMontageByConfigId(t, i; e = exports.SELFIE_MONTAGE_DT_PATH; s = 0)
    {
        i = this.dnS.get(i);
        return i && i.IsCurrent(t, e) ? (this.InS(i, s), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 取消的蒙太奇不是当前播放目标", ["ConfigId", t]), !1)
    }
    CancelSelfieMontageByType(t; i = -1)
    {
        t = this.dnS.get(t);
        return t && this.InS(t, i), !0
    }
    EnS(t)
    {
        let i = this.dnS.get(t);
        return i || (i = new SelfieMontageSlot; this.dnS.set(t, i)), i
    }
    InS(t; i = 0)
    {
        t.Token++;
        var e = t.AnimInstance;
        s = t.Montage;
        s?.IsValid() && (e?.IsValid() ? e.Montage_Stop(i, s) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] GameplayABP 实例已失效，蒙太奇可能未正常停止", ["ConfigId", t.ConfigId])), t.Clear()
    }
    ynS(t = 0)
    {
        for (const i of this.dnS.values()) this.InS(i, t)
    }
    Dispose()
    {
        this.LeaveSelfie()
    }
    vnS(t, i, e, s)
    {
        this.lnS || this.Lie?.AddTag(SELFIE_TAG_ID);
        this.oRe.EnableSightDirect = !0;
        this.n1S(t, i);
        this.bnS();
        this.PnS(e);
        this.BvM(s)
    }
    SnS()
    {
        this.Gce?.ActorComp?.Owner && (this.xvM(); this.AnS());
        this.DnS();
        this.lnS || this.Lie?.RemoveTag(SELFIE_TAG_ID);
        this.oRe && (this.oRe.EnableSightDirect = this.anS; this.hnS?.Restore(this.oRe))
    }
    eQt(t)
    {
        this.Jh = t;
        this.Gce = t.GetComponent(51);
        this.oRe = t.GetComponent(196);
        this.Lie = t.GetComponent(227)
    }
    pnS()
    {
        this.anS = this.oRe?.EnableSightDirect ?? !1;
        this.hnS = this.oRe ? new SelfieSightLimitSnapshot(this.oRe) : void 0;
        this.lnS = this.Lie?.HasTag(SELFIE_TAG_ID) ?? !1;
        this.cnS = this.Lie?.HasTag(SELFIE_FORBID_CLIMB_TAG_ID) ?? !1;
        var t = this.Gce?.ActorComp;
        this._nS = t?.Radius;
        this.unS = t?.HalfHeight
    }
    RnS(t)
    {
        if (!this.gnS || this.mnS !== t)
        {
            var i = ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable);
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇配置表加载失败", ["path", t]), !1;
            this.fnS.clear();
            this.CnS.clear();
            for (const e of DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(i)) this.UnS(e);
            this.mnS = t;
            this.gnS = !0
        }
        return !0
    }
    UnS(t)
    {
        var i = this.LnS(t.MontageType);
        i ? (i.has(t.ConfigId) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 重复的自拍蒙太奇配置", ["ConfigId", t.ConfigId]), i.set(t.ConfigId, new SelfieMontageData(t))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 未支持的自拍蒙太奇类型", ["MontageType", t.MontageType])
    }
    LnS(t)
    {
        switch (t)
        {
            case 0:
                return this.fnS;
            case 1:
                return this.CnS;
            default:
                return
        }
    }
    n1S(t, i)
    {
        var e;
        this.oRe && this.hnS && ((e = this.oRe?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)) && UE.KuroStaticLibrary.IsObjectClassByName(e, SELFIE_ABP_CLASS_NAME) ? this.hnS.ApplyLimit(this.oRe, t, i, e.SightDirectInSightBone, e.UpAxisInSightBone) : this.hnS.ApplyLimit(this.oRe, t, i, void 0, void 0))
    }
    PnS(t)
    {
        var i = this.Gce?.ActorComp;
        i && void 0 !== this._nS && void 0 !== this.unS && i.SetRadiusAndHalfHeight(this._nS + t; this.unS, !1)
    }
    AnS()
    {
        var t = this.Gce?.ActorComp;
        t && void 0 !== this._nS && void 0 !== this.unS && t.SetRadiusAndHalfHeight(this._nS; this.unS, !1)
    }
    BvM(t)
    {
        t <= 0 || !this.Gce || (this.UvM = !0; this.Gce.SetOverrideMaxSpeed(t))
    }
    xvM()
    {
        this.UvM && (this.UvM = !1; this.Gce) && (this.Gce.ResetOverrideMaxSpeed(); this.Gce.ResetMaxSpeed(this.Jh?.GetComponent(118)?.MoveState))
    }
    bnS()
    {
        this.cnS || this.Lie?.AddTag(SELFIE_FORBID_CLIMB_TAG_ID)
    }
    DnS()
    {
        this.cnS || this.Lie?.RemoveTag(SELFIE_FORBID_CLIMB_TAG_ID)
    }
    TnS()
    {
        return this.oRe?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)
    }
    uwp()
    {
        this.Jh = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.Lie = void 0;
        this.hnS = void 0;
        this.lnS = !1;
        this._nS = void 0;
        this.unS = void 0;
        this.cnS = !1;
        this.UvM = !1;
        this.dnS.clear()
    }
    MnS(t)
    {
        var i = this.oRe?.Actor?.Mesh;
        e = GlobalData_1.GlobalData.World;
        i && e && (this.inS.FromUeVector(i.D_GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.BIP_001_HEAD)); this.oRe.GetWorldSightDirect(this.tnS); this.tnS.MultiplyEqual(SELFIE_DEBUG_ARROW_LENGTH); this.inS.Addition(this.tnS; this.rnS), UE.KismetSystemLibrary.D_DrawDebugArrow(e; this.inS.ToUeVector(); this.rnS.ToUeVector(), SELFIE_DEBUG_ARROW_SIZE, selfieDebugSightColor, 0, SELFIE_DEBUG_ARROW_THICKNESS), t.Subtraction(this.inS; this.tnS); this.tnS.Normalize(); this.tnS.MultiplyEqual(SELFIE_DEBUG_ARROW_LENGTH); this.inS.Addition(this.tnS; this.rnS), UE.KismetSystemLibrary.D_DrawDebugArrow(e; this.inS.ToUeVector(); this.rnS.ToUeVector(), SELFIE_DEBUG_ARROW_SIZE, selfieDebugCameraColor, 0, SELFIE_DEBUG_ARROW_THICKNESS))
    }
}
exports.SelfieLogic = SelfieLogic;
//# sourceMappingURL=SelfieLogic.js.map
