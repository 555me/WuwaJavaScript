"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    PinballDefine_1 = require("../PinballDefine"),
    PinballRankRoleHeadItem_1 = require("./PinballRankRoleHeadItem"),
    TOP_RANK_COUNT = 3;
class PinballRankItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Bsp = void 0, this.a5C = () => {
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
        this.Bsp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.a5C, this.GetItem(8)
            .GetOwner())
    }
    Refresh(i, e, t) {
        i.HasData ? this.ksp(t + 1) : (this.GetTexture(0)
            ?.SetUIActive(!1), this.GetText(1)
            ?.SetUIActive(!1)), this.qsp(i), this.c6C(i)
    }
    ksp(i) {
        var e, t = this.GetTexture(0),
            r = this.GetText(1),
            s = this.GetText(2);
        i <= TOP_RANK_COUNT ? (t?.SetUIActive(!0), r?.SetUIActive(!1), s?.SetUIActive(!1), t && ((e = this.pr0(
            i)) ? this.SetTextureByPath(e, t) : (t.SetUIActive(!1), r?.SetUIActive(!0), r?.SetText(i
            .toString())))) : (t?.SetUIActive(!1), r?.SetUIActive(!0), s?.SetUIActive(!1), r?.SetText(i
            .toString()))
    }
    pr0(i) {
        i = PinballDefine_1.pinballRankTopIconResourceKeys[i];
        if (i) {
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
            if (i) return i
        }
    }
    qsp(i) {
        var e;
        i.HasData ? (this.GetText(3)
            ?.SetUIActive(!0), this.GetText(2)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetText(i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                "Pinball_Level_TowerLevelInfo", i.TowerLevel), e = TimeUtil_1.TimeUtil
            .GetTimeDataFormatWithHour(i.CostTime), this.GetText(5)
            ?.SetText(e)) : (this.GetText(3)
            ?.SetUIActive(!0), this.GetText(2)
            ?.SetUIActive(!0), this.GetText(3)
            ?.SetText(i.Name), this.GetText(4)
            ?.SetText(""), this.GetText(5)
            ?.SetText(""), this.GetTexture(0)
            ?.SetUIActive(!1), this.GetText(1)
            ?.SetUIActive(!1))
    }
    c6C(i) {
        var e = i.Formation;
        e && 0 < e.length ? (this.Bsp?.GetRootUiItem()
            ?.SetUIActive(!0), this.GetText(7)
            ?.SetUIActive(!1), this.Bsp?.RefreshByData(e)) : (this.Bsp?.GetRootUiItem()
            ?.SetUIActive(!1), i.IsMyRank && !i.HasData ? this.GetText(7)
            ?.SetUIActive(!0) : this.GetText(7)
            ?.SetUIActive(!1))
    }
}
exports.PinballRankItem = PinballRankItem;
//# sourceMappingURL=PinballRankItem.js.map
