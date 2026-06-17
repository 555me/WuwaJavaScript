"use strict";
var __decorate = this && this.__decorate || function (e, t, o, i) {
    var r, s = arguments.length,
        n = s < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (n = (s < 3 ? r(n) : 3 < s ? r(t, o, n) : r(t, o)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, o, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiFormationRoleLoadComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MeshStreamTaskContext_1 = require("../../../MeshStream/MeshStreamTaskContext"),
    UiModelResourcesManager_1 = require("../../../UiComponent/UiModelResourcesManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelUtil_1 = require("../../UiModelUtil"),
    UiModelLoadComponent_1 = require("../Common/UiModelLoadComponent");
let UiFormationRoleLoadComponent = class UiFormationRoleLoadComponent extends UiModelLoadComponent_1
    .UiModelLoadComponent {
        constructor() {
            super(...arguments), this.pBr = void 0, this.VQC = void 0
        }
        OnInit() {
            super.OnInit(), this.pBr = this.Owner.CheckGetComponent(13), this.VQC = this.Owner.CheckGetComponent(14)
        }
        OnEnd() {
            super.OnEnd()
        }
        LoadModelByRoleDataId(e, t, o = !1, i) {
            e === this.pBr.RoleDataId && t === this.pBr?.RoleSkinId || (this.pBr.SetRoleDataId(e, t), this
                .LoadFinishCallBack = i, this.LoadModel(o))
        }
        LoadModelByRoleConfigId(e, t, o = !1, i) {
            e !== this.pBr.RoleConfigId && (this.pBr.SetRoleConfigId(e, t), this.LoadFinishCallBack = i, this
                .LoadModel(o))
        }
        GetAnimClassPath() {
            return (this.pBr.RoleSkinId <= 0 ? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.pBr
                        .RoleConfigId) : ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(this.pBr
                        .RoleSkinId)
                    .GetRoleSkinConfig())
                .UiScenePerformanceABP
        }
        GetStandAnimPath() {
            var e = ConfigManager_1.ConfigManager.MotionConfig.GetPerformanceMotionConfigByPosition(this.pBr
                .RoleSkinId, this.VQC.Position);
            return e ? e.AniMontage : ""
        }
        LoadModel(l, e, h = 0) {
            1 === this.UiModelDataComponent?.GetModelLoadState() && (this.CancelLoad(), Log_1.Log.CheckWarn()) &&
                Log_1.Log.Warn("Character", 43, "取消上一个模型加载"), this.UiModelDataComponent?.ClearLoadingVisible(), l &&
                this.UiModelDataComponent?.SetVisible(!1), this.UiModelDataComponent?.SetModelLoadState(1);
            const d = this.GetMainMeshPath(),
                M = this.GetChildMeshPathList();
            var t = this.GetDecorationMeshPathList();
            const U = this.GetStandAnimPath();
            var o = [];
            d && !StringUtils_1.StringUtils.IsEmpty(d) && o.push(d), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(
                    o, M), UiModelUtil_1.UiModelUtil.CheckPathListAndAdd(o, e), UiModelUtil_1.UiModelUtil
                .CheckPathListAndAdd(o, t), U && !StringUtils_1.StringUtils.IsEmpty(U) && o.push(U), this
                .LoadHandleId = UiModelResourcesManager_1.UiModelResourcesManager.LoadUiModelResources(o, (e,
                t) => {
                    this.DestroyLoadMesh(), this.ResourceLoadCache = t;
                    var o = UE.NewArray(UE.SkeletalMesh),
                        t = this.GetLoadedResource(d);
                    o.Add(t);
                    let i = void 0;
                    if (M) {
                        i = [];
                        for (const n of M) {
                            var r = this.GetLoadedResource(n);
                            i.push(r), o.Add(r)
                        }
                    }
                    var s = this.GetModelDecorationArray(),
                        s = this.GetModelMeshDecorationList(s);
                    for (const a of s) o.Add(a.SkeletalMesh);
                    this.UiModelActorComponent?.ChangeMesh(t, void 0, i, s, h), this.UiModelActorComponent
                        ?.ChangeRoleMainMeshAnimation(this.GetLoadedResource(U)), l ? ((t =
                                new MeshStreamTaskContext_1.MeshStreamTaskContext)
                            .SkeletalMeshes = o, t.OnTaskFinish = () => {
                                this.FinishLoad();
                                var e = this.UiModelDataComponent?.GetLoadingVisible() ?? !0;
                                this.UiModelDataComponent?.SetVisible(e), this.UiModelDataComponent
                                    ?.ClearLoadingVisible()
                            }, this.MeshStreamTaskId = ControllerHolder_1.ControllerHolder.MeshStreamController
                            .AddMeshStreamTask(t)) : (this.FinishLoad(), this.MeshArray.Empty())
                })
        }
    };
UiFormationRoleLoadComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(16)],
    UiFormationRoleLoadComponent), exports.UiFormationRoleLoadComponent = UiFormationRoleLoadComponent;
//# sourceMappingURL=UiFormationRoleLoadComponent.js.map
