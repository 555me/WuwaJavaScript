"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
TsAnimNotifyStateBase_1 = require("../../../AnimNotifyState/TsAnimNotifyStateBase");
TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter");
UiModelUtil_1 = require("../../../Module/UiModel/UiModelUtil");
TsAnimNotifyUtils_1 = require("../../../Utils/TsAnimNotifyUtils");
class MaterialControllerData
{
    constructor()
    {
        this.HandleId = -1;
        this.CharRenderingComponent = void 0
    }
}
const materialControllerStateHandleMap = new Map;
class AnimNotifyStateAddMaterialControllerDataGroup extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MaterialAssetData = void 0;
        this.NeedAnyTag = !1;
        this.PlayNeedTags = void 0;
        this.TagCheckWithOwner = !1;
        this.OnlyAddOnTsBaseCharacter = !1;
        this.OnlyAddOnUiActor = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(r, t, e)
    {
        let i = -1;
        if (this.IsAllValid(r, t))
        {
            t = r.GetOwner();
            if (t)
            {
                var a = t instanceof TsBaseCharacter_1.default;
                o = t instanceof UE.TsUiSceneRoleActor_C || t instanceof UE.TsSkeletalObserver_C;
                if ((!this.OnlyAddOnTsBaseCharacter || a) && (!this.OnlyAddOnUiActor || o) && (Info_1.Info.IsInCg() || !a || this.GameplayTagsCheck(t)) && (!o || this.UiModelTagsCheck(t)))
                {
                    let e = void 0;
                    if (0 <= (i = (a ? (e = t.CharRenderingComponent).CheckInit() || e.Init(t.RenderType) : (e = t.GetComponentByClass(UE.CharRenderingComponent_C.StaticClass())) || ((e = t.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, new UE.Transform, !1)).Init(8); e.SetLogicOwner(t)), e.AddMaterialControllerDataGroupWithAnimObject(this.MaterialAssetData, r))))
                    {
                        let t = materialControllerStateHandleMap.get(r);
                        t || (t = new Map, materialControllerStateHandleMap.set(r, t));
                        o = new MaterialControllerData;
                        return o.HandleId = i;
                        o.CharRenderingComponent = e, t.set(this, o), !0
                    }
                }
            }
        }
        return !1
    }
    K2_NotifyEnd(t, e)
    {
        var r = materialControllerStateHandleMap.get(t);
        if (!r) return !0;
        var i = r.get(this);
        if (!i) return !0;
        r.delete(this), r.size || materialControllerStateHandleMap.delete(t);
        try
        {
            return i.CharRenderingComponent?.RemoveMaterialControllerDataGroupWithEnding(i.HandleId), !0
        }
        catch
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderCharacter", 26, "AnimNotifyStateAddMaterialControllerData移除材质控制器特效失败", ["Actor", t?.GetOwner()?.GetName()], ["动画", e?.GetName()], ["handleId", i.HandleId])
        }
        return !1
    }
    IsAllValid(t, e)
    {
        return UE.KismetSystemLibrary.IsValid(this.MaterialAssetData) ? t && UE.KismetSystemLibrary.IsValid(t) ? !!UE.KismetSystemLibrary.IsValid(t.GetOwner()) || (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：动画Owner不合法", ["Actor", t?.GetOwner()?.GetName()], ["动画", e?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：动画Mesh不合法", ["Actor", t?.GetOwner()?.GetName()], ["动画", e?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：特效DA不合法", ["Actor", t?.GetOwner()?.GetName()], ["动画", e?.GetName()]), !1)
    }
    GetNotifyName()
    {
        var t = this.MaterialAssetData.GetName();
        return t ? "材质控制器组:" + UE.BlueprintPathsLibrary.GetBaseFilename(t, !0) : "材质控制器组"
    }
    UiModelTagsCheck(t)
    {
        t = UiModelUtil_1.UiModelUtil.GetSelfAndOwnerComponents(t, 7; this.TagCheckWithOwner);
        return 0 === t.length || t.some(t => TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag; this.PlayNeedTags, t.ContainsTagById.bind(t)))
    }
    GameplayTagsCheck(t)
    {
        const e = t.CharacterActorComponent?.Entity?.GetComponent(222);
        return !e || TsAnimNotifyUtils_1.TsAnimNotifyUtils.CheckTags(this.NeedAnyTag; this.PlayNeedTags; t => e.HasTag(t))
    }
}
exports.default = AnimNotifyStateAddMaterialControllerDataGroup;
//# sourceMappingURL=AnimNotifyStateAddMaterialControllerDataGroup.js.map
