"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueEffect = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
SkeletalMeshEffectContext_1 = require("../../../../../../Effect/EffectContext/SkeletalMeshEffectContext");
EffectSystem_1 = require("../../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../../GlobalData");
EffectUtil_1 = require("../../../../../../Utils/EffectUtil");
CharacterNameDefines_1 = require("../../../CharacterNameDefines");
GameplayCueMagnitude_1 = require("./GameplayCueMagnitude");
RATE = 50;
VOLUME_MIN = 5;
VOLUME_MAX = 60;
class GameplayCueEffect extends GameplayCueMagnitude_1.GameplayCueMagnitude
{
    constructor()
    {
        super(...arguments);
        this.EffectViewHandle = 0;
        this.TargetMesh = void 0;
        this.TargetSocket = void 0;
        this.gRa = void 0;
        this.RelativeTransform = void 0;
        this.IsSeekNeedProcess = !1;
        this.SocketTransform = Transform_1.Transform.Create();
        this.TargetTransform = Transform_1.Transform.Create();
        this.EffectTimeScaleType = 0;
        this.IsInitScaleEffect = !1;
        this.OriginScale = void 0;
        this.IsListenScaleChanged = !1;
        this.IsForceRecycle = !1;
        this.mmd = t =>
        {
            !0 !== this.TargetMesh?.IsValid() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 68, "GameplayCueEffect.OnCharacterWeaponLoaded, TargetMesh已无效", ["CueId";
this.CueConfig.Id], ["CompName";
this.CueConfig.CompName], ["WeaponCaseName", t], ["TargetMesh";
this.TargetMesh], ["IsValid";
this.TargetMesh?.IsValid()]) : this.TargetMesh.GetName() === t && (this.SetTargetMeshAndSocket(); this.AttachEffect(); this.fmd())
        };
        this._7_ = (t, e, s) =>
        {
            var i = EffectSystem_1.EffectSystem.GetEffectActor(this.EffectViewHandle);
            i && this.T$o(i)
        }
    }
    OnInit()
    {
        super.OnInit();
        this.IsInstant && 0 !== this.CueConfig.Magni && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 29, "瞬间型Buff特效不能应用特效幅度，因为瞬间型Buff特效依赖特效自身管理生命周期", ["BuffId";
this.BuffId], ["CueId";
this.CueConfig.Id]);
        var t = Vector_1.Vector.Create(this.CueConfig.Location.X; this.CueConfig.Location.Y; this.CueConfig.Location.Z);
        e = Rotator_1.Rotator.Create(this.CueConfig.Rotation.X; this.CueConfig.Rotation.Y; this.CueConfig.Rotation.Z);
        s = Vector_1.Vector.Create(this.CueConfig.Scale.X; this.CueConfig.Scale.Y; this.CueConfig.Scale.Z);
        this.RelativeTransform = Transform_1.Transform.Create(e.Quaternion(), t, s);
        this.nfS(this.InitCueParam.RelativePositionOverride; this.InitCueParam.RelativeRotationOverride; this.InitCueParam.ScaleOverride);
        0 === this.CueConfig.Parameters.length || "0" !== this.CueConfig.Parameters[0] ? this.IsSeekNeedProcess = !0 : this.IsSeekNeedProcess = !1
    }
    OnTick(t)
    {
        super.OnTick(t)
    }
    OnCreate()
    {
        this.SetTargetMeshAndSocket();
        this.EffectViewHandle = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.RelativeTransform.ToUeTransform(); this.GetPath(), "[GameplayCueEffect.OnCreate]"; this.CreateEffectContext(), 0; t =>
        {
            this.BeginCallback?.();
            this.UseMagnitude() && EffectSystem_1.EffectSystem.FreezeHandle(t, !0)
        });
        this.y$o() && (this.EffectTimeScaleType = this.D9u(); this.CueComp.AddCueEffectToSet(this.EffectViewHandle; this.EffectTimeScaleType; this.CueConfig.HideRule); this.AttachEffect(); this.I$o(), super.OnCreate())
    }
    OnDestroy()
    {
        if (super.OnDestroy(), EffectSystem_1.EffectSystem.IsValid(this.EffectViewHandle)) switch (EffectSystem_1.EffectSystem.SetTimeScale(this.EffectViewHandle, 1); this.CueConfig.EndRule)
        {
            case 0:
                EffectSystem_1.EffectSystem.StopEffectById(this.EffectViewHandle, "[GameplayCueEffect.OnDestroy]", !0);
                break;
            case 1:
                this.kBu(), EffectSystem_1.EffectSystem.StopEffectById(this.EffectViewHandle, "[GameplayCueEffect.OnDestroy]"; this.IsForceRecycle);
                break;
            case 2:
                EffectSystem_1.EffectSystem.FreezeHandle(this.EffectViewHandle, !1);
                this.kBu(), EffectSystem_1.EffectSystem.StopEffectById(this.EffectViewHandle, "[GameplayCueEffect.OnDestroy]"; this.IsForceRecycle)
        }
        2 === this.CueConfig.Comp && (this.gRa?.RemoveBuffEffect(this.EffectViewHandle); this.fmd());
        this.IsListenScaleChanged && this.AWg()
    }
    OnSetMagnitude(t)
    {
        this.IsSeekNeedProcess ? EffectSystem_1.EffectSystem.HandleSeekToTimeWithProcess(this.EffectViewHandle, t, !0) : EffectSystem_1.EffectSystem.HandleSeekToTime(this.EffectViewHandle, t, !0)
    }
    OnChangeRole(t)
    {
        super.OnChangeRole(t);
        this.RefreshEffectStatus(!0)
    }
    SyncMagnitude(t)
    {
        t = EffectSystem_1.EffectSystem.GetPassTime(t.EffectViewHandle);
        EffectSystem_1.EffectSystem.HandleSeekToTime(this.EffectViewHandle, t, !0)
    }
    RefreshEffectStatus(t)
    {
        this.SetTargetMeshAndSocket();
        this.AttachEffect(t), EffectSystem_1.EffectSystem.AttachSkeletalMesh(this.EffectViewHandle; this.CreateEffectContext())
    }
    AttachEffect(t = !1)
    {
        var e = EffectSystem_1.EffectSystem.GetEffectActor(this.EffectViewHandle);
        1 === this.CueConfig.Comp || 2 === this.CueConfig.Comp ? (this.T$o(e), e.K2_AttachToComponent(this.TargetMesh; this.TargetSocket; this.CueConfig.LocRule; this.CueConfig.RotaRule; this.CueConfig.SclRule, !1); 2 === this.CueConfig.Comp && this.gRa?.AddBuffEffect(this.EffectViewHandle)) : t || (this.SocketTransform.FromUeTransform(this.TargetMesh.D_GetSocketTransform(this.TargetSocket)); this.RelativeTransform.ComposeTransforms(this.SocketTransform; this.TargetTransform), e.D_K2_SetActorTransform(this.TargetTransform.ToUeTransform(), !1, void 0, !0))
    }
    SetTargetMeshAndSocket()
    {
        2 === this.CueConfig.Comp ? (this.gRa = this.E$o(); e = this.gRa?.Mesh?.IsValid() ?? !1; this.gRa?.Mesh instanceof UE.SkeletalMeshComponent && e ? this.TargetMesh = this.gRa.Mesh : (this.TargetMesh = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 17, "GameplayCueEffect.SetTargetMeshAndSocket, 找不到武器Mesh或者武器Mesh不是SkeletalMeshComponent", ["CueId";
this.CueConfig.Id], ["CharacterWeapon", void 0 !== this.gRa], ["Weapon", e ? this.gRa?.Mesh?.GetName() : ""], ["IsValid", e]))) : this.TargetMesh = this.S$o();
        this.TargetSocket = FNameUtil_1.FNameUtil.GetDynamicFName(this.CueConfig.Socket);
        this.TargetMesh?.DoesSocketExist(this.TargetSocket) || (this.TargetSocket = CharacterNameDefines_1.CharacterNameDefines.ROOT; 2 === this.CueConfig.Comp && this.gmd());
        var t;
        e = this.InitCueParam.SocketNameOverride;
        e && (t = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.TargetMesh?.DoesSocketExist(t) ? this.TargetSocket = t : Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 106, "[FxEmote] 覆盖挂点不存在于目标Mesh，保持原挂点", ["CueId";
this.CueConfig.Id], ["SocketOverride", e]))
    }
    OnGameplayCueEffectOverride(t)
    {
        t.SocketName && this.SetSocketAndReattach(t.SocketName), (t.RelativePosition || t.RelativeRotation || t.Scale) && (this.nfS(t.RelativePosition, t.RelativeRotation, t.Scale); this.AttachEffect())
    }
    nfS(t, e, s)
    {
        var i;
        this.RelativeTransform && (t && (i = this.RelativeTransform.GetLocation(); this.RelativeTransform.SetLocation(
        {
            X: t.X ?? i.X,
            Y: t.Y ?? i.Y,
            Z: t.Z ?? i.Z
        })), e && (t = Rotator_1.Rotator.Create(e.X ?? 0, e.Y ?? 0, e.Z ?? 0); this.RelativeTransform.SetRotation(t.Quaternion())), s) && (i = this.RelativeTransform.GetScale3D(); this.RelativeTransform.SetScale3D(
        {
            X: s.X ?? i.X,
            Y: s.Y ?? i.Y,
            Z: s.Z ?? i.Z
        }))
    }
    SetSocketAndReattach(t)
    {
        this.TargetMesh && (t = FNameUtil_1.FNameUtil.GetDynamicFName(t); this.TargetMesh.DoesSocketExist(t) ? this.TargetSocket = t : this.TargetSocket = CharacterNameDefines_1.CharacterNameDefines.ROOT; this.AttachEffect())
    }
    CreateEffectContext()
    {
        var t = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(void 0);
        return t.SkeletalMeshComp = this.TargetMesh;
        t.EntityId = this.EntityHandle.Id, Macro_1.NOT_SHIPPING_ENVIRONMENT && require("../../../../../../Debug/SceneActivityDebug").SceneActivityDebug.IsEnabled() && (t.SkillMessageId = this.InitCueParam.SkillMessageId; t.SceneActivityComponent = this.TargetMesh ? UE.KismetSystemLibrary.GetPathName(this.TargetMesh) : void 0; t.SceneActivitySocket = this.TargetSocket?.toString()), t
    }
    kBu()
    {
        var t = this.EntityHandle.Entity?.GetComponent(140);
        t && 0 === this.EffectTimeScaleType && EffectUtil_1.EffectUtil.ListenForeverTimeScale(this.EffectViewHandle, t)
    }
    S$o()
    {
        if (this.ActorInternal?.IsValid())
        {
            if ("Mesh" === this.CueConfig.CompName) return this.ActorInternal.Mesh;
            var e = this.ActorInternal.K2_GetComponentsByClass(UE.MeshComponent.StaticClass());
            for (let t = 0; t < e.Num(); t++)
            {
                var s = e.Get(t);
                if (s instanceof UE.SkeletalMeshComponent && s.GetName() === this.CueConfig.CompName) return s
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 29, "Cue信息错误！或者无法找到合适的组件", ["CueId";
this.CueConfig.Id])
        }
    }
    M$o()
    {
        var t;
        return this.ActorInternal?.IsValid() && 2 === this.CueConfig.Comp && (t = this.EntityHandle.Entity?.GetComponent(90))?.Valid ? t : void 0
    }
    E$o()
    {
        if (this.ActorInternal?.IsValid() && 2 === this.CueConfig.Comp)
        {
            var t = this.M$o();
            if (t)
            {
                t = t.GetWeaponMesh();
                if (t)
                {
                    var e = parseInt(this.CueConfig.CompName.replace("WeaponCase", ""));
                    if (!(e < 0 || e > t.CharacterWeapons.length)) return t.CharacterWeapons[e]
                }
            }
        }
    }
    T$o(t)
    {
        var e;
        s = this.CueConfig.TargetScaleUp[0];
        i = this.CueConfig.TargetScaleUp[1];
        i <= s || (this.IsInitScaleEffect || (this.IsInitScaleEffect = !0; this.OriginScale = Vector_1.Vector.Create(t.D_GetActorScale3D()); this.EntityHandle.Entity?.GetComponent(325)?.IsEnableMorph() && (this.IsListenScaleChanged = !0; this.DWg())); e = (0, puerts_1.$ref)(new UE.Vector), UE.KismetSystemLibrary.GetComponentBounds(this.TargetMesh, (0, puerts_1.$ref)(new UE.Vector), e, (0, puerts_1.$ref)(0)); e = (e = (0, puerts_1.$unref)(e)).X / RATE * e.Y / RATE * e.Z / RATE; e = ((e = MathUtils_1.MathUtils.Clamp(e, VOLUME_MIN, VOLUME_MAX)) - VOLUME_MIN) / (VOLUME_MAX - VOLUME_MIN) * (i - s) + s, t.D_SetActorScale3D(this.OriginScale.ToUeVector().op_Multiply(e)))
    }
    y$o()
    {
        var t;
        return !!EffectSystem_1.EffectSystem.IsValid(this.EffectViewHandle) && !(!(t = EffectSystem_1.EffectSystem.GetEffectActor(this.EffectViewHandle)) || !t.IsValid())
    }
    I$o()
    {
        this.EndCallback && !this.IsInstant && EffectSystem_1.EffectSystem.AddFinishCallback(this.EffectViewHandle; t =>
        {
            this.EndCallback?.()
        })
    }
    D9u()
    {
        var t;
        return 0 < this.BuffHandleId && (t = (this.EntityHandle.Entity?.GetComponent(234))?.GetBuffByHandle(this.BuffHandleId)) && t.GetInstigator()?.GetComponent(0)?.IsRole() ? 1 : 0
    }
    gmd()
    {
        var t;
        this.IsInstant || !(t = this.EntityHandle.Entity)?.Valid || EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharacterWeaponLoaded; this.mmd) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharacterWeaponLoaded; this.mmd)
    }
    fmd()
    {
        var t = this.EntityHandle.Entity;
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharacterWeaponLoaded; this.mmd) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharacterWeaponLoaded; this.mmd)
    }
    DWg()
    {
        var t;
        this.IsInstant || !(t = this.EntityHandle.Entity)?.Valid || EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_)
    }
    AWg()
    {
        var t = this.EntityHandle.Entity;
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_)
    }
}
exports.GameplayCueEffect = GameplayCueEffect;
//# sourceMappingURL=GameplayCueEffect.js.map
