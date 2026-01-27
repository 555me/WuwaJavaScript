"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaNpcMarkItemSelectHandle = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    MarkSelectComponent_1 = require("../Components/MarkSelectComponent"),
    PhantomArenaNpcMarkSelectComponent_1 = require("../Components/SubComponents/PhantomArenaNpcMarkSelectComponent"),
    MarkItemSelectHandle_1 = require("./MarkItemSelectHandle");
class PhantomArenaNpcMarkItemSelectHandle extends MarkItemSelectHandle_1.MarkItemSelectHandle {
    constructor() {
        super(...arguments), this.PFf = void 0, this.AFf = void 0
    }
    async LoadComponentAsync() {
        return ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkTypeVisible(2, 45) ? (void 0 === this.AFf && (this.AFf = new PhantomArenaNpcMarkSelectComponent_1.PhantomArenaNpcMarkSelectComponent, await this.AFf?.CreateByPoolResourceIdAsync("UiItem_SoundRemnantArenaNpc_Select", this.Context.MarkRootItem)), this.ComponentInternal = this.AFf) : (void 0 === this.PFf && (this.PFf = new MarkSelectComponent_1.MarkSelectComponent, await this.PFf.CreateByPoolResourceIdAsync("UiItem_MarkChoose_Prefab", this.Context.MarkComponentContainer)), this.ComponentInternal = this.PFf), this.ComponentInternal
    }
    GetOrCreateComponent() {
        return ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkTypeVisible(2, 45) ? (void 0 === this.AFf && this.LoadComponentAsync().then(() => {
            this.ApplyModified()
        }), this.ComponentInternal = this.AFf) : (void 0 === this.PFf && this.LoadComponentAsync().then(() => {
            this.ApplyModified()
        }), this.ComponentInternal = this.PFf), this.ComponentInternal
    }
    OnApplyModified() {
        var e, t, n = this.Context.MarkItemEntity.ViewLifeCircle;
        n.IsChildViewStateDirty(5) && (e = this.GetOrCreateComponent(), this.IsComponentValid(e)) && (t = n.IsChildViewVisible(5), n.SetChildViewVisibleClean(5), e.SetActive(t))
    }
}
exports.PhantomArenaNpcMarkItemSelectHandle = PhantomArenaNpcMarkItemSelectHandle;
//# sourceMappingURL=PhantomArenaNpcMarkItemSelectHandle.js.map