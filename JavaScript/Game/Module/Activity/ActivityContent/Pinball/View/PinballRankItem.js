"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    PinballRankRoleHeadItem_1 = require("./PinballRankRoleHeadItem");
class PinballRankItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.HJC = void 0, this.bqC = () => {
            return new PinballRankRoleHeadItem_1.PinballRankRoleHeadItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIText],
            [8, UE.UIItem]
        ]
    }
    OnStart() {
        this.HJC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.bqC, this.GetItem(8).GetOwner())
    }
    Refresh(t, i, e) {
        t.HasData ? this.jJC(e + 1) : (this.GetTexture(0)?.SetUIActive(!1), this.GetText(1)?.SetUIActive(!1)), this.$JC(t), this.kNC(t)
    }
    jJC(t) {
        var i = this.GetTexture(0),
            e = this.GetText(1),
            s = this.GetText(2);
        t <= 3 ? (i?.SetUIActive(!0), e?.SetUIActive(!1), s?.SetUIActive(!1), i && this.SetTextureByPath(`/Game/Aki/UI/UIResources/UIActivity/Image/Activity33/CatapultStory/RankList/T_RankListNo${t}.T_RankListNo` + t, i)) : (i?.SetUIActive(!1), e?.SetUIActive(!0), s?.SetUIActive(!1), e?.SetText(t.toString()))
    }
    $JC(t) {
        var i;
        t.HasData ? (this.GetText(3)?.SetUIActive(!0), this.GetText(2)?.SetUIActive(!1), this.GetText(3)?.SetText(t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Pinball_Level_TowerLevelInfo", t.TowerLevel), i = Math.floor(t.CostTime), i = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(i), this.GetText(5)?.SetText(i)) : (this.GetText(3)?.SetUIActive(!0), this.GetText(2)?.SetUIActive(!0), this.GetText(3)?.SetText(t.Name), this.GetText(4)?.SetText(""), this.GetText(5)?.SetText(""), this.GetTexture(0)?.SetUIActive(!1), this.GetText(1)?.SetUIActive(!1))
    }
    kNC(t) {
        var i = t.Formation;
        i && 0 < i.length ? (this.HJC?.GetRootUiItem()?.SetUIActive(!0), this.GetText(7)?.SetUIActive(!1), this.HJC?.RefreshByData(i)) : (this.HJC?.GetRootUiItem()?.SetUIActive(!1), t.IsMyRank && !t.HasData ? this.GetText(7)?.SetUIActive(!0) : this.GetText(7)?.SetUIActive(!1))
    }
}
exports.PinballRankItem = PinballRankItem;
//# sourceMappingURL=PinballRankItem.js.map