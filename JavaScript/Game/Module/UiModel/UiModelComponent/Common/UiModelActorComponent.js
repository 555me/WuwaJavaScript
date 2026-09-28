"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var o;
    h = arguments.length;
    r = h < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, s);
    else
        for (var n = e.length - 1; 0 <= n; n--)(o = e[n]) && (r = (h < 3 ? o(r) : 3 < h ? o(t, i, r) : o(t, i)) || r);
    return 3 < h && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiModelActorComponent = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil");
CharacterNameDefines_1 = require("../../../../NewWorld/Character/Common/CharacterNameDefines");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiModelActorComponent = class UiModelActorComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.Actor = void 0;
        this.MainMeshComponent = void 0;
        this.ChildMeshComponentList = void 0;
        this.DecorationMeshComponentList = void 0;
        this.CharRenderingComponent = void 0;
        this.ywr = void 0;
        this.D_r = void 0;
        this.Iwr = void 0
    }
    OnInit()
    {
        switch (this.ywr = this.Owner.CheckGetComponent(0); this.D_r = this.Owner.GetComponent(4); this.ywr.ModelActorType)
        {
            case 1:
            case 0:
                this.CharRenderingComponent = this.Rwr(5);
                break;
            case 2:
                this.CharRenderingComponent = this.Rwr(7)
        }
    }
    OnStart()
    {}
    OnEnd()
    {}
    OnModelVisibleChange(e)
    {
        var t;
        if (this.MainMeshComponent && (this.Lwr(this.MainMeshComponent, e), e || (t = this.MainMeshComponent.GetAnimInstance(), UE.KuroAnimLibrary.EndAnimNotifyStates(t))); this.ChildMeshComponentList && 0 < this.ChildMeshComponentList.length)
            for (const i of this.ChildMeshComponentList) this.Lwr(i, e);
        if (this.DecorationMeshComponentList && 0 < this.DecorationMeshComponentList.length)
            for (const s of this.DecorationMeshComponentList) this.Lwr(s, e)
    }
    OnModelDitherEffectChange(e)
    {
        this.CharRenderingComponent?.SetDitherEffect(e, 0)
    }
    Uwr(e, t)
    {
        e = this.Actor.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, e ?? MathUtils_1.MathUtils.DefaultTransform, !1, t ? FNameUtil_1.FNameUtil.GetDynamicFName(t) : void 0);
        return e.KuroMaterialControllerUpdateGroupMode = 1;
        e.SetTickableWhenPaused(!0);
        this.Lwr(e; this.ywr.GetVisible()), Info_1.Info.IsPlayInEditor && UE.LGUIBPLibrary.AddInstanceComponent(this.Actor, e), e
    }
    Rwr(e)
    {
        var t = this.Actor.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
        return t.Init(e);
        t.SetTickableWhenPaused(!0), t
    }
    Awr()
    {
        switch (this.ywr.ModelType)
        {
            case 1:
                this.CharRenderingComponent.AddComponent("WeaponCase0"; this.MainMeshComponent);
                break;
            case 0:
            case 2:
                this.CharRenderingComponent.AddComponent("CharacterMesh0"; this.MainMeshComponent);
                break;
            case 3:
                this.CharRenderingComponent.AddComponent("HuluCase"; this.MainMeshComponent);
                break;
            case 4:
                this.CharRenderingComponent.AddComponent("CharacterMesh0"; this.MainMeshComponent);
                break;
            case 5:
            case 10:
                this.CharRenderingComponent.AddComponentByCase(7; this.MainMeshComponent);
                break;
            case 6:
                this.CharRenderingComponent.AddComponent("CharacterMesh0"; this.MainMeshComponent);
                break;
            case 8:
                this.CharRenderingComponent.AddComponent("OtherCase0"; this.MainMeshComponent)
        }
    }
    ChangeMesh(e, t, i, s; o = 0)
    {
        switch (this.ywr.ModelType)
        {
            case 0:
                this.Pwr(e, t, i, s, o);
                break;
            case 2:
                this.xwr(e, t, i, o);
                break;
            case 1:
            case 3:
            case 4:
            case 5:
            case 10:
            case 7:
            case 9:
            case 8:
                this.xwr(e, t, void 0, o);
                break;
            case 6:
                this.xwr(e, void 0, void 0, o)
        }
    }
    xwr(e, t, i; s = 0)
    {
        this.CharRenderingComponent?.ResetAllRenderingState();
        this.wwr();
        this.D_r?.DestroyAllEffect();
        var o = this.MainMeshComponent;
        h = o?.GetAnimInstance();
        h = (h && UE.KuroAnimLibrary.EndAnimNotifyStates(h); this.Uwr());
        if (this.QN1(h, e, s), h?.SetAnimClass(t); this.MainMeshComponent = h, o && this.Bwr(o), i && 0 < i.length)
            for (const r of i) this.bwr(r);
        this.Awr()
    }
    ChangeRoleMainMeshAnimation(e)
    {
        this.MainMeshComponent?.PlayAnimation(e, !0);
        this.MainMeshComponent?.SetAnimationMode(1)
    }
    QN1(e, t; i = 0)
    {
        e.SetSkeletalMesh(t);
        e.SetForcedLOD(i)
    }
    Pwr(i, e, s, o; h = 0)
    {
        if (0 !== this.ywr?.ModelActorType) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "actor类型必须为TsUiSceneRoleActor");
        else
        {
            this.CharRenderingComponent.ResetAllRenderingState();
            this.wwr();
            this.LPm();
            this.D_r?.DestroyAllEffect();
            var r = this.MainMeshComponent;
            let t = void 0;
            r && 0 === r.GetAnimationMode() && (t = this.GetAnimInstanceFromSkeletalMesh(r)) && UE.KuroAnimLibrary.EndAnimNotifyStates(t);
            var n = this.Uwr();
            if (this.QN1(n, i, h), e)
            {
                n?.SetAnimClass(e);
                i = this.GetAnimInstanceFromSkeletalMesh(n);
                if (t)
                {
                    let e = !1;
                    h = t.StateInternal;
                    (e = h && (13 <= h && h <= 15 || 7 === h) ? !0 : e) && i && i.SyncAnimInstance(t)
                }
            }
            if (this.MainMeshComponent = n, r && this.Bwr(r), s && 0 < s.length)
                for (const a of s) this.bwr(a);
            if (o && 0 < o.length)
                for (const c of o) this.PPm(c);
            this.Awr();
            this.Ikv()
        }
    }
    Ikv()
    {
        if (this.ywr && !(this.ywr.ModelConfigId <= 0) && 0 === this.ywr.ModelType)
        {
            var e = ModelUtil_1.ModelUtil.GetModelConfig(this.ywr.ModelConfigId).ToonCustomStencilValue;
            if (this.MainMeshComponent?.SetToonCustomStencilValue(e); this.ChildMeshComponentList)
                for (const t of this.ChildMeshComponentList) t.SetToonCustomStencilValue(e)
        }
    }
    bwr(e)
    {
        this.ChildMeshComponentList || (this.ChildMeshComponentList = []);
        var t = this.r6y(e);
        i = t && 0 < t.ComponentName.length ? t.ComponentName : void 0;
        i = this.Uwr(void 0, i);
        e = (this.QN1(i, e); i.SetMasterPoseComponent(this.MainMeshComponent); this.ChildMeshComponentList.push(i); this.ChildMeshComponentList.length - 1);
        return this.CharRenderingComponent.AddComponent("OtherCase" + e, i), t && !t.DefaultVisible && this.o6y(i, !1), i
    }
    r6y(e)
    {
        var t = this.ywr.ModelConfigId;
        if (!(t <= 0))
        {
            var i = ModelUtil_1.ModelUtil.GetModelConfig(t).UI用子网格体;
            if (i)
            {
                var s = UE.KismetSystemLibrary.GetPathName(e);
                for (let e = 0; e < i.Num(); e++)
                {
                    var o = i.Get(e);
                    if (o.SkeletalMesh.ToAssetPathName() === s) return o
                }
            }
        }
    }
    PPm(e)
    {
        this.DecorationMeshComponentList || (this.DecorationMeshComponentList = []);
        var t = this.Uwr(e.Transform);
        this.QN1(t, e.SkeletalMesh), t.K2_AttachToComponent(this.MainMeshComponent, FNameUtil_1.FNameUtil.GetDynamicFName(e.SocketName), 0, 0, 0, !1);
        this.CharRenderingComponent.AddComponentByCase(7, t);
        this.DecorationMeshComponentList.push(t)
    }
    wwr()
    {
        if (this.ChildMeshComponentList)
        {
            for (let e = 0; e < this.ChildMeshComponentList.length; e++)
            {
                var t = this.ChildMeshComponentList[e];
                this.CharRenderingComponent?.RemoveComponent("OtherCase" + e);
                t.SetMasterPoseComponent(void 0);
                this.Bwr(t)
            }
            this.ChildMeshComponentList.length = 0
        }
    }
    LPm()
    {
        if (this.DecorationMeshComponentList)
        {
            this.CharRenderingComponent?.RemoveComponentByCase(7);
            for (const e of this.DecorationMeshComponentList) this.Bwr(e);
            this.DecorationMeshComponentList.length = 0
        }
    }
    Bwr(e)
    {
        e.K2_DestroyComponent(this.Actor), Info_1.Info.IsPlayInEditor && UE.LGUIBPLibrary.RemoveInstanceComponent(this.Actor, e)
    }
    SetTransformByTag(e)
    {
        var t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(e), 1);
        t ? this.Actor.D_K2_SetActorTransform(t.D_GetTransform(), !1, void 0, !1) : Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneRoleActor", 44, "查找不到标签对象", ["标签Tag", e])
    }
    SetAllMeshComponentRelativeTransform(e; t = !1, i; s = !1)
    {
        if (this.MainMeshComponent?.K2_SetRelativeTransform(e, t, i, s); this.ChildMeshComponentList && 0 !== this.ChildMeshComponentList.length)
            for (const o of this.ChildMeshComponentList) o.K2_SetRelativeTransform(e, t, i, s)
    }
    GetAnimInstanceFromSkeletalMesh(e)
    {
        var t = e.GetAnimInstance();
        if (t)
        {
            t = t.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE);
            if (t)
            {
                if (this.Iwr || (this.Iwr = ResourceSystem_1.ResourceSystem.GetLoadedAsset(RoleDefine_1.UI_ABP_PATH, UE.Class); this.Iwr)) return t.IsA(this.Iwr) ? t : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiComponent", 44, "Ui场景以下网格体动画蓝图 LinkedAnimGraph节点父类配置错误，应该为ABP_Performance_{角色}", ["Mesh:", e.SkeletalMesh.GetName()]));
                Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 44, "Ui场景 基本路径网格体动画蓝图错误", ["现错误Path:", "/Game/Aki/Character/Role/Common/ABP_PerformanceRole.ABP_PerformanceRole_C"])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 44, "Ui场景以下网格体动画状态机ABP_Performance_{角色}_PC需要重新生成", ["Mesh:", e.SkeletalMesh.GetName()])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 44, "Ui场景以下网格体AnimInstance获取失败", ["Mesh:", e.SkeletalMesh?.GetName()])
    }
    Lwr(e, t)
    {
        e.SetHiddenInGame(!t);
        e.SetComponentTickEnabled(t)
    }
    o6y(e, t)
    {
        e.SetVisibility(t)
    }
    GetActor()
    {
        return this.Actor
    }
    GetDangoAnimInstanceFromSkeletalMesh(e)
    {
        var t = e.GetAnimInstance();
        if (t) return t;
        Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 59, "Ui团子获取网格体AnimInstance失败", ["Mesh:", e.SkeletalMesh?.GetName()])
    }
    SetPlanarReflectionRenderOffset(e, t)
    {
        if (this.Actor)
        {
            if (this.MainMeshComponent?.SetPlanarReflectionRenderOffset(e, t); this.ChildMeshComponentList && 0 < this.ChildMeshComponentList.length)
                for (const i of this.ChildMeshComponentList) i.SetPlanarReflectionRenderOffset(e, t);
            if (this.DecorationMeshComponentList && 0 < this.DecorationMeshComponentList.length)
                for (const s of this.DecorationMeshComponentList) s.SetPlanarReflectionRenderOffset(e, t)
        }
    }
    OnModelPlanarReflectionRenderOffsetChange(e, t)
    {
        this.SetPlanarReflectionRenderOffset(e, t)
    }
};
UiModelActorComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1, 3), (0, UiModelComponentDefine_1.RegisterUiModelComponent)(1)], UiModelActorComponent);
exports.UiModelActorComponent = UiModelActorComponent;
//# sourceMappingURL=UiModelActorComponent.js.map
