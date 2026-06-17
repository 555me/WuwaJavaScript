"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LegacyDaDraggableStateApplier = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ItemMaterialControllerActorData_1 = require(
        "../../../Render/Scene/Item/MaterialController/ItemMaterialControllerActorData"),
    ItemMaterialManager_1 = require("../../../Render/Scene/Item/MaterialController/ItemMaterialManager");
class LegacyDaDraggableStateApplier {
    constructor(e) {
        this.Bev = e, this.Xbo = void 0
    }
    Initialize(e) {}
    ApplyState(e, a) {
        3 === a ? this.kev(e) : this.im0()
    }
    Dispose(e) {
        this.im0()
    }
    kev(a) {
        if (this.im0(), a?.IsValid())
            if (this.Bev) {
                var t = ModelManager_1.ModelManager.SplineConstrainedDragModel.GetSelectionMatCacheEntry(this.Bev);
                let e = t?.Asset;
                if (!e?.IsValid()) {
                    if (!(e = ResourceSystem_1.ResourceSystem.Load(this.Bev, ItemMaterialControllerActorData_1
                            .default))
                        ?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                        "[LegacyDaDraggableStateApplier] AddSelectionMaterial sync load failed", [
                            "path", this.Bev
                        ]));
                    t && (t.Asset = e)
                }
                this.Xbo = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(a, e)
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 72,
                "[LegacyDaDraggableStateApplier] AddSelectionMaterial: DraggableActorEffectDa is empty", [
                    "actor", a.GetName()
                ])
    }
    im0() {
        void 0 !== this.Xbo && (ItemMaterialManager_1.ItemMaterialManager.DisableActorData(this.Xbo), this.Xbo =
            void 0)
    }
}
exports.LegacyDaDraggableStateApplier = LegacyDaDraggableStateApplier;
//# sourceMappingURL=LegacyDaDraggableStateApplier.js.map
