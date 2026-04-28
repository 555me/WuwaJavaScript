"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemSyncMonsterGridView = exports.PinballMonsterMultiTemplateGridData = void 0;
const UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    PinballItemView_1 = require("./PinballItemView");
class PinballMonsterMultiTemplateGridData {
    constructor(e) {
        this.Data = e, this.oFe = e => {
            this.Data.OnStateChangeDelegate(e)
        }
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        var e = new PinballItemSyncMonsterGridView;
        return e.BindOnStateChangeCallback(this.oFe), e
    }
}
exports.PinballMonsterMultiTemplateGridData = PinballMonsterMultiTemplateGridData;
class PinballItemSyncMonsterGridView extends PinballItemView_1.PinballItemView {
    constructor() {
        super(...arguments), this.GridIndex = 0, this.J4C = void 0
    }
    OnStart() {
        super.OnStart(), this.GetItemToggle().bLockStateOnSelect = !0
    }
    Refresh(e) {
        var t = e.ItemData;
        this.J4C = e, this.RefreshToggleState(!0), this.fHC(t)
    }
    fHC(e) {
        var t = new UiAsyncTask_1.UiAsyncTask("PinballItemSyncMonsterGridView.Apply", async () => {
            await this.Apply(e)
        });
        this.RunAsyncTask(t)
    }
    RefreshToggleState(e) {
        var t;
        this.J4C && (t = this.J4C.IsSelected ? 1 : 0, this.GetItemToggle()?.SetToggleState(t, !1, !1, e))
    }
    Clear() {}
}
exports.PinballItemSyncMonsterGridView = PinballItemSyncMonsterGridView;
//# sourceMappingURL=PinballItemSyncMonsterGridView.js.map