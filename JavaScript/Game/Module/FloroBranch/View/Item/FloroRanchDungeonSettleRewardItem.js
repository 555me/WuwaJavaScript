"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDungeonSettleRewardItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchDungeonSettleRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.nqe = () => {
            var t, i;
            void 0 !== this.Pe && void 0 !== (t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData()) && (this.Pe.h5n === Protocol_1.Aki.Protocol.$4u.Proto_FloroRanchCard ? (i = t.GetFloroRanchCardData(this.Pe.s5n), UiManager_1.UiManager.OpenView("FloroRanchCommonTipsView", {
                TipType: 3,
                CardData: i
            })) : this.Pe.h5n === Protocol_1.Aki.Protocol.$4u.Proto_FloroRanchToy && (i = t.GetFloroRanchToyData(this.Pe.s5n), UiManager_1.UiManager.OpenView("FloroRanchCommonTipsView", {
                TipType: 2,
                ToyData: i
            })))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [2, UE.UITexture],
            [1, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    Refresh(t) {
        (this.Pe = t).h5n === Protocol_1.Aki.Protocol.$4u.Proto_FloroRanchCard ? this.cHt(t.s5n) : t.h5n === Protocol_1.Aki.Protocol.$4u.Proto_FloroRanchToy ? this.ybu(t.s5n) : this.Twc(t.s5n)
    }
    cHt(t) {
        var i = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        void 0 !== i && (t = (i = i.GetFloroRanchCardData(t)).GetCardQualityData(), this.SetTextureShowUntilLoaded(i.GetIcon(), this.GetTexture(2)), t = t.GetRarityShopItemBg(), this.SetSpriteByPath(t, this.GetSprite(1), !0), this.GetSprite(1).SetUIActive(!0), this.GetButton(0).SetSelfInteractive(!0), this.GetItem(5)?.SetUIActive(i.IsSpecialPhantom), this.GetItem(3)?.SetUIActive(!1))
    }
    ybu(t) {
        var i = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        void 0 !== i && (t = (i = i.GetFloroRanchToyData(t)).GetToyQualityData(), this.SetTextureShowUntilLoaded(i.GetIcon(), this.GetTexture(2)), t = t.GetRarityShopItemBg(), this.SetSpriteByPath(t, this.GetSprite(1), !0), this.GetSprite(1).SetUIActive(!0), this.GetButton(0).SetSelfInteractive(!0), this.GetItem(5)?.SetUIActive(!1), (t = i.GetToyRaceData()) ? (this.GetItem(3)?.SetUIActive(!0), this.SetTextureShowUntilLoaded(t.SmallIcon, this.GetTexture(4))) : this.GetItem(3)?.SetUIActive(!1))
    }
    Twc(t) {
        var i = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        void 0 !== i && (i = i.GetFloroRanchSkillData(t), this.SetTextureShowUntilLoaded(i.Icon, this.GetTexture(2)), this.GetSprite(1).SetUIActive(!1), this.GetButton(0).SetSelfInteractive(!1), this.GetItem(5)?.SetUIActive(!1), this.GetItem(3)?.SetUIActive(!1))
    }
}
exports.FloroRanchDungeonSettleRewardItem = FloroRanchDungeonSettleRewardItem;
//# sourceMappingURL=FloroRanchDungeonSettleRewardItem.js.map