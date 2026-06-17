"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdSumBuffListItem = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    TrapDefenseBdBuffItem_1 = require("./TrapDefenseBdBuffItem");
class TrapDefenseBdSumBuffListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.LayoutBdBuff = void 0, this
            .OnSelectBdBuffItemCallBack = void 0, this.LastSelectBuffIndex = CommonDefine_1.INVALID_VALUE, this
            .IsFireForBuffClick = !1, this.OnIsShowBdBuffLockStateCallback = void 0, this
            .OnIsNewTagStateCallback = void 0, this.OnGetBdBuffConfig = void 0, this.CreateItemBdBuff = () => {
                var e = new TrapDefenseBdBuffItem_1.TrapDefenseBdBuffItem;
                return e.OnSelectBuffItemCallback = this.k9u, e.OnIsShowBdBuffLockStateCallback = this
                    .OnIsShowBdBuffLockStateCallback, e.OnIsNewTagStateCallback = this.OnIsNewTagStateCallback,
                    e.OnGetBdBuffConfig = this.OnGetBdBuffConfig, e
            }, this.k9u = (e, t) => {
                this.IsFireForBuffClick = !0, this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this
                        .DisplayIndex, !1), this.OnSelectBdBuffItemCallBack?.(e, t), this.IsFireForBuffClick = !
                    1
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UILayoutBase],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var e = this.GetLayoutBase(2),
            t = this.GetItem(3)
            ?.GetOwner();
        this.LayoutBdBuff = new GenericLayout_1.GenericLayout(e, this.CreateItemBdBuff, t)
    }
    async RefreshAsync(e) {
        this.ItemData = e, this.SetTextureByPath(e.Config.Icon, this.GetTexture(0)), this.GetText(1)
            ?.ShowTextNew(e.Config.Name), this.LastSelectBuffIndex = this.LayoutBdBuff.GetSelectedGridIndex(),
            await this.LayoutBdBuff.RefreshByDataAsync(e.GetBdBuffShowListForSumView(), !0)
    }
    OnSelected() {
        this.IsFireForBuffClick || this.LayoutBdBuff.SelectGridProxy(Math.max(this.LastSelectBuffIndex, 0))
    }
    OnDeselected() {
        this.LayoutBdBuff.DeselectCurrentGridProxy()
    }
}
exports.TrapDefenseBdSumBuffListItem = TrapDefenseBdSumBuffListItem;
//# sourceMappingURL=TrapDefenseBdSumBuffListItem.js.map
