"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterTypeItem = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    TrapDefenseMonsterItem_1 = require("./TrapDefenseMonsterItem");
class TrapDefenseMonsterTypeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0, this.OnSelectMonsterCallBack =
            void 0, this.LayoutMonster = void 0, this.LastSelectMonsterIndex = CommonDefine_1.INVALID_VALUE,
            this.IsFireForBuffClick = !1, this.CreateItemMonster = () => {
                var e = new TrapDefenseMonsterItem_1.TrapDefenseMonsterItem;
                return e.OnSelectMonsterItemCallback = this.jjc, e
            }, this.jjc = e => {
                this.IsFireForBuffClick = !0, this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this
                    .DisplayIndex, !1), this.OnSelectMonsterCallBack?.(e), this.IsFireForBuffClick = !1
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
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
        this.LayoutMonster = new GenericLayout_1.GenericLayout(e, this.CreateItemMonster, t)
    }
    async RefreshAsync(e) {
        this.ItemData = e;
        var t = this.GetSprite(0);
        this.SetSpriteByPath(e.Config.Icon, t, !1), this.GetText(1)
            ?.ShowTextNew(e.Config.Name), this.LastSelectMonsterIndex = this.LayoutMonster
            .GetSelectedGridIndex(), await this.LayoutMonster.RefreshByDataAsync(e.GetMonsterDataList(), !0)
    }
    OnSelected() {
        this.IsFireForBuffClick || this.LayoutMonster.SelectGridProxy(Math.max(this.LastSelectMonsterIndex, 0))
    }
    OnDeselected() {
        this.LayoutMonster.DeselectCurrentGridProxy()
    }
}
exports.TrapDefenseMonsterTypeItem = TrapDefenseMonsterTypeItem;
//# sourceMappingURL=TrapDefenseMonsterTypeItem.js.map
