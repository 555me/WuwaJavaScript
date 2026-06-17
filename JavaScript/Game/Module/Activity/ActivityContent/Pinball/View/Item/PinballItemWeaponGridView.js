"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemWeaponGridView = void 0;
const PinballItemGridView_1 = require("./PinballItemGridView");
class PinballItemWeaponGridView extends PinballItemGridView_1.PinballItemGridView {
    OnStart() {
        super.OnStart(), this.GetItemToggle()
            .bLockStateOnSelect = !0
    }
    async RefreshAsync(e, i, s) {
        var t = {
            Type: 0,
            Id: (this.Data = e)
                .Id,
            IncId: e.IncId,
            IsUnavailable: e.GetIsLock() || 0 < e.RoleId,
            RoleId: e.RoleId,
            IsLocked: e.GetIsLock(),
            NeedReduceBtn: e.IsSelected
        };
        await this.Apply(t), this.GetItemToggle()
            ?.SetToggleStateForce(e.IsSelected ? 1 : 0)
    }
    Refresh(e, i, s) {
        this.RefreshAsync(e, i, s)
    }
}
exports.PinballItemWeaponGridView = PinballItemWeaponGridView;
//# sourceMappingURL=PinballItemWeaponGridView.js.map
