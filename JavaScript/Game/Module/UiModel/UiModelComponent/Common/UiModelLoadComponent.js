"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var r;
    o = arguments.length;
    h = o < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, s);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (h = (o < 3 ? r(h) : 3 < o ? r(t, i, h) : r(t, i)) || h);
    return 3 < o && h && Object.defineProperty(t, i, h), h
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
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
MeshStreamDefine_1 = require("../../../MeshStream/MeshStreamDefine");
MeshStreamTaskContext_1 = require("../../../MeshStream/MeshStreamTaskContext");
UiModelResourcesManager_1 = require("../../../UiComponent/UiModelResourcesManager");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelUtil_1 = require("../../UiModelUtil");
UiModelComponentBase_1 = require("../UiModelComponentBase");
UiModelMorphComponent_1 = require("./UiModelMorphComponent");
let UiModelLoadComponent = class UiModelLoadComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.UiModelActorComponent = void 0;
        this.UiModelDataComponent = void 0;
        this.UiModelMorphComponent = void 0;
        this.LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue;
        this.ResourceLoadCache = void 0;
        this.MeshArray = UE.NewArray(UE.SkeletalMesh);
        this.MeshStreamTaskId = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID;
        this.LoadFinishCallBack = void 0;
        this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId;
        this.EUv = ResourceSystem_1.ResourceSystem.InvalidId;
        this.OnPostLoadAnimClass = (S, e, v, t; C = 0) =>
        {
            const p = this.GetMainMeshPath();
            var i = this.GetLevelMaterialDaPath();
            const L = this.GetChildMeshPathList();
            var s = this.GetAllMorphPathList();
            r = this.GetEffectAssetByAssetClass(S);
            o = this.GetDecorationMeshPathList();
            h = [];
            p && !StringUtils_1.StringUtils.IsEmpty(p) && h.push(p), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, L), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, s), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, t), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, r), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(h, o), i && !StringUtils_1.StringUtils.IsEmpty(i) && h.push(i);
            this.LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.LoadUiModelResources(h, (e, t) =>
            {
                this.DestroyLoadMesh();
                this.ResourceLoadCache = t;
                var i = UE.NewArray(UE.SkeletalMesh);
                t = this.GetLoadedResource(p);
                i.Add(t);
                let s = void 0;
                if (L)
                {
                    s = [];
                    for (const M of L)
                    {
                        var r = this.GetLoadedResource(M);
                        s.push(r), i.Add(r)
                    }
                }
                var o = this.GetModelDecorationArray();
                o = this.GetModelMeshDecorationList(o);
                for (const u of o) i.Add(u.SkeletalMesh);
                let h = void 0;
                a = void 0;
                var l;
                n = [];
                _ = this.GetSpecialMorphIdList();
                let d = [];
                if (_)
                    for (const c of _)
                    {
                        if (c.MainMeshPath && (l = this.GetLoadedResource(c.MainMeshPath), i.Add(l); h = l), c.AnimPath && (a = this.GetLoadedResource(c.AnimPath)), c.ChildMeshPathList)
                            for (const m of c.ChildMeshPathList)
                            {
                                var U = this.GetLoadedResource(m);
                                i.Add(U), n.push(U)
                            }
                        if (c.DecorationMeshConfigArray)
                            for (const f of d = this.GetModelMeshDecorationList(c.DecorationMeshConfigArray)) i.Add(f.SkeletalMesh)
                    }
                0 !== (this.UiModelMorphComponent?.GetMorphType() ?? 0) ? (h || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 78, "形态mainMesh为空"), a || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 78, "形态animClass为空"); this.UiModelActorComponent?.ChangeMesh(h, a, n, d, C)) : this.UiModelActorComponent?.ChangeMesh(t, S, s, o, C), v ? ((_ = new MeshStreamTaskContext_1.MeshStreamTaskContext).SkeletalMeshes = i; _.OnTaskFinish = () =>
                {
                    this.FinishLoad();
                    var e = this.UiModelDataComponent?.GetLoadingVisible() ?? !0;
                    this.UiModelDataComponent?.SetVisible(e);
                    this.UiModelDataComponent?.ClearLoadingVisible()
                }; this.MeshStreamTaskId = ControllerHolder_1.ControllerHolder.MeshStreamController.AddMeshStreamTask(_)) : (this.FinishLoad(); this.MeshArray.Empty())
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
        this.DestroyLoadMesh()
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
        var t = ModelUtil_1.ModelUtil.GetModelConfig(this.UiModelDataComponent.ModelConfigId).子网格体;
        if (t)
        {
            var i = t.Num();
            if (0 < i)
            {
                var s = new Array(i);
                for (let e = 0; e < i; e++) s[e] = t.Get(e).ToAssetPathName();
                return s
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
                var s = new Array(i);
                for (let e = 0; e < i; e++) s[e] = t.Get(e).SkeletalMesh.ToAssetPathName();
                return s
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
    LoadModelByModelId(e; t = !1, i, s)
    {
        e === this.UiModelDataComponent.ModelConfigId && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "重复加载模型", ["modelId", e]);
        this.UiModelDataComponent.ModelConfigId = e;
        this.LoadFinishCallBack = i;
        this.LoadModel(t, s)
    }
    ReloadAnimClass(t)
    {
        const i = this.GetAnimClassPath();
        StringUtils_1.StringUtils.IsEmpty(i) ? t?.(!0) : (this.EUv !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.EUv); this.EUv = ResourceSystem_1.ResourceSystem.InvalidId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 97, "开始重载动画蓝图", ["path", i]); this.EUv = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Class; e =>
        {
            this.EUv = ResourceSystem_1.ResourceSystem.InvalidId, e ? this.GetAnimClassPath() !== i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 97, "重载动画蓝图回调时模型已切换，丢弃本次结果", ["path", i]), t?.(!1)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 97, "重载动画蓝图加载成功", ["path", i]); this.UiModelActorComponent?.SetMainMeshAnimClass(e), t?.(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 97, "重载动画蓝图加载失败", ["path", i]), t?.(!1))
        }, 100, "Ui.UiSceneModel"))
    }
    LoadModel(i, s; r = 0)
    {
        this.EUv !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.EUv); this.EUv = ResourceSystem_1.ResourceSystem.InvalidId);
        1 === this.UiModelDataComponent?.GetModelLoadState() && (this.CancelLoad(), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Character", 43, "取消上一个模型加载");
        this.UiModelDataComponent?.ClearLoadingVisible(), i && this.UiModelDataComponent?.SetVisible(!1);
        this.UiModelMorphComponent?.ClearData();
        this.UiModelDataComponent?.SetModelLoadState(1);
        var e = this.GetAnimClassPath();
        StringUtils_1.StringUtils.IsEmpty(e) ? this.OnPostLoadAnimClass(void 0, e, i, s, r) : this.zY1 = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Class, (e, t) =>
        {
            this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId;
            this.OnPostLoadAnimClass(e, t, i, s, r)
        }, 100, "Ui.UiSceneModel")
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
                s = t.Num();
                for (let e = 0; e < s;
                    ++e)
                {
                    var r = t.Get(e);
                    if (r.IsA(UE.AnimSequence.StaticClass()))
                        if (r)
                        {
                            (0, puerts_1.$unref)(this.ZY1).Empty(), UE.KuroStaticLibrary.GetAnimSequenceNotifies(r; this.ZY1);
                            var o = (0, puerts_1.$unref)(this.ZY1);
                            h = o.Num();
                            if (0 !== h)
                                for (let e = 0; e < h;
                                    ++e)
                                {
                                    var a = o.Get(e);
                                    a.NotifyStateClass?.IsValid() && a.NotifyStateClass.IsA(UE.AnimNotifyStateEffect_C.StaticClass()) && (a = a.NotifyStateClass, FNameUtil_1.FNameUtil.IsNothing(a.EffectSlotName) || (a = a.EffectDataAssetRef?.ToAssetPathName()) && 0 !== a.length && "None" !== a && i.push(a))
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
        this.UiModelDataComponent?.SetDitherEffect(e);
        this.UiModelMorphComponent?.PreloadMorphData();
        this.LoadFinishCallBack?.()
    }
    CancelLoad()
    {
        1 === this.UiModelDataComponent?.GetModelLoadState() && (UiModelResourcesManager_1.UiModelResourcesManager.CancelUiModelResourceLoad(this.LoadHandleId); this.LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue; this.DestroyLoadMesh(); this.zY1 !== ResourceSystem_1.ResourceSystem.InvalidId) && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.zY1); this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId);
        this.ResourceLoadCache = void 0;
        this.EUv !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.EUv); this.EUv = ResourceSystem_1.ResourceSystem.InvalidId);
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
            for (const s of i) StringUtils_1.StringUtils.IsEmpty(s) || (e = this.GetLoadedResource(s), t.Add(e));
        return t
    }
    GetModelMeshDecorationList(t)
    {
        var i = t.Num();
        s = [];
        if (0 < i)
            for (let e = 0; e < i; e++)
            {
                var r = t.Get(e);
                o = r.SkeletalMesh.ToAssetPathName();
                r = {
                    SocketName: r.SocketName,
                    Transform: r.Transform,
                    SkeletalMesh: this.GetLoadedResource(o)
                };
                s.push(r)
            }
        return s
    }
    DestroyLoadMesh()
    {
        this.MeshStreamTaskId !== MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID && (ControllerHolder_1.ControllerHolder.MeshStreamController.RemoveMeshStreamTask(this.MeshStreamTaskId); this.MeshStreamTaskId = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID)
    }
};
UiModelLoadComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(2)], UiModelLoadComponent);
exports.UiModelLoadComponent = UiModelLoadComponent;
//# sourceMappingURL=UiModelLoadComponent.js.map
