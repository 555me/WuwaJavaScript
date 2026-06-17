"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkItemAutoPilotTrackHandle = void 0;
const MarkAutoPilotTrackComponent_1 = require("../Components/MarkAutoPilotTrackComponent"),
    MarkItemComponentHandle_1 = require("./MarkItemComponentHandle");
class MarkItemAutoPilotTrackHandle extends MarkItemComponentHandle_1.MarkItemComponentHandle {
    async LoadComponentAsync() {
        var t;
        return void 0 === this.ComponentInternal && (t = new MarkAutoPilotTrackComponent_1
                .MarkAutoPilotTrackComponent, this.ComponentInternal = t, await this.ComponentInternal
                .CreateByPoolResourceIdAsync("UiItem_AutocruiseMark", this.Context.MarkComponentContainer)),
            this.ComponentInternal
    }
    GetOrCreateComponent() {
        return void 0 === this.ComponentInternal && this.LoadComponentAsync()
            .then(() => {
                this.ApplyModified()
            }), this.ComponentInternal
    }
    OnSetVisible(t) {
        this.Context.MarkItemEntity.ViewLifeCircle.SetChildViewVisibility(10, t)
    }
    OnApplyModified() {
        var t, e, o = this.Context.MarkItemEntity.ViewLifeCircle;
        o.IsChildViewStateDirty(10) && (t = this.GetOrCreateComponent(), this.IsComponentValid(t)) && (e = o
            .IsChildViewVisible(10), o.SetChildViewVisibleClean(10), t.SetActive(e))
    }
}
exports.MarkItemAutoPilotTrackHandle = MarkItemAutoPilotTrackHandle;
//# sourceMappingURL=MarkItemAutoPilotTrackHandle.js.map
