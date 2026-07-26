"use strict";
var SceneItemDollGrabShowcaseComponent_1;
__decorate = this && this.__decorate || function (e, t, o, i)
{
    var r;
    s = arguments.length;
    l = s < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, t, o, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (l = (s < 3 ? r(l) : 3 < s ? r(t, o, l) : r(t, o)) || l);
    return 3 < s && l && Object.defineProperty(t, o, l), l
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemDollGrabShowcaseComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
DollGrabItemComboCsvAll_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemComboCsvAll");
DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
DollGrabDefine_1 = require("../../LevelGamePlay/DollGrabMachine/DollGrabDefine");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
EffectUtil_1 = require("../../Utils/EffectUtil");
let SceneItemDollGrabShowcaseComponent = SceneItemDollGrabShowcaseComponent_1 = class SceneItemDollGrabShowcaseComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.Hte = void 0;
        this.Lo = void 0;
        this.Ljp = void 0;
        this.wjp = [];
        this.bjp = new Map;
        this.Blv = new Map;
        this.OKp = [];
        this.elv = !1;
        this.mQo = !1;
        this.tlv = !1;
        this.Bwv = void 0;
        this.wAm = () =>
        {
            var e = this.Hte.GetReferenceActor(DollGrabDefine_1.ELEMENT_CONTAINER_REF_KEY);
            e && this.cBv(e);
            this.EIe.DollGrabShowcaseInfo?.V3p && this.OnNotifyDollDeliveryInfos(this.EIe.DollGrabShowcaseInfo.V3p, !1);
            this.tlv = !1
        }
    }
    get BelongType()
    {
        return this.Lo.BelongType
    }
    get PdDataId()
    {
        return this.EIe.GetPbDataId()
    }
    get AllViewCameraInfo()
    {
        return this.Lo.CameraConfig?.FullViewCamera
    }
    get IsActive()
    {
        return this.mQo
    }
    get DeliveryRewards()
    {
        return this.Lo.DeliveryRewards
    }
    get BindInfiniteModeDollGrabEntityId()
    {
        return this.Lo.BindInfiniteModeDollGrabEntityId
    }
    OnInitData(e)
    {
        this.tlv = !0;
        this.EIe = this.Entity.GetComponent(0);
        const t = e.GetParam(SceneItemDollGrabShowcaseComponent_1)[0];
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabShowcase] 组件配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1;
        this.Lo = t;
        e = DollGrabItemComboCsvAll_1.configDollGrabItemComboCsvAll.GetConfigList();
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabShowcase] 娃娃信息配置缺失"), !1;
        for (const t of e)
            if (0 !== t.MainItemId)
            {
                var o = t.MainItemId;
                i = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(o);
                if (i)
                {
                    if (i.ShowcaseBelongType === this.Lo.BelongType)
                    {
                        var r = new DollGrabDefine_1.DollItemInfo;
                        i = (r.MainItemId = o; r.DollIdleAnimPath = i.DollShowcaseIdleMontage, r.BindingItemIdSet.add(i.BindingItemId); this.bjp.set(o; this.wjp.length); this.Blv.set(t.Id; this.wjp.length); this.Lo.CameraConfig?.DollCamera.ComboCameras.find(e => e.ComboId === t.Id));
                        i && (r.ViewCameraInfo = {
                            Location: Vector_1.Vector.Create(i.PosAndRot.X ?? 0, i.PosAndRot.Y ?? 0, i.PosAndRot.Z ?? 0),
                            Rotation: Rotator_1.Rotator.Create(i.PosAndRot.Pitch ?? 0, i.PosAndRot.A ?? 0, i.PosAndRot.Roll ?? 0),
                            Fov: this.Lo.CameraConfig?.DollCamera.Fov ?? 0
                        });
                        for (const l of t.PartItemIds)
                        {
                            var s = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(l);
                            s && r.BindingItemIdSet.add(s.BindingItemId), r.PartDollIdList.push(l);
                            this.bjp.set(l; this.wjp.length)
                        }
                        this.wjp.push(r)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollItemInfo] 娃娃信息配置缺失", ["ItemId", o])
            } return !0
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(219), !!this.Hte || (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabShowcase] 组件缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnActivate()
    {
        this.Hte.GetIsSceneInteractionLoadCompleted() ? this.wAm() : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.wAm), ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.RegisterShowcase(this)
    }
    OnEnable()
    {
        this.Hte.GetIsSceneInteractionLoadCompleted() ? this.wAm() : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.wAm)
    }
    OnDisable(e)
    {
        this.Glv()
    }
    OnEnd()
    {
        return ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.UnregisterShowcase(this), !0
    }
    cBv(e)
    {
        this.Glv();
        this.Ljp = e;
        var e = (0, puerts_1.$ref)(void 0);
        t = (this.Ljp.GetAttachedActors(e, !0), (0, puerts_1.$unref)(e));
        for (let e = 0; e < t.Num();
            ++e)
        {
            var o;
            i = t.Get(e);
            i.IsA(UE.BP_DollShowCaseActor_C.StaticClass()) && void 0 !== (o = this.Blv.get((i = i).DollElementId)) && ((o = this.wjp[o]) ? (o.DollShowCaseActor = i, o.DollShowCaseActor.SetActorHiddenInGame(!0)) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabShowcase] 展示柜中存在没有配置的娃娃", ["ElementId", i.DollElementId]))
        }
    }
    async Olv(e, t, o, i)
    {
        var r = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(o);
        if (r)
        {
            const a = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadAsync(r.BindSkeletalMesh, UE.SkeletalMesh; e =>
            {
                a.SetResult(e)
            });
            var s;
            l = await a.Promise;
            l && (s = e.GetOwner()?.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !0, MathUtils_1.MathUtils.DefaultTransform, !1)) && (s.SetSkeletalMesh(l, !0); l = FNameUtil_1.FNameUtil.GetDynamicFName(r.PartSocketName), s.K2_AttachToComponent(e, l, 2, 2, 2, !1), t && t.DollShowCaseActor && i < t?.DollShowCaseActor?.PartDollScaleList.Num() && (r = t.DollShowCaseActor.PartDollScaleList.Get(i)) && s.SetRelativeScale3D(r), t?.DollShowCaseActor?.SkeletalMeshMap.Add(o, s))
        }
    }
    async Flv(t)
    {
        if (t.DollShowCaseActor)
        {
            var o = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(t.MainItemId);
            if (o)
            {
                const s = new CustomPromise_1.CustomPromise;
                ResourceSystem_1.ResourceSystem.LoadAsync(o.BindSkeletalMesh, UE.SkeletalMesh; e =>
                {
                    s.SetResult(e)
                });
                o = await s.Promise;
                if (o)
                {
                    var i = t?.DollShowCaseActor?.SkeletalMesh;
                    if (i)
                    {
                        i.SetSkeletalMesh(o, !0), t?.DollShowCaseActor?.SkeletalMeshMap.Add(t.MainItemId, i);
                        var r = [];
                        let e = 0;
                        for (const l of t.PartDollIdList) DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(l) && (r.push(this.Olv(i, t, l, e)), e++);
                        await Promise.all(r)
                    }
                }
            }
        }
    }
    hdv(e, t, o)
    {
        var i = [];
        r = o.GetNumMaterials();
        for (let e = 0; e < r;
            ++e)
        {
            var s = o.GetMaterial(e);
            s && i.push(s)
        }
        e.OriginalMaterialMap.set(t, i)
    }
    ldv()
    {
        for (const o of this.wjp)
        {
            var e = o?.DollShowCaseActor?.SkeletalMeshMap.Get(o.MainItemId);
            e && this.hdv(o, o.MainItemId, e);
            for (const i of o.PartDollIdList)
            {
                var t = o?.DollShowCaseActor?.SkeletalMeshMap.Get(i);
                t && this.hdv(o, i, t)
            }
        }
    }
    async InitAllDollShowcaseActors()
    {
        var e = new Array;
        for (const t of this.wjp) e.push(this.Flv(t));
        await Promise.all(e);
        this.ldv();
        this.Nlv(), await Promise.all([this.kwv();
this.mBv()]);
        for (const o of this.wjp) o?.DollShowCaseActor?.SetActorHiddenInGame(!1)
    }
    dBv()
    {
        for (const i of this.wjp)
        {
            for (const r of i.PartDollIdList)
            {
                var e = i?.DollShowCaseActor?.SkeletalMeshMap.Get(r);
                e && (e.K2_DestroyComponent(i.DollShowCaseActor), i?.DollShowCaseActor?.SkeletalMeshMap.Remove(r))
            }
            var t = i?.DollShowCaseActor?.SkeletalMesh;
            if (t)
            {
                var o = i.OriginalMaterialMap.get(i.MainItemId);
                if (o)
                    for (let e = 0; e < o.length;
                        ++e) t.SetMaterial(e, o[e]);
                t.SetAnimation(void 0);
                t.SetSkeletalMesh(void 0), i?.DollShowCaseActor?.SkeletalMeshMap.Remove(i.MainItemId)
            }
            i?.DollShowCaseActor?.SetActorHiddenInGame(!0), i.OriginalMaterialMap.clear()
        }
    }
    Gwv(e, t)
    {
        var o = (e.DollShowCaseActor?.CompleteEffectDurationTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.Hlv(e, t.ItemId, !1), e.DollShowCaseActor?.SwitchLightState(t.LightIndex, t.IsComplete), t.IsLast && (t.IsComplete && 0 < o ? TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.Bwv?.();
            this.Bwv = void 0
        }, o) : (this.Bwv?.(); this.Bwv = void 0))
    }
    SetDeliveryCompleteCallback(e)
    {
        this.Bwv = e
    }
    qwv(e, t, o)
    {
        o *= TimeUtil_1.TimeUtil.InverseMillisecond;
        o <= 0 ? this.Gwv(e, t) : TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.Gwv(e, t)
        }, o)
    }
    Owv(t)
    {
        if (0 === t.length) this.Bwv?.();
        this.Bwv = void 0;
        else
        {
            let e = 0;
            for (const i of t)
            {
                var o = this.wjp[this.bjp.get(i.ItemId)];
                o?.DollShowCaseActor && (e += o.DollShowCaseActor.PlayEffectIntervalTime; this.qwv(o, i, e))
            }
        }
    }
    Glv()
    {
        for (const e of this.wjp) e.DollShowCaseActor = void 0
    }
    OnNotifyDollDeliveryInfos(e, t)
    {
        let o = !1;
        var i;
        r = this.elv;
        for (const s of e) this.bjp.has(s) && !this.OKp.includes(s) && ((i = this.wjp[this.bjp.get(s)]) && (i.ShowedItemIds.add(s); o = o || i.IsCollectComplete()) && !this.elv && (this.elv = !0); this.mQo || this.tlv ? this.HandleDeliveryInfo(s, t) : this.OKp.push(s));
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineDelivery, r, o)
    }
    HandleDeliveryInfo(e, t)
    {
        var o = this.wjp[this.bjp.get(e)];
        o && o.ShowedItemIds.add(e)
    }
    Nlv()
    {
        for (const t of this.wjp)
        {
            var e = t.IsCollectComplete();
            t.DollShowCaseActor?.SwitchLightState(t.ShowedItemIds.size, e)
        }
    }
    async Hlv(o, e, t)
    {
        const i = o.DollShowCaseActor?.SkeletalMeshMap.Get(e);
        if (i)
        {
            const l = () =>
            {
                var t = o.OriginalMaterialMap.get(e);
                if (t)
                    for (let e = 0; e < t.length;
                        ++e) i.SetMaterial(e, t[e])
            };
            if (t && o.HasShowedItem(e) && !this.OKp.includes(e)) l();
            else if (t)
            {
                t = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(e);
                if (t)
                {
                    const a = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(t.NotAchievedMaterial, UE.MaterialInterface; e =>
                    {
                        a.SetResult(e)
                    });
                    var r = await a.Promise;
                    s = i.GetNumMaterials();
                    for (let e = 0; e < s;
                        ++e) i.SetMaterial(e, r)
                }
            }
            else this.Fwv(o, e, i; e =>
            {
                var t = (o.DollShowCaseActor?.SetMaterialDelayTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond;
                0 < t ? TimerSystem_1.TimerSystem.Delay(() =>
                {
                    l()
                }, t) : l()
            })
        }
    }
    Fwv(e, t, o, i)
    {
        var r = Transform_1.Transform.Create();
        o = (r.SetLocation(o.D_K2_GetComponentLocation()); e.GetIndexByItemId(t));
        o = (0 <= o && e.DollShowCaseActor?.EffectOffsetLocationList.IsValidIndex(o) && (t = e.DollShowCaseActor?.EffectOffsetLocationList.Get(o)) && (e = Vector_1.Vector.Create(t); r.GetLocation().AdditionEqual(e)), EffectUtil_1.EffectUtil.GetEffectPath("DA_Fx_Group_Sl2_MZ_WaWa_ChuXian"));
        EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, r.ToUeTransform(), o, "[SceneItemDollGrabShowcaseComponent.PlayDeliveryEffect]", void 0, 3, void 0, void 0, i)
    }
    async kwv()
    {
        var e = new Array;
        for (const t of this.wjp)
        {
            t.MainItemId && e.push(this.Hlv(t, t.MainItemId, !0));
            for (const o of t.PartDollIdList) e.push(this.Hlv(t, o, !0))
        }
        await Promise.all(e)
    }
    async mBv()
    {
        var e = new Array;
        for (const t of this.wjp) e.push(this.gBv(t));
        await Promise.all(e)
    }
    async gBv(e)
    {
        if (!StringUtils_1.StringUtils.IsEmpty(e.DollIdleAnimPath))
        {
            var t = e.DollShowCaseActor.SkeletalMesh;
            if (t)
            {
                const o = new CustomPromise_1.CustomPromise;
                ResourceSystem_1.ResourceSystem.LoadAsync(e.DollIdleAnimPath, UE.AnimationAsset; e =>
                {
                    o.SetResult(e)
                });
                e = await o.Promise;
                t.SetAnimationMode(1);
                t.SetAnimation(e);
                t.SetPosition(0, !1)
            }
        }
    }
    OnStartShowcaseGameplay()
    {
        if (!this.mQo)
        {
            this.mQo = !0;
            var t = [];
            if (0 < this.OKp.length)
            {
                for (let e = 0; e < this.OKp.length;
                    ++e)
                {
                    var o = this.OKp[e];
                    i = (this.HandleDeliveryInfo(o, !1); this.wjp[this.bjp.get(o)]);
                    i && t.push(new DollGrabDefine_1.DollDeliveryInfo(o; i.ShowedItemIds.size, i.IsCollectComplete(); e === this.OKp.length - 1))
                }
                this.OKp.splice(0; this.OKp.length)
            }
            this.Owv(t)
        }
    }
    OnEndShowcaseGameplay()
    {
        this.mQo = !1;
        this.dBv()
    }
    OpenDollViewCamera(e)
    {
        var e = this.bjp.get(e);
        void 0 !== e && (e = this.wjp[e]).ViewCameraInfo && (e = new DollGrabDefine_1.DollGrabCameraConfig(e.ViewCameraInfo.Location, e.ViewCameraInfo.Rotation, .5, .5, !0, !0, e.ViewCameraInfo.Fov), ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(this.Hte, e, DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON, void 0))
    }
    CloseDollViewCamera()
    {
        ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OpenAllViewCamera()
    }
    GetDollItemInfoList()
    {
        return this.wjp
    }
    GetCollectData()
    {
        let e = 0;
        t = 0;
        o = 0;
        for (const i of this.wjp) i.IsCollectComplete() && e++, t += i.GetTotalItemCount(), o += i.GetShowedItemCount();
        return {
            CurrentCollectCount: e,
            TotalCollectCount: this.wjp.length,
            CurrentCollectItemCount: o,
            TotalCollectItemCount: t
        }
    }
    GetAllBindingItemIds()
    {
        var e = [];
        for (const t of this.wjp)
            for (const o of t.BindingItemIdSet) e.push(o);
        return e
    }
};
SceneItemDollGrabShowcaseComponent = SceneItemDollGrabShowcaseComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(376)], SceneItemDollGrabShowcaseComponent);
exports.SceneItemDollGrabShowcaseComponent = SceneItemDollGrabShowcaseComponent;
//# sourceMappingURL=SceneItemDollGrabShowcaseComponent.js.map
