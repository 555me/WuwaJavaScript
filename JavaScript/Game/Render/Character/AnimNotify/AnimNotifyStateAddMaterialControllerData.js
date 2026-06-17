"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    TsUiSceneRoleActor_1 = require("../../../Module/UiComponent/TsUiSceneRoleActor"),
    UiModelUtil_1 = require("../../../Module/UiModel/UiModelUtil"),
    TsBaseVehicle_1 = require("../../../NewWorld/Vehicle/TsBaseVehicle"),
    TsAnimNotifyUtils_1 = require("../../../Utils/TsAnimNotifyUtils");
class MaterialControllerData {
    constructor() {
        this.HandleId = -1, this.CharRenderingComponent = void 0
    }
}
const materialControllerStateHandleMap = new Map;
class AnimNotifyStateAddMaterialControllerData extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.MaterialAssetData = void 0, this.NeedAnyTag = !1, this.PlayNeedTags = void 0,
            this.TagCheckWithOwner = !1, this.OnlyAddOnTsBaseCharacter = !1, this.OnlyAddOnUiActor = !1
    }
    Constructor() {}
    K2_NotifyBegin(r, e, t) {
        let i = -1;
        if (this.IsAllValid(r, e)) {
            e = r.GetOwner();
            if (e && (!this.OnlyAddOnTsBaseCharacter || e instanceof TsBaseCharacter_1.default) && (!this
                    .OnlyAddOnUiActor || e instanceof UE.TsUiSceneRoleActor_C || e instanceof UE
                    .TsSkeletalObserver_C) && (!(e instanceof UE.TsUiSceneRoleActor_C || e instanceof UE
                    .TsSkeletalObserver_C) || this.UiModelTagsCheck(e))) {
                let t = void 0;
                if (0 <= (i = e instanceof TsBaseCharacter_1.default || e instanceof TsBaseVehicle_1.default ? (
                            (t = e.CharRenderingComponent)
                            .CheckInit() || t.Init(e.RenderType), a = void 0, a = (a = e.GetEntityNoBlueprint()
                                ?.GetComponent(1)
                                ?.GetReplaceEffect(UE.KismetSystemLibrary.GetPathName(this.MaterialAssetData))
                                ) ? ResourceSystem_1.ResourceSystem.Load(a, UE.PD_CharacterControllerData_C) :
                            this.MaterialAssetData, t.AddMaterialControllerDataWithAnimObject(a, r, void 0)) :
                        e instanceof TsUiSceneRoleActor_1.default ? e.Model.CheckGetComponent(5)
                        .AddRenderingMaterialWithAnimObject(this.MaterialAssetData, r) : ((t = e
                            .GetComponentByClass(UE.CharRenderingComponent_C.StaticClass())) || ((t = e
                                .AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, new UE
                                    .Transform, !1))
                            .Init(8), t.SetLogicOwner(e)), t.AddMaterialControllerDataWithAnimObject(this
                            .MaterialAssetData, r, void 0)))) {
                    let e = materialControllerStateHandleMap.get(r);
                    e || (e = new Map, materialControllerStateHandleMap.set(r, e));
                    var a = new MaterialControllerData;
                    return a.HandleId = i, a.CharRenderingComponent = t, e.set(this, a), !0
                }
            }
        }
        return !1
    }
    K2_NotifyEnd(e, t) {
        var r = materialControllerStateHandleMap.get(e);
        if (!r) return !0;
        var i = r.get(this);
        if (!i) return !0;
        r.delete(this), r.size || materialControllerStateHandleMap.delete(e);
        r = e.GetOwner();
        if (r) try {
            return r instanceof TsUiSceneRoleActor_1.default ? r.Model.CheckGetComponent(5)
                .RemoveRenderingMaterialWithEnding(i.HandleId) : i.CharRenderingComponent
                ?.RemoveMaterialControllerDataWithEnding(i.HandleId), !0
        } catch {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderCharacter", 25,
                "AnimNotifyStateAddMaterialControllerData移除材质控制器特效失败", ["Actor", e?.GetOwner()
                    ?.GetName()
                ], ["动画", t?.GetName()], ["handleId", i.HandleId])
        }
        return !1
    }
    IsAllValid(e, t) {
        return UE.KismetSystemLibrary.IsValid(this.MaterialAssetData) ? e && UE.KismetSystemLibrary.IsValid(e) ?
            !!UE.KismetSystemLibrary.IsValid(e.GetOwner()) || (Log_1.Log.CheckError() && Log_1.Log.Error(
                "RenderCharacter", 13, "错误：动画Owner不合法", ["Actor", e?.GetOwner()
                    ?.GetName()
                ], ["动画", t?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter",
                13, "错误：动画Mesh不合法", ["Actor", e?.GetOwner()
                    ?.GetName()
                ], ["动画", t?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter",
                13, "错误：特效DA不合法", ["Actor", e?.GetOwner()
                    ?.GetName()
                ], ["动画", t?.GetName()]), !1)
    }
    GetNotifyName() {
        var e = this.MaterialAssetData.GetName();
        return e && "" !== e ? "材质控制器:" + UE.BlueprintPathsLibrary.GetBaseFilename(e, !0) : "材质控制器"
    }
    UiModelTagsCheck(e) {
        e = UiModelUtil_1.UiModelUtil.GetSelfAndOwnerComponents(e, 7, this.TagCheckWithOwner);
        return 0 === e.length || e.some(e => TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag,
            this.PlayNeedTags, e.ContainsTagById.bind(e)))
    }
}
exports.default = AnimNotifyStateAddMaterialControllerData;
//# sourceMappingURL=AnimNotifyStateAddMaterialControllerData.js.map
