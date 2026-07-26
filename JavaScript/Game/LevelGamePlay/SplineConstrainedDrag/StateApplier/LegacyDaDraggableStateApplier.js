"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LegacyDaDraggableStateApplier = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
ItemMaterialControllerActorData_1 = require("../../../Render/Scene/Item/MaterialController/ItemMaterialControllerActorData");
ItemMaterialManager_1 = require("../../../Render/Scene/Item/MaterialController/ItemMaterialManager");
class LegacyDaDraggableStateApplier
{
    constructor(e)
    {
        this.Etv = e;
        this.Xbo = void 0
    }
    Initialize(e)
    {}
    ApplyState(e, a)
    {
        3 === a ? this.Itv(e) : this.lm0()
    }
    Dispose(e)
    {
        this.lm0()
    }
    Itv(a)
    {
        if (this.lm0(), a?.IsValid())
            if (this.Etv)
            {
                var t = ModelManager_1.ModelManager.SplineConstrainedDragModel.GetSelectionMatCacheEntry(this.Etv);
                let e = t?.Asset;
                if (!e?.IsValid())
                {
                    if (!(e = ResourceSystem_1.ResourceSystem.Load(this.Etv, ItemMaterialControllerActorData_1.default))?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[LegacyDaDraggableStateApplier] AddSelectionMaterial sync load failed", ["path";
this.Etv]));
                    t && (t.Asset = e)
                }
                this.Xbo = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(a, e)
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[LegacyDaDraggableStateApplier] AddSelectionMaterial: DraggableActorEffectDa is empty", ["actor";
a.GetName()])
    }
    lm0()
    {
        void 0 !== this.Xbo && (ItemMaterialManager_1.ItemMaterialManager.DisableActorData(this.Xbo); this.Xbo = void 0)
    }
}
exports.LegacyDaDraggableStateApplier = LegacyDaDraggableStateApplier;
//# sourceMappingURL=LegacyDaDraggableStateApplier.js.map
