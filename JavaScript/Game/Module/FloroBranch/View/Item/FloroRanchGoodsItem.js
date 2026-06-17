"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchGoodsItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchGoodsItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.NTt = void 0, this.oLu = () => {
            this.NTt?.(this.Data)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.oLu]
        ]
    }
    Refresh(i, t, s) {
        this.Data = i, this.SetTextureByPath(this.Data.GetIcon(), this.GetTexture(2));
        var e = this.Data.GetQualityData(),
            e = (this.SetSpriteByPath(e.GetRarityShopItemBg(), this.GetSprite(3), !0), this.GetItem(11)
                ?.SetUIActive(this.Data.GetIsSpecialPhantom()), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.DiamondData),
            o = (this.SetTextureByPath(e.ConfigData.GetSmallIcon(), this.GetTexture(4)), this.Data.Price),
            e = e.GetAmount() >= o,
            r = this.GetText(5),
            e = (r.SetText(o.toString()), r.SetChangeColor(!e, r.changeColor), this.GetText(6)
                ?.SetUIActive(!1), this.GetItem(7)
                ?.SetUIActive(!1), this.GetItem(9)
                ?.SetUIActive(!1), i.Type === Protocol_1.Aki.Protocol.bou.Proto_ShopToy && (o = i
                    .GetToyRaceData()) && (this.SetTextureByPath(o.SmallIcon, this.GetTexture(10)), this
                    .GetItem(9)
                    ?.SetUIActive(!0)), this.GetItem(8)
                ?.SetUIActive(this.Data.IsSold), ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetCurrentActivityData());
        if (e) {
            r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
            let t;
            i.Type === Protocol_1.Aki.Protocol.bou.Proto_ShopToy ? t = 1 : i.Type === Protocol_1.Aki.Protocol
                .bou.Sdu && (t = 0);
            o = void 0 !== t && e.IsSubDungeonRecommendItem(r, i.Id, t), e = this.GetSprite(12);
            o ? e?.SetUIActive(!0) : e?.SetUIActive(!1)
        }
    }
    BindClickCallback(t) {
        this.NTt = t
    }
    SetSelectState(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t ? 1 : 0, !1)
    }
}
exports.FloroRanchGoodsItem = FloroRanchGoodsItem;
//# sourceMappingURL=FloroRanchGoodsItem.js.map
