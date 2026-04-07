"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkinOrnamentItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoleOrnamentGridItem_1 = require("./RoleOrnamentGridItem");
class RoleSkinOrnamentItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.qGe = void 0, this.ZBC = void 0, this.I2C = void 0, this.h2C = void 0, this.l2C = void 0, this.IXf = () => {
            var t = new RoleOrnamentGridItem_1.RoleOrnamentGridItem;
            return t.BindOnExtendToggleStateChanged(this.T2C), t.BindOnCanExecuteChange(this.R2C), t
        }, this.T2C = t => {
            t = t.Data;
            this.I2C?.(this.Pe.GetItemId(), t.OrnamentId)
        }, this.R2C = t => {
            return this.h2C?.() !== t.SkinId || this.l2C?.() !== t.OrnamentId
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIMultiTemplateLayout],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.ZBC = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(6), this.IXf, this.GetItem(7).GetOwner())
    }
    Refresh(t, e, i) {
        this.Pe = t, this.L2C(), this.RefreshView(), this.RefreshLayout()
    }
    L2C() {
        var t = this.Pe.GetItemId(),
            e = [];
        for (const i of ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllOrnaments(t, !0)) e.push({
            SkinId: t,
            OrnamentId: i
        });
        this.qGe = e
    }
    RefreshView() {
        var t = this.Pe,
            e = !t.IsLocked(),
            i = t.IsWear(),
            i = (this.GetItem(0).SetUIActive(e), this.GetSprite(1).SetUIActive(i), this.GetItem(2).SetUIActive(!e), this.SetRoleIcon(t.GetRoleSkinConfig().RoleHeadIconCircle, this.GetTexture(3), t.GetRoleId()), this.GetTexture(4).SetUIActive(!i), this.GetText(5));
        i.ShowTextNew(t.GetTitleName()), i.SetChangeColor(!e, i.changeColor)
    }
    RefreshLayout() {
        this.ZBC.RefreshByData(this.qGe, () => {
            this.RefreshGridSelected()
        })
    }
    RefreshGridSelected() {
        if (this.h2C?.() !== this.Pe.GetItemId()) this.ZBC.DeselectCurrentGridProxy();
        else {
            const e = this.l2C?.();
            var t = this.qGe.findIndex(t => t.OrnamentId === e);
            this.ZBC.SelectGridProxy(t, !0)
        }
    }
    RefreshOrnamentItems() {
        this.ZBC.RefreshWithoutDataSync()
    }
    SetClickOrnamentCallback(t) {
        this.I2C = t
    }
    SetGetPreviewSkinIdFunc(t) {
        this.h2C = t
    }
    SetGetPreviewOrnamentIdFunc(t) {
        this.l2C = t
    }
}
exports.RoleSkinOrnamentItem = RoleSkinOrnamentItem;
//# sourceMappingURL=RoleSkinOrnamentItem.js.map