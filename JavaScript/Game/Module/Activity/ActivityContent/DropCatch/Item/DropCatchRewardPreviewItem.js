"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRewardPreviewItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    DropCatchRewardStarItem_1 = require("./DropCatchRewardStarItem"),
    PROGRESS_BAR_NORMAL_HEIGHT = 224,
    PROGRESS_BAR_LAST_HEIGHT = 194;
class DropCatchRewardPreviewItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AQo = 0, this.NTt = () => {}, this.bOe = void 0, this.$be = void 0, this
            .vef = !1, this.rOe = () => {
                var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return t.ShowReceivedCallBack = () => this.vef, t
            }, this.zbe = () => {
                return new DropCatchRewardStarItem_1.DropCatchRewardStarItem
            }, this.jYe = () => {
                this.NTt?.(this.AQo)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIArtText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UISprite]
        ], this.BtnBindInfo = [
            [7, this.jYe]
        ]
    }
    OnStart() {
        var t;
        this.bOe || ((t = this.GetScrollViewWithScrollbar(6)) && (this.bOe = new GenericScrollViewNew_1
            .GenericScrollViewNew(t, this.rOe)), this.$be = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(3), this.zbe))
    }
    Refresh(t, e, r) {
        if (t) {
            this.AQo = t.CfgId;
            var i = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRewardById(this.AQo);
            if (i) {
                this.vef = 2 === t.State;
                var s = 1 === t.State || 2 === t.State,
                    a = this.GetArtText(2),
                    o = (a.SetChangeColor(s, a.changeColor), this.GetSprite(0)),
                    h = (o.SetChangeColor(s, o.changeColor), this.GetSprite(1)),
                    h = (h.SetChangeColor(s, h.changeColor), this.GetButton(7)
                        ?.RootUIComp.SetUIActive(1 === t.State), this.GetSprite(5)
                        ?.SetUIActive(this.vef), this.GetSprite(8)
                        ?.SetUIActive(s), a?.SetText(i.Score.toString()
                            .padStart(5, "0")), 0 < i.DropId ? ConfigManager_1.ConfigManager.RewardConfig
                        .GetDropPackagePreviewItemList(i.DropId) : []),
                    n = (this.bOe?.RefreshByData(h), []);
                for (let t = 0; t < r + 1; t++) n.push(s);
                this.$be?.RefreshByData(n), o?.SetHeight(t.IsLast ? PROGRESS_BAR_LAST_HEIGHT :
                    PROGRESS_BAR_NORMAL_HEIGHT)
            }
        }
    }
    SetClickCallback(t) {
        this.NTt = t
    }
}
exports.DropCatchRewardPreviewItem = DropCatchRewardPreviewItem;
//# sourceMappingURL=DropCatchRewardPreviewItem.js.map
