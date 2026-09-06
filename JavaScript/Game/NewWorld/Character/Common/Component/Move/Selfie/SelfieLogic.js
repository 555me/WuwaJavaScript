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
        this.luS = void 0;
        this.luS = t.GetSightLockData();
        this.luS || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] ApplyLimit SightLockDataCache 为空")
    }
    ApplyLimit(t, i, e, s, h)
    {
        this.luS ? t.SetSightBoneLimit(e[0], e[1], i[0], i[1], 0, s ?? this.luS.SightDirectInSightBone, h ?? this.luS.UpAxisInSightBone) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] ApplyLimit SightLockDataCache 为空")
    }
    Restore(t)
    {
        this.luS ? t.SetSightBoneLimit(this.luS.YawLimit[0]; this.luS.YawLimit[1]; this.luS.PitchLimit[0]; this.luS.PitchLimit[1]; this.luS.AssistLimit; this.luS.SightDirectInSightBone; this.luS.UpAxisInSightBone) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] Restore SightLockDataCache 为空")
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
        this.yQy = new HoldingHandsUtils_1.IkTarget;
        this.SQy = new UE.IKTarget;
        this.MQy = Transform_1.Transform.Create();
        this.EQy = Vector_1.Vector.Create();
        this.Fih = !1;
        this.RQy = !1;
        this.wQy = Vector_1.Vector.Create();
        this.LQy = Vector_1.Vector.Create();
        this.bQy = Vector_1.Vector.Create();
        this.PQy = !1;
        this.UQy = !1;
        this.xQy = void 0;
        this.BQy = !1;
        this.kQy = void 0;
        this.GQy = void 0;
        this.qQy = !1;
        this.hrM = !1;
        this.OQy = new Map;
        this.FQy = "";
        this.NQy = !1;
        this.VQy = new Map;
        this.HQy = new Map
    }
    EnterSelfie(t, i, e, s, h)
    {
        return this.PQy && this.LeaveSelfie();
        this.eQt(t);
        this.Gce && this.oRe && this.Lie ? (this.PQy = !0; this.jQy(); this.oRe.EnableSelfieSight(); this.$Qy(i, e, s, h), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 106, "[Selfie] Enter", ["EntityId", t.Id]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] Enter 组件无效", ["EntityId", t.Id]); this.uwp(), !1)
    }
    LeaveSelfie()
    {
        this.PQy && (this.WQy(); this.ClearLeftHandIk(); this.oRe?.DisableSelfieSight(); this.KQy(); this.PQy = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("PhotoCamera", 106, "[Selfie] Leave", ["EntityId";
this.Jh?.Id ?? 0]);
        this.uwp()
    }
    IsInSelfie()
    {
        return this.PQy
    }
    UpdateSelfieSightLimit(t, i)
    {
        this.PQy && this.oRe && this.xQy && this.DZy(t, i)
    }
    SetSightByCameraLocation(t)
    {
        this.PQy && (this.oRe?.SetSelfieCameraWorldLocation(t); this.Fih) && this.QQy(t)
    }
    SetLeftHandIkByCameraPose(t, i, e)
    {
        var s, h, o;
        this.PQy && (h = (s = this.oRe?.MainAnimInstance)?.LogicParams; o = this.oRe?.Actor?.Mesh, s) && h && o && (this.MQy.FromUeTransform(o.D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.ROOT)); this.EQy.DeepCopy(t); this.MQy.InverseTransformPosition(this.EQy; this.yQy.Location); this.MQy.InverseTransformRotation(i; this.yQy.Rotation); this.SQy.Location = this.yQy.Location.ToUeVectorOld(); this.SQy.Rotation = this.yQy.Rotation.ToUeQuat(); this.SQy.Alpha = 1; h.LeftHandIKTargetCS = this.SQy; h.SelfiePhotoArmAngle = -e; this.RQy) && (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), SELFIE_DEBUG_IK_SPHERE_RADIUS, SELFIE_DEBUG_IK_SPHERE_SEGMENTS, selfieDebugIkColor, 0, SELFIE_DEBUG_ARROW_THICKNESS); this.MQy.TransformPosition(this.yQy.Location; this.EQy), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), SELFIE_DEBUG_IK_SPHERE_RADIUS, SELFIE_DEBUG_IK_SPHERE_SEGMENTS, new UE.LinearColor(0, 1, 1, 1), 0, SELFIE_DEBUG_ARROW_THICKNESS))
    }
    ClearLeftHandIk()
    {
        var t = this.oRe?.MainAnimInstance?.LogicParams;
        t && (this.yQy.Alpha = 0; this.SQy.Alpha = 0; t.LeftHandIKTargetCS = this.SQy)
    }
    ClearSight()
    {
        this.oRe?.ClearSelfieCameraWorldLocation()
    }
    PlaySelfieMontageByConfigId(t, i; e = exports.SELFIE_MONTAGE_DT_PATH)
    {
        if (!this.PQy || !this.Jh) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 未进入自拍，跳过播放蒙太奇", ["ConfigId", t]), !1;
        var s = this.GetSelfieMontageConfig(t, i, e);
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇配置不存在", ["ConfigId", t]), !1;
        const h = s.MontageRef?.ToAssetPathName();
        if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇软引用为空", ["ConfigId", t]), !1;
        const o = this.XQy(i);
        a = (this.YQy(o); o.ConfigId = t; o.DataTablePath = e, ++o.Token);
        return ResourceSystem_1.ResourceSystem.LoadAsync(h, UE.AnimMontage; t =>
        {
            var i;
            this.PQy && a === o.Token && (t?.IsValid() ? (i = this.zQy()) ? i.Montage_Play(t, 1, 0, 0, !1) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇播放失败", ["path", h]), o.Clear()) : (o.Montage = t; o.AnimInstance = i) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 获取 GameplayABP 实例失败", ["EntityId";
this.Jh?.Id ?? 0]), o.Clear()) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇加载失败", ["path", h]), o.Clear()))
        }), !0
    }
    GetSelfieMontageConfig(t, i; e = exports.SELFIE_MONTAGE_DT_PATH)
    {
        if (this.JQy(e)) return this.ZQy(i)?.get(t)
    }
    CancelSelfieMontageByConfigId(t, i; e = exports.SELFIE_MONTAGE_DT_PATH; s = 0)
    {
        i = this.OQy.get(i);
        return i && i.IsCurrent(t, e) ? (this.YQy(i, s), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 取消的蒙太奇不是当前播放目标", ["ConfigId", t]), !1)
    }
    CancelSelfieMontageByType(t; i = -1)
    {
        t = this.OQy.get(t);
        return t && this.YQy(t, i), !0
    }
    XQy(t)
    {
        let i = this.OQy.get(t);
        return i || (i = new SelfieMontageSlot; this.OQy.set(t, i)), i
    }
    YQy(t; i = 0)
    {
        t.Token++;
        var e = t.AnimInstance;
        s = t.Montage;
        s?.IsValid() && (e?.IsValid() ? e.Montage_Stop(i, s) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] GameplayABP 实例已失效，蒙太奇可能未正常停止", ["ConfigId", t.ConfigId])), t.Clear()
    }
    WQy(t = 0)
    {
        for (const i of this.OQy.values()) this.YQy(i, t)
    }
    Dispose()
    {
        this.LeaveSelfie()
    }
    $Qy(t, i, e, s)
    {
        this.BQy || this.Lie?.AddTag(SELFIE_TAG_ID);
        this.oRe.EnableSightDirect = !0;
        this.DZy(t, i);
        this.tXy();
        this.iXy(e);
        this.lrM(s)
    }
    KQy()
    {
        this._rM();
        this.rXy();
        this.oXy();
        this.BQy || this.Lie?.RemoveTag(SELFIE_TAG_ID);
        this.oRe && (this.oRe.EnableSightDirect = this.UQy; this.xQy?.Restore(this.oRe))
    }
    eQt(t)
    {
        this.Jh = t;
        this.Gce = t.GetComponent(50);
        this.oRe = t.GetComponent(195);
        this.Lie = t.GetComponent(225)
    }
    jQy()
    {
        this.UQy = this.oRe?.EnableSightDirect ?? !1;
        this.xQy = this.oRe ? new SelfieSightLimitSnapshot(this.oRe) : void 0;
        this.BQy = this.Lie?.HasTag(SELFIE_TAG_ID) ?? !1;
        this.qQy = this.Lie?.HasTag(SELFIE_FORBID_CLIMB_TAG_ID) ?? !1;
        var t = this.Gce?.ActorComp;
        this.kQy = t?.Radius;
        this.GQy = t?.HalfHeight
    }
    JQy(t)
    {
        if (!this.NQy || this.FQy !== t)
        {
            var i = ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable);
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 106, "[Selfie] 蒙太奇配置表加载失败", ["path", t]), !1;
            this.VQy.clear();
            this.HQy.clear();
            for (const e of DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(i)) this.nXy(e);
            this.FQy = t;
            this.NQy = !0
        }
        return !0
    }
    nXy(t)
    {
        var i = this.ZQy(t.MontageType);
        i ? (i.has(t.ConfigId) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 重复的自拍蒙太奇配置", ["ConfigId", t.ConfigId]), i.set(t.ConfigId, new SelfieMontageData(t))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhotoCamera", 106, "[Selfie] 未支持的自拍蒙太奇类型", ["MontageType", t.MontageType])
    }
    ZQy(t)
    {
        switch (t)
        {
            case 0:
                return this.VQy;
            case 1:
                return this.HQy;
            default:
                return
        }
    }
    DZy(t, i)
    {
        var e;
        this.oRe && this.xQy && ((e = this.oRe?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)) && UE.KuroStaticLibrary.IsObjectClassByName(e, SELFIE_ABP_CLASS_NAME) ? this.xQy.ApplyLimit(this.oRe, t, i, e.SightDirectInSightBone, e.UpAxisInSightBone) : this.xQy.ApplyLimit(this.oRe, t, i, void 0, void 0))
    }
    iXy(t)
    {
        var i = this.Gce?.ActorComp;
        i && void 0 !== this.kQy && void 0 !== this.GQy && i.SetRadiusAndHalfHeight(this.kQy + t; this.GQy, !1)
    }
    rXy()
    {
        var t = this.Gce?.ActorComp;
        t && void 0 !== this.kQy && void 0 !== this.GQy && t.SetRadiusAndHalfHeight(this.kQy; this.GQy, !1)
    }
    lrM(t)
    {
        t <= 0 || !this.Gce || (this.hrM = !0; this.Gce.SetOverrideMaxSpeed(t))
    }
    _rM()
    {
        this.hrM && (this.hrM = !1; this.Gce) && (this.Gce.ResetOverrideMaxSpeed(); this.Gce.ResetMaxSpeed(this.Jh?.GetComponent(117)?.MoveState))
    }
    tXy()
    {
        this.qQy || this.Lie?.AddTag(SELFIE_FORBID_CLIMB_TAG_ID)
    }
    oXy()
    {
        this.qQy || this.Lie?.RemoveTag(SELFIE_FORBID_CLIMB_TAG_ID)
    }
    zQy()
    {
        return this.oRe?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)
    }
    uwp()
    {
        this.Jh = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.Lie = void 0;
        this.xQy = void 0;
        this.BQy = !1;
        this.kQy = void 0;
        this.GQy = void 0;
        this.qQy = !1;
        this.hrM = !1;
        this.OQy.clear()
    }
    QQy(t)
    {
        var i = this.oRe?.Actor?.Mesh;
        e = GlobalData_1.GlobalData.World;
        i && e && (this.LQy.FromUeVector(i.D_GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.BIP_001_HEAD)); this.oRe.GetWorldSightDirect(this.wQy); this.wQy.MultiplyEqual(SELFIE_DEBUG_ARROW_LENGTH); this.LQy.Addition(this.wQy; this.bQy), UE.KismetSystemLibrary.D_DrawDebugArrow(e; this.LQy.ToUeVector(); this.bQy.ToUeVector(), SELFIE_DEBUG_ARROW_SIZE, selfieDebugSightColor, 0, SELFIE_DEBUG_ARROW_THICKNESS), t.Subtraction(this.LQy; this.wQy); this.wQy.Normalize(); this.wQy.MultiplyEqual(SELFIE_DEBUG_ARROW_LENGTH); this.LQy.Addition(this.wQy; this.bQy), UE.KismetSystemLibrary.D_DrawDebugArrow(e; this.LQy.ToUeVector(); this.bQy.ToUeVector(), SELFIE_DEBUG_ARROW_SIZE, selfieDebugCameraColor, 0, SELFIE_DEBUG_ARROW_THICKNESS))
    }
}
exports.SelfieLogic = SelfieLogic;
//# sourceMappingURL=SelfieLogic.js.map
