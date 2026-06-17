"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeNodeListItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    MotorcycleTechTreeNodeItem_1 = require("./MotorcycleTechTreeNodeItem");
class MotorcycleTechTreeNodeListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Nig = [], this.Mmf = void 0, this.Vig = [], this.OnAfterRefreshOneNode =
            void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetItem(0)
            .SetUIActive(!1), this.Mmf = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem, await this
            .Mmf.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetRootItem())
    }
    Refresh(e, t, r) {
        this.Emf(e)
    }
    async Emf(e) {
        this.GetItem(1)
            .SetUIActive(0 < e.TopIds.length), this.GetItem(2)
            .SetUIActive(0 < e.BottomIds.length);
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(e.MiddleId),
            r = (this.Mmf && (this.Mmf.RefreshNodeData(t), this.Mmf.PlayNodeSequence(), this
                .OnAfterRefreshOneNode?.(this.Mmf)), []),
            o = e.TopIds,
            t = this.Nig.length;
        for (const n of this.Nig) n.SetUiActive(!1);
        if (o.length > t)
            for (let e = t; e < o.length; e++) {
                var s = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem;
                this.Nig.push(s), r.push(s.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this
                    .GetItem(3)))
            }
        var i = e.BottomIds,
            t = this.Vig.length;
        for (const M of this.Vig) M.SetUiActive(!1);
        if (i.length > t)
            for (let e = t; e < i.length; e++) {
                var c = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem;
                this.Vig.push(c), r.push(c.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this
                    .GetItem(4)))
            }
        await Promise.all(r);
        for (let e = 0; e < o.length; e++) {
            var h = this.Nig[e],
                a = o[e],
                a = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(a);
            a && (h.RefreshNodeData(a), h.SetUiActive(!0), h.PlayNodeSequence(), this.OnAfterRefreshOneNode?.(
                h))
        }
        for (let e = 0; e < i.length; e++) {
            var d = this.Vig[e],
                l = i[e],
                l = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(l);
            l && (d.RefreshNodeData(l), d.SetUiActive(!0), d.PlayNodeSequence(), this.OnAfterRefreshOneNode?.(
                d))
        }
    }
}
exports.MotorcycleTechTreeNodeListItem = MotorcycleTechTreeNodeListItem;
//# sourceMappingURL=MotorcycleTechTreeNodeListItem.js.map
