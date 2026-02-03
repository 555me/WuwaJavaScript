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
        super(...arguments), this.Fig = [], this.amf = void 0, this.Nig = [], this.OnAfterRefreshOneNode = void 0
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
        this.GetItem(0).SetUIActive(!1), this.amf = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem, await this.amf.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetRootItem())
    }
    Refresh(e, t, r) {
        this.hmf(e)
    }
    async hmf(e) {
        this.GetItem(1).SetUIActive(0 < e.TopIds.length), this.GetItem(2).SetUIActive(0 < e.BottomIds.length);
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(e.MiddleId),
            r = (this.amf && (this.amf.RefreshNodeData(t), this.amf.PlayNodeSequence(), this.OnAfterRefreshOneNode?.(this.amf)), []),
            o = e.TopIds,
            t = this.Fig.length;
        for (const n of this.Fig) n.SetUiActive(!1);
        if (o.length > t)
            for (let e = t; e < o.length; e++) {
                var s = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem;
                this.Fig.push(s), r.push(s.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetItem(3)))
            }
        var i = e.BottomIds,
            t = this.Nig.length;
        for (const M of this.Nig) M.SetUiActive(!1);
        if (i.length > t)
            for (let e = t; e < i.length; e++) {
                var c = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem;
                this.Nig.push(c), r.push(c.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetItem(4)))
            }
        await Promise.all(r);
        for (let e = 0; e < o.length; e++) {
            var h = this.Fig[e],
                a = o[e],
                a = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(a);
            a && (h.RefreshNodeData(a), h.SetUiActive(!0), h.PlayNodeSequence(), this.OnAfterRefreshOneNode?.(h))
        }
        for (let e = 0; e < i.length; e++) {
            var d = this.Nig[e],
                l = i[e],
                l = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(l);
            l && (d.RefreshNodeData(l), d.SetUiActive(!0), d.PlayNodeSequence(), this.OnAfterRefreshOneNode?.(d))
        }
    }
}
exports.MotorcycleTechTreeNodeListItem = MotorcycleTechTreeNodeListItem;
//# sourceMappingURL=MotorcycleTechTreeNodeListItem.js.map