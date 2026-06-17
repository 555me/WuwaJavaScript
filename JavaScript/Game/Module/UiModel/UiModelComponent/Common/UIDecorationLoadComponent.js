"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var o, r = arguments.length,
        h = r < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, s);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (h = (r < 3 ? o(h) : 3 < r ? o(t, i, h) : o(t, i)) ||
            h);
    return 3 < r && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiDecorationLoadComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    MeshStreamDefine_1 = require("../../../MeshStream/MeshStreamDefine"),
    MeshStreamTaskContext_1 = require("../../../MeshStream/MeshStreamTaskContext"),
    UiModelResourcesManager_1 = require("../../../UiComponent/UiModelResourcesManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelUtil_1 = require("../../UiModelUtil"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiDecorationLoadComponent = class UiDecorationLoadComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.UiModelActorComponent = void 0, this.UiModelDataComponent = void 0, this
            .UiAttachActorComponent = void 0, this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId, this
            .LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue, this
            .ResourceLoadCache = void 0, this.MeshArray = UE.NewArray(UE.SkeletalMesh), this.MeshStreamTaskId =
            MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID, this.PartIndex = 0, this.LoadFinishCallBack =
            void 0, this.SkipAttachOnLoadComplete = !1, this.OnPostLoadAnimClass = (s, e, o, t, r = 0) => {
                const h = this.GetMainMeshPath();
                var i = [];
                h && !StringUtils_1.StringUtils.IsEmpty(h) && i.push(h), UiModelUtil_1.UiModelUtil
                    .CheckPathListAndAdd(i, t), this.LoadHandleId = UiModelResourcesManager_1
                    .UiModelResourcesManager.LoadUiModelResources(i, (e, t) => {
                        this.DestroyLoadMesh(), this.ResourceLoadCache = t;
                        var t = UE.NewArray(UE.SkeletalMesh),
                            i = this.GetLoadedResource(h);
                        t.Add(i), this.UiModelActorComponent?.ChangeMesh(i, s, void 0, void 0, r), o ? ((i =
                                new MeshStreamTaskContext_1.MeshStreamTaskContext)
                            .SkeletalMeshes = t, i.OnTaskFinish = () => {
                                this.FinishLoad();
                                var e = this.UiModelDataComponent?.GetLoadingVisible() ?? !0;
                                this.UiModelDataComponent?.SetVisible(e), this.UiModelDataComponent
                                    ?.ClearLoadingVisible()
                            }, this.MeshStreamTaskId = ControllerHolder_1.ControllerHolder
                            .MeshStreamController.AddMeshStreamTask(i)) : (this.FinishLoad(), this
                            .MeshArray.Empty())
                    })
            }
    }
    OnInit() {
        this.UiModelActorComponent = this.Owner.CheckGetComponent(1), this.UiModelDataComponent = this.Owner
            .CheckGetComponent(0)
    }
    OnEnd() {
        this.CancelLoad(), this.DestroyLoadMesh()
    }
    GetDecorationConfig(e) {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, e.toString())
    }
    GetMainMeshPath() {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .SkeletalMesh.ToAssetPathName()
    }
    GetAnimClassPath() {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .AnimBlueprint.ToAssetPathName()
    }
    GetUiAnimClassPath() {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .UIAnimBlueprint.ToAssetPathName()
    }
    IsSetMasterFollow() {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .SetMasterFollow
    }
    GetAttachSocketName(e) {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .AttachSocket.Get(e ?? 0)
    }
    GetAttachTransform(e) {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .AttachTrans.Get(e ?? 0)
    }
    GetSubMeshName() {
        return this.GetDecorationConfig(this.UiModelDataComponent.ModelConfigId)
            .SubMeshName
    }
    GetAttachActorComponent() {
        return this.UiAttachActorComponent
    }
    SetAttachActorComponent(e) {
        this.UiAttachActorComponent = e
    }
    LoadModelByModelId(e, t, i = !1, s, o, r = !1) {
        e === this.UiModelDataComponent.ModelConfigId && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character",
                43, "重复加载模型", ["modelId", e]), this.SkipAttachOnLoadComplete = r, this.UiModelDataComponent
            .ModelConfigId = e, this.PartIndex = t, this.LoadFinishCallBack = s, this.LoadModel(i, o)
    }
    LoadModel(i, s, o = 0) {
        1 === this.UiModelDataComponent?.GetModelLoadState() && (this.CancelLoad(), Log_1.Log.CheckWarn()) &&
            Log_1.Log.Warn("Character", 43, "取消上一个模型加载"), this.UiModelDataComponent?.ClearLoadingVisible(), i &&
            this.UiModelDataComponent?.SetVisible(!1), this.UiModelDataComponent?.SetModelLoadState(1);
        let e = this.GetUiAnimClassPath();
        StringUtils_1.StringUtils.IsEmpty(e) && (e = this.GetAnimClassPath()), StringUtils_1.StringUtils
            .IsEmpty(e) ? this.OnPostLoadAnimClass(void 0, e, i, s, o) : this.zY1 = ResourceSystem_1
            .ResourceSystem.LoadAsync(e, UE.Class, (e, t) => {
                this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId, this.OnPostLoadAnimClass(e, t, i, s,
                    o)
            }, 100, "Ui.UiSceneModel")
    }
    FinishLoad() {
        var e = this.UiModelDataComponent.ModelConfigId,
            t = (this.UiModelDataComponent?.SetModelLoadState(2), this.UiModelDataComponent
                ?.GetDitherEffectValue() ?? 1);
        this.UiModelDataComponent?.SetDitherEffect(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97,
                "DecorationLoad FinishLoad", ["modelId", e], ["ditherValue", t]), this
            .SkipAttachOnLoadComplete || this.AttachToTarget(), this.LoadFinishCallBack?.()
    }
    AttachToTarget() {
        var e, t, i, s, o, r = this.UiModelDataComponent.ModelConfigId,
            h = this.UiAttachActorComponent?.MainMeshComponent;
        h ? (e = this.UiModelActorComponent?.MainMeshComponent, this.IsSetMasterFollow() ? (o = h.IsValid(), t =
            h.SkeletalMesh, i = e?.IsValid() ?? !1, s = e?.SkeletalMesh, Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("UiModel", 97, "DecorationLoad AttachToTarget SetMasterPose", ["modelId", r], [
                "parentValid", o
            ], ["parentSkelMesh", t?.GetName()], ["childValid", i], ["childSkelMesh", s?.GetName()]), e
            ?.SetMasterPoseComponent(h, !0), this.UiModelActorComponent.Actor.K2_AttachToComponent(h,
                FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1)) : (o = this.GetAttachSocketName(this
                .PartIndex), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97,
                "DecorationLoad AttachToTarget Socket", ["modelId", r], ["socket", o.toString()]), this
            .UiModelActorComponent.Actor.K2_AttachToComponent(h, o, 2, 2, 2, !1), this
            .UiModelActorComponent.Actor.K2_SetActorRelativeTransform(this.GetAttachTransform(this
                .PartIndex), !1, void 0, !1))) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97,
            "DecorationLoad AttachToTarget 父Mesh为空", ["modelId", r])
    }
    CancelLoad() {
        1 === this.UiModelDataComponent?.GetModelLoadState() && (UiModelResourcesManager_1
                .UiModelResourcesManager.CancelUiModelResourceLoad(this.LoadHandleId), this.LoadHandleId =
                UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue, this.DestroyLoadMesh(), this
                .zY1 !== ResourceSystem_1.ResourceSystem.InvalidId) && (ResourceSystem_1.ResourceSystem
                .CancelAsyncLoad(this.zY1), this.zY1 = ResourceSystem_1.ResourceSystem.InvalidId), this
            .ResourceLoadCache = void 0, this.SkipAttachOnLoadComplete = !1, this.UiModelDataComponent
            ?.SetModelLoadState(0)
    }
    GetLoadedResource(e) {
        if (this.ResourceLoadCache) return this.ResourceLoadCache.get(e)
    }
    DestroyLoadMesh() {
        this.MeshStreamTaskId !== MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID && (ControllerHolder_1
            .ControllerHolder.MeshStreamController.RemoveMeshStreamTask(this.MeshStreamTaskId), this
            .MeshStreamTaskId = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID)
    }
};
UiDecorationLoadComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(42)],
    UiDecorationLoadComponent), exports.UiDecorationLoadComponent = UiDecorationLoadComponent;
//# sourceMappingURL=UIDecorationLoadComponent.js.map
