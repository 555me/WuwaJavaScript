"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentGridItem = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RoleOrnamentGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnSelected(e) {
        e && this.SetSelected(!0, !0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, l, r) {
        var t = (this.Data = e).OrnamentId,
            o = e.SkinId,
            e = {
                Type: 5,
                Data: e,
                ItemConfigId: t,
                IsLockVisibleBlack: !ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(t),
                IsOrnamentConflictVisible: !!o && ModelManager_1.ModelManager.RoleOrnamentModel.IsOrnamentConflictOnSkin(t, o)
            };
        this.Apply(e), this.SetSelectVisible(ModelManager_1.ModelManager.RoleOrnamentModel.IsSkinWearingOrnament(t, o)), this.SetSelected(l)
    }
}
exports.RoleOrnamentGridItem = RoleOrnamentGridItem;
//# sourceMappingURL=RoleOrnamentGridItem.js.map