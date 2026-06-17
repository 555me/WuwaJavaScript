"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseShopGoodsDetailPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseShopGoodsDetailPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.e0t = void 0, this.xco = () => {}, this._Xc = e => {
            this.RefreshPanel(e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [3, UE.UIItem],
            [2, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.e0t = new ButtonItem_1.ButtonItem, this.e0t.SetFunction(this.xco), e.push(this.e0t
            .CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.AddOnSelectGoodsDelegate(this._Xc)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.RemoveOnSelectGoodsDelegate(this._Xc)
    }
    RefreshPanel(e) {
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name)
    }
}
exports.TrapDefenseShopGoodsDetailPanel = TrapDefenseShopGoodsDetailPanel;
//# sourceMappingURL=TrapDefenseShopGoodsDetailPanel.js.map
