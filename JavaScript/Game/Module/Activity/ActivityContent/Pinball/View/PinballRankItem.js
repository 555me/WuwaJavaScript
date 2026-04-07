"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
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
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    OnStart() {
        this.HJC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.bqC, this.GetItem(8).GetOwner())
    }
    Refresh(t, i, e) {
        this.jJC(e + 1), this.$JC(t), this.kNC(t)
    }
    jJC(t) {
        var i = this.GetTexture(0),
            e = this.GetText(1),
            s = this.GetText(2);
        t <= 3 ? (i?.SetUIActive(!0), e?.SetUIActive(!1), s?.SetUIActive(!1), i && this.SetTextureByPath(`/Game/Aki/UI/UIResources/UIActivity/Image/Activity33/CatapultStory/RankList/T_RankListNo${t}.T_RankListNo` + t, i)) : (i?.SetUIActive(!1), e?.SetUIActive(!0), s?.SetUIActive(!1), e?.SetText(t.toString()))
    }
    $JC(t) {
        t.HasData ? (this.GetText(3)?.SetUIActive(!0), this.GetText(2)?.SetUIActive(!1), this.GetText(3)?.SetText(t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Pinball_Level_EndlessFloor", t.TowerLevel), t = Math.floor(t.CostTime / 1e3), t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(t * TimeUtil_1.TimeUtil.Millisecond), this.GetText(5)?.SetText(t)) : (this.GetText(3)?.SetUIActive(!1), this.GetText(2)?.SetUIActive(!0), this.GetText(4)?.SetText(""), this.GetText(5)?.SetText(""))
    }
    kNC(t) {
        t = t.Formation;
        t && 0 !== t.length ? (this.HJC?.GetRootUiItem()?.SetUIActive(!0), this.HJC?.RefreshByData(t)) : this.HJC?.GetRootUiItem()?.SetUIActive(!1)
    }
}
exports.PinballRankItem = PinballRankItem;
//# sourceMappingURL=PinballRankItem.js.map