"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentGridItem = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RoleOrnamentGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnSelected(e) {
        var t;
        e && this.SetSelected(!0, !0), this.Data && (e = this.Data.OrnamentId, (t = ModelManager_1.ModelManager
                    .RoleOrnamentModel)
                .IsOrnamentNewlyAcquired(e) && t.SetOrnamentNewlyAcquired(e, !1), t.IsOrnamentNewlyAdded(e)) &&
            t.SetOrnamentNewlyViewed(e)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, t, r) {
        var l = (this.Data = e)
            .OrnamentId,
            a = e.SkinId,
            e = {
                Type: 5,
                Data: e,
                ItemConfigId: l,
                IsLockVisibleBlack: !ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(l),
                IsOrnamentConflictVisible: !!a && ModelManager_1.ModelManager.RoleOrnamentModel
                    .IsOrnamentConflictOnSkin(l, a, !1)
            };
        this.Apply(e), this.SetSelectVisible(ModelManager_1.ModelManager.RoleOrnamentModel
            .IsSkinWearingOrnament(l, a)), this.SetSelected(t), this.RefreshRedDotVisible()
    }
    RefreshRedDotVisible() {
        var e, t = this.Data;
        t && (t = t.OrnamentId, e = (e = ModelManager_1.ModelManager.RoleOrnamentModel)
            .IsOrnamentNewlyAdded(t) || e.IsOrnamentNewlyAcquired(t), this.SetRedDotVisible(e))
    }
    GetKey(e, t) {
        return e.OrnamentId
    }
}
exports.RoleOrnamentGridItem = RoleOrnamentGridItem;
//# sourceMappingURL=RoleOrnamentGridItem.js.map
