"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchIncomeItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchIncomeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.yR = void 0, this.Gvr = void 0, this.Nji = () => {
            this.Gvr?.(this.GridIndex, this.yR)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [9, this.Nji]
        ]
    }
    Refresh(t, s, i) {
        this.yR = t.EntityData, this.Og(t.Rank)
    }
    Og(t) {
        this.GetText(0)
            .SetText(t.toString());
        var t = this.yR.CheckGetComponent(0),
            s = t.EntityType,
            i = ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t.Income),
            e = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(1),
            e = (this.SetTextureByPath(e.GetSmallIcon(), this.GetTexture(6)), this.GetText(7)
                .SetText(i), this.GetItem(3)
                .SetUIActive(!t.IsValid), t.Point),
            i = -1 !== e;
        switch (this.GetItem(5)
            .SetUIActive(i), this.GetItem(8)
            .SetUIActive(!i), s) {
            case 1:
                this.cHt();
                break;
            case 0:
                this.vbu();
                break;
            case 2:
                this.ybu()
        }
    }
    cHt() {
        var t = this.yR.CheckGetComponent(1)
            .CardData,
            s = t.GetCardQualityData(),
            s = (this.SetSpriteByPath(s.GetRaritySmallBg(), this.GetSprite(1), !0), this.GetSprite(1)
                .SetUIActive(!0), t.GetIcon()),
            s = (this.SetTextureByPath(s, this.GetTexture(2)), t.GetName());
        this.GetText(4)
            .ShowTextNew(s)
    }
    vbu() {
        var t = this.yR.CheckGetComponent(2)
            .TerrainData;
        this.GetSprite(1)
            .SetUIActive(!1), this.SetTextureByPath(t.Icon, this.GetTexture(2)), this.GetText(4)
            .SetText(t.Name)
    }
    ybu() {
        var t = this.yR.CheckGetComponent(3)
            .ToyData,
            s = t.GetToyQualityData(),
            s = (this.SetSpriteByPath(s.GetRaritySmallBg(), this.GetSprite(1), !0), this.GetSprite(1)
                .SetUIActive(!0), t.GetIcon()),
            s = (this.SetTextureByPath(s, this.GetTexture(2)), t.GetName());
        this.GetText(4)
            .ShowTextNew(s)
    }
    BindClickCallBack(t) {
        this.Gvr = t
    }
    SetSelectState(t) {
        this.GetExtendToggle(9)
            ?.SetToggleState(t ? 1 : 0)
    }
}
exports.FloroRanchIncomeItem = FloroRanchIncomeItem;
//# sourceMappingURL=FloroRanchIncomeItem.js.map
