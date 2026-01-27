"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeNodeListItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    MotorcycleTechTreeNodeItem_1 = require("./MotorcycleTechTreeNodeItem");
class MotorcycleTechTreeNodeListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Mjf = [], this._cf = void 0, this.Ejf = [], this.OnAfterRefreshOneNode = void 0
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
        this.GetItem(0).SetUIActive(!1), this._cf = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem, this.OnAfterRefreshOneNode?.(this._cf), await this._cf.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetRootItem())
    }
    Refresh(e, t, r) {
        new UiAsyncTask_1.UiAsyncTask("RefreshTopOrBottom", async () => {
            await this.ucf(e)
        }).Run()
    }
    async ucf(e) {
        this.GetItem(1).SetUIActive(0 < e.TopIds.length), this.GetItem(2).SetUIActive(0 < e.BottomIds.length);
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(e.MiddleId),
            r = (this._cf.RefreshNodeData(t), []),
            o = e.TopIds,
            t = this.Mjf.length;
        for (const d of this.Mjf) d.SetUiActive(!1);
        if (o.length > t)
            for (let e = t; e < o.length; e++) {
                var s = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem;
                this.Mjf.push(s), r.push(s.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetItem(3)))
            }
        var i = e.BottomIds,
            t = this.Ejf.length;
        for (const l of this.Ejf) l.SetUiActive(!1);
        if (i.length > t)
            for (let e = t; e < i.length; e++) {
                var c = new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem;
                this.Ejf.push(c), r.push(c.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTechTreeNode", this.GetItem(4)))
            }
        await Promise.all(r);
        for (let e = 0; e < o.length; e++) {
            var h = this.Mjf[e],
                a = o[e],
                a = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(a);
            a && (h.RefreshNodeData(a), h.SetUiActive(!0), this.OnAfterRefreshOneNode?.(h))
        }
        for (let e = 0; e < i.length; e++) {
            var n = this.Ejf[e],
                T = i[e],
                T = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(T);
            T && (n.RefreshNodeData(T), n.SetUiActive(!0), this.OnAfterRefreshOneNode?.(n))
        }
    }
}
exports.MotorcycleTechTreeNodeListItem = MotorcycleTechTreeNodeListItem;
//# sourceMappingURL=MotorcycleTechTreeNodeListItem.js.map