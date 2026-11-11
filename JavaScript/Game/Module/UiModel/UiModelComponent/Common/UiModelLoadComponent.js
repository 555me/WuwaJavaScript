"use strict";
var UiModelLoadComponent_1;
__decorate = this && this.__decorate || function (e, t, i, o)
{
    var s;
    r = arguments.length;
    h = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(s = e[a]) && (h = (r < 3 ? s(h) : 3 < r ? s(t, i, h) : s(t, i)) || h);
    return 3 < r && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiModelLoadComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
MeshStreamDefine_1 = require("../../../MeshStream/MeshStreamDefine");
MeshStreamTaskContext_1 = require("../../../MeshStream/MeshStreamTaskContext");
UiModelResourcesManager_1 = require("../../../UiComponent/UiModelResourcesManager");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelUtil_1 = require("../../UiModelUtil");
UiModelComponentBase_1 = require("../UiModelComponentBase");
UiModelMorphComponent_1 = require("./UiModelMorphComponent");
let UiModelLoadComponent = UiModelLoadComponent_1 = class UiModelLoadComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.UiModelActorComponent = void 0;
        this.UiModelDataComponent = void 0;
        this.UiModelMorphComponent = void 0;
        this.LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue;
        this.tFr = void 0;
        this.ResourceLoadCache = void 0;
        this.MeshArray = UE.NewArray(UE.SkeletalMesh);
        this.MeshStreamTaskId = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID;
        this.LoadFinishCallBack = void 0;
        this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId;
        this.OnPostLoadAnimClass = (v, e, p, t; C = 0) =>
        {
            const L = this.GetMainMeshPath();
            var i = this.GetLevelMaterialDaPath();
            const g = this.GetChildMeshPathList();
            var o = this.GetAllMorphPathList();
            s = this.GetEffectAssetByAssetClass(v);
            r = this.GetDecorationMeshPathList();
            h = [];
            L && !StringUtils_1.StringUtils.IsEmpty(L) && h.push(L), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, g), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, o), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, t), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, s), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, r), i && !StringUtils_1.StringUtils.IsEmpty(i) && h.push(i);
            this.LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.LoadUiModelResources(h, (e, t) =>
            {
                this.DestroyLoadMesh();
                this.ResourceLoadCache = t;
                var i = UE.NewArray(UE.SkeletalMesh);
                t = this.GetLoadedResource(L);
                i.Add(t);
                let o = void 0;
                if (g)
                {
                    o = [];
                    for (const M of g)
                    {
                        var s = this.GetLoadedResource(M);
                        o.push(s), i.Add(s)
                    }
                }
                var r = this.GetModelDecorationArray();
                r = this.GetModelMeshDecorationList(r);
                for (const f of r) i.Add(f.SkeletalMesh);
                let h = void 0;
                a = void 0;
                var l;
                n = [];
                d = this.GetSpecialMorphIdList();
                let _ = [];
                if (d)
                    for (const u of d)
                    {
                        if (u.MainMeshPath && (l = this.GetLoadedResource(u.MainMeshPath), i.Add(l); h = l), u.AnimPath && (a = this.GetLoadedResource(u.AnimPath)), u.ChildMeshPathList)
                            for (const c of u.ChildMeshPathList)
                            {
                                var U = this.GetLoadedResource(c);
                                i.Add(U), n.push(U)
                            }
                        if (u.DecorationMeshConfigArray)
                            for (const m of _ = this.GetModelMeshDecorationList(u.DecorationMeshConfigArray)) i.Add(m.SkeletalMesh)
                    }
                0 !== (this.UiModelMorphComponent?.GetMorphType() ?? 0) ? (h || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79, "形态mainMesh为空"), a || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79, "形态animClass为空"); this.UiModelActorComponent?.ChangeMesh(h, a, n, _, C)) : this.UiModelActorComponent?.ChangeMesh(t, v, o, r, C), p ? ((d = new MeshStreamTaskContext_1.MeshStreamTaskContext).SkeletalMeshes = i; d.OnTaskFinish = () =>
                {
                    this.FinishLoad();
                    var e = this.UiModelDataComponent?.GetLoadingVisible() ?? !0;
                    this.UiModelDataComponent?.SetVisible(e);
                    this.UiModelDataComponent?.ClearLoadingVisible()
                }; this.MeshStreamTaskId = ControllerHolder_1.ControllerHolder.MeshStreamController.AddMeshStreamTask(d)) : (this.FinishLoad(); this.MeshArray.Empty())
            })
        };
        this.JY1 = (0, puerts_1.$ref)(UE.NewSet(UE.AnimationAsset));
        this.ZY1 = (0, puerts_1.$ref)(UE.NewArray(UE.AnimNotifyEvent))
    }
    OnInit()
    {
        this.UiModelActorComponent = this.Owner.CheckGetComponent(1);
        this.UiModelDataComponent = this.Owner.CheckGetComponent(0);
        this.UiModelMorphComponent = this.Owner.GetComponentByCtor(UiModelMorphComponent_1.UiModelMorphComponent)
    }
    OnEnd()
    {
        this.CancelLoad();
        this.DestroyLoadMesh();
        this.tFr = void 0
    }
    GetMainMeshPath()
    {
        return ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId).网格体.ToAssetPathName()
    }
    GetLevelMaterialDaPath()
    {
        return ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId).DA?.AssetPathName?.toString() || void 0
    }
    GetAnimClassPath()
    {
        return ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId).动画蓝图.ToAssetPathName()
    }
    GetChildMeshPathList()
    {
        var t = ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId).UI用子网格体;
        if (t)
        {
            var i = t.Num();
            if (0 < i)
            {
                var o = new Array(i);
                for (let e = 0; e < i; e++) o[e] = t.Get(e).SkeletalMesh.ToAssetPathName();
                return o
            }
        }
    }
    GetModelDecorationArray()
    {
        return ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId).UiModelDecorationArray
    }
    GetDecorationMeshPathList()
    {
        var t = this.GetModelDecorationArray();
        if (t)
        {
            var i = t.Num();
            if (!(i <= 0))
            {
                var o = new Array(i);
                for (let e = 0; e < i; e++) o[e] = t.Get(e).SkeletalMesh.ToAssetPathName();
                return o
            }
        }
    }
    GetAllMorphPathList()
    {
        return this.UiModelMorphComponent?.GetAllMorphPathList()
    }
    GetSpecialMorphIdList()
    {
        return this.UiModelMorphComponent?.GetSpecialMorphIdList()
    }
    LoadModelByModelId(e; t = !1, i, o)
    {
        e === this.UiModelDataComponent.ModelConfigId && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 44, "重复加载模型", ["modelId", e]);
        this.UiModelDataComponent.ModelConfigId = e;
        this.LoadFinishCallBack = i;
        this.LoadModel(t, o)
    }
    LoadModel(i, o; s = 0)
    {
        1 === this.UiModelDataComponent?.GetModelLoadState() && (this.CancelLoad(), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Character", 44, "取消上一个模型加载");
        this.UiModelDataComponent?.ClearLoadingVisible(), i && this.UiModelDataComponent?.SetVisible(!1);
        this.UiModelMorphComponent?.ClearData();
        this.SetupReplaceEffectFromModelConfig();
        this.UiModelDataComponent?.SetModelLoadState(1);
        var e = this.GetAnimClassPath();
        StringUtils_1.StringUtils.IsEmpty(e) ? this.OnPostLoadAnimClass(void 0, e, i, o, s) : this.zY1 = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Class, (e, t) =>
        {
            this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId;
            this.OnPostLoadAnimClass(e, t, i, o, s)
        }, 100, "Ui.UiSceneModel")
    }
    static PJM(e, t)
    {
        var i = e.EffectDataAssetRef;
        o = i?.ToAssetPathName();
        t = t?.IsValid() ? t : GlobalData_1.GlobalData.World;
        return t?.IsValid() && 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldFeatureLevel(t) ? (t = e.MobileEffectDataAssetRef?.ToAssetPathName())?.length && "None" !== t ? t : (t = i ? e.MobileEffectDataAssetOverrides?.Get(i)?.ToAssetPathName() : void 0) && "None" !== t ? t : o : o
    }
    GetEffectAssetByAssetClass(e)
    {
        if (e)
        {
            (0, puerts_1.$unref)(this.JY1).Empty(), UE.KuroStaticLibrary.GetAnimAssetsByAnimBlueprintClass(e; this.JY1);
            var t = (0, puerts_1.$unref)(this.JY1);
            if (0 !== t.Num())
            {
                var i = new Array;
                o = t.Num();
                for (let e = 0; e < o;
                    ++e)
                {
                    var s = t.Get(e);
                    if (s.IsA(UE.AnimSequence.StaticClass()))
                        if (s)
                        {
                            (0, puerts_1.$unref)(this.ZY1).Empty(), UE.KuroStaticLibrary.GetAnimSequenceNotifies(s; this.ZY1);
                            var r = (0, puerts_1.$unref)(this.ZY1);
                            h = r.Num();
                            if (0 !== h)
                                for (let e = 0; e < h;
                                    ++e)
                                {
                                    var a;
                                    l = r.Get(e);
                                    l.NotifyStateClass?.IsValid() && l.NotifyStateClass.IsA(UE.AnimNotifyStateEffect_C.StaticClass()) && (l = l.NotifyStateClass, FNameUtil_1.FNameUtil.IsNothing(l.EffectSlotName) || (l = UiModelLoadComponent_1.PJM(l; this.UiModelActorComponent?.Actor)) && 0 !== l.length && "None" !== l && ((a = this.tFr?.get(l) ?? l) !== l && Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "预加载特效路径替换", ["old", l], ["new", a]), i.push(a)))
                                }
                        }
                }
                return i
            }
        }
    }
    FinishLoad()
    {
        this.UiModelDataComponent?.SetModelLoadState(2);
        var e = this.UiModelDataComponent?.GetDitherEffectValue() ?? 1;
        e = (this.UiModelDataComponent?.SetDitherEffect(e); this.UiModelDataComponent?.GetPlanarReflectionRenderOffsetEnabled());
        void 0 !== e && this.UiModelDataComponent?.SetPlanarReflectionRenderOffset(e; this.UiModelDataComponent.GetPlanarReflectionRenderOffset());
        this.UiModelMorphComponent?.PreloadMorphData();
        this.LoadFinishCallBack?.()
    }
    CancelLoad()
    {
        1 === this.UiModelDataComponent?.GetModelLoadState() && (UiModelResourcesManager_1.UiModelResourcesManager.CancelUiModelResourceLoad(this.LoadHandleId); this.LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue; this.DestroyLoadMesh(); this.zY1 !== ResourceSystem_1.ResourceSystem.InvalidId) && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.zY1); this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId);
        this.ResourceLoadCache = void 0;
        this.UiModelDataComponent?.SetModelLoadState(0);
        this.UiModelMorphComponent?.ClearData()
    }
    GetLoadedResource(e)
    {
        if (this.ResourceLoadCache) return this.ResourceLoadCache.get(e)
    }
    GetModelAllMesh()
    {
        var e;
        t = UE.NewArray(UE.SkeletalMesh);
        i = this.GetMainMeshPath();
        i = (i && !StringUtils_1.StringUtils.IsEmpty(i) && (i = this.GetLoadedResource(i), t.Add(i)); this.GetChildMeshPathList());
        if (i && 0 < i.length)
            for (const o of i) StringUtils_1.StringUtils.IsEmpty(o) || (e = this.GetLoadedResource(o), t.Add(e));
        return t
    }
    GetModelMeshDecorationList(t)
    {
        var i = t.Num();
        o = [];
        if (0 < i)
            for (let e = 0; e < i; e++)
            {
                var s = t.Get(e);
                r = s.SkeletalMesh.ToAssetPathName();
                s = {
                    SocketName: s.SocketName,
                    Transform: s.Transform,
                    SkeletalMesh: this.GetLoadedResource(r)
                };
                o.push(s)
            }
        return o
    }
    DestroyLoadMesh()
    {
        this.MeshStreamTaskId !== MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID && (ControllerHolder_1.ControllerHolder.MeshStreamController.RemoveMeshStreamTask(this.MeshStreamTaskId); this.MeshStreamTaskId = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID)
    }
    GetReplaceEffectMap()
    {
        return this.tFr
    }
    SetupReplaceEffectFromModelConfig()
    {
        this.tFr = void 0;
        var e = ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId)?.特效替换表?.ToAssetPathName();
        e && 0 < e.length && "None" !== e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "构建特效替换表", ["tablePath", e]); this.SetupReplaceEffect(e))
    }
    SetupReplaceEffect(e)
    {
        var t = ResourceSystem_1.ResourceSystem.Load(e, UE.DataTable);
        if (t)
        {
            t = DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(t);
            if (t.length)
            {
                this.tFr = new Map;
                for (const i of t)
                {
                    let t = i.NewEffect?.ToAssetPathName();
                    if (t?.length && "None" !== t)
                    {
                        let e = i.OldEffect.ToAssetPathName();
                        t.includes("GA_") && (t = t.concat("_C"); e = e.concat("_C"));
                        this.tFr.set(e, t)
                    }
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "特效替换表构建完成", ["count";
this.tFr.size])
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiModel", 99, "特效替换表加载失败", ["tablePath", e])
    }
};
UiModelLoadComponent = UiModelLoadComponent_1 = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(2)], UiModelLoadComponent);
exports.UiModelLoadComponent = UiModelLoadComponent;
//# sourceMappingURL=UiModelLoadComponent.js.map
