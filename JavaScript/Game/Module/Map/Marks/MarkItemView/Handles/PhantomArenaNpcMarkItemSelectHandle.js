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
        super(...arguments), this.n9f = void 0, this.s9f = void 0
    }
    async LoadComponentAsync() {
        return ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkType(2, 45) ? (void 0 === this.s9f && (this
            .s9f = new PhantomArenaNpcMarkSelectComponent_1.PhantomArenaNpcMarkSelectComponent,
            await this.s9f?.CreateByPoolResourceIdAsync("UiItem_SoundRemnantArenaNpc_Select", this
                .Context.MarkRootItem)), this.ComponentInternal = this.s9f) : (void 0 === this.n9f && (this
            .n9f = new MarkSelectComponent_1.MarkSelectComponent, await this.n9f
            .CreateByPoolResourceIdAsync("UiItem_MarkChoose_Prefab", this.Context
                .MarkComponentContainer)), this.ComponentInternal = this.n9f), this.ComponentInternal
    }
    GetOrCreateComponent() {
        return ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkType(2, 45) ? (void 0 === this.s9f && this
            .LoadComponentAsync()
            .then(() => {
                this.ApplyModified()
            }), this.ComponentInternal = this.s9f) : (void 0 === this.n9f && this.LoadComponentAsync()
            .then(() => {
                this.ApplyModified()
            }), this.ComponentInternal = this.n9f), this.ComponentInternal
    }
    OnApplyModified() {
        var e, t, n = this.Context.MarkItemEntity.ViewLifeCircle;
        n.IsChildViewStateDirty(5) && (e = this.GetOrCreateComponent(), this.IsComponentValid(e)) && (t = n
            .IsChildViewVisible(5), n.SetChildViewVisibleClean(5), e.SetActive(t))
    }
}
exports.PhantomArenaNpcMarkItemSelectHandle = PhantomArenaNpcMarkItemSelectHandle;
//# sourceMappingURL=PhantomArenaNpcMarkItemSelectHandle.js.map
