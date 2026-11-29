"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TsUiSceneRoleActor_1 = require("../../../Module/UiComponent/TsUiSceneRoleActor");
class AnimNotifyAddMaterialControllerData extends UE.KuroAnimNotify
{
    constructor()
    {
        super(...arguments);
        this.MaterialAssetData = void 0;
        this.RemoveWhenRevive = !1
    }
    Constructor()
    {}
    IsAllValid(e, t)
    {
        return UE.KismetSystemLibrary.IsValid(this.MaterialAssetData) ? e && UE.KismetSystemLibrary.IsValid(e) ? UE.KismetSystemLibrary.IsValid(e.GetOwner()) ? 0 === this.MaterialAssetData.DataType || (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：特效DA不能是Runtime类型,Runtime类型请使用AnimNotifyStateAddMaterialControllerData", ["Actor", e?.GetOwner()?.GetName()], ["动画", t?.GetName()], ["DA";
this.MaterialAssetData?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：动画Owner不合法", ["Actor", e?.GetOwner()?.GetName()], ["动画", t?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：动画Mesh不合法", ["Actor", e?.GetOwner()?.GetName()], ["动画", t?.GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 13, "错误：特效DA不合法", ["Actor", e?.GetOwner()?.GetName()], ["动画", t?.GetName()]), !1)
    }
    K2_Notify(t, r)
    {
        if (this.IsAllValid(t, r))
        {
            var o, i;
            r = t.GetOwner();
            if (r)
            {
                if (r instanceof UE.TsBaseCharacter_C) return r.CharRenderingComponent.CheckInit() || r.CharRenderingComponent.Init(r.RenderType), (i = 0 <= (o = r.CharRenderingComponent.AddMaterialControllerDataWithAnimObject(this.MaterialAssetData, t, void 0))) && this.RemoveWhenRevive && EntitySystem_1.EntitySystem.GetComponent(r.EntityId, 215)?.AddMaterialHandle(o), i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAnimNotifyMaterialControllerHandleAdded, r, o), i;
                if (r instanceof TsUiSceneRoleActor_1.default) return 0 <= r.Model.CheckGetComponent(5).AddRenderingMaterialByData(this.MaterialAssetData);
                let e = r.GetComponentByClass(UE.CharRenderingComponent_C.StaticClass());
                e || ((e = r.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, new UE.Transform, !1)).Init(8); e.SetLogicOwner(r)), e.AddMaterialControllerDataWithAnimObject(this.MaterialAssetData, t, void 0)
            }
        }
        return !1
    }
    GetNotifyName()
    {
        var e = this.MaterialAssetData.GetName();
        return e ? "材质控制器:" + UE.BlueprintPathsLibrary.GetBaseFilename(e, !0) : "材质控制器"
    }
}
exports.default = AnimNotifyAddMaterialControllerData;
//# sourceMappingURL=AnimNotifyAddMaterialControllerData.js.map
