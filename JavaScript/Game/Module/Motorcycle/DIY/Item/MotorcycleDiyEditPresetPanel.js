"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditPresetPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    MotorcycleDiyDefine_1 = require("../MotorcycleDiyDefine"),
    MotorcycleDiyPresetDecorationItem_1 = require("./MotorcycleDiyPresetDecorationItem"),
    MotorcycleDiyPresetStickerItem_1 = require("./MotorcycleDiyPresetStickerItem");
class MotorcycleDiyEditPresetPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gyf = void 0, this.KEg = void 0, this.a2f = () => {
            var e = new MotorcycleDiyPresetStickerItem_1.MotorcycleDiyPresetStickerItem;
            return e.OnClickToggleBack = this.NQp, e
        }, this.JEg = () => {
            var e = new MotorcycleDiyPresetDecorationItem_1.MotorcycleDiyPresetDecorationItem;
            return e.OnClickToggleBack = this.VQp, e
        }, this.NQp = e => {
            this.HQp("MotorcycleDiyEditStickerTabView", e.Part)
        }, this.VQp = e => {
            this.HQp("MotorcycleDiyEditDecorationTabView", e.Part)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.Gyf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), this
            .a2f), this.KEg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(
                8), this.JEg)
    }
    Refresh(e, t, r, i) {
        let o = !!i && i.FrameId !== e;
        const s = [],
            c = [];
        i && (o = i.FrameId !== e, i.StickerIds.forEach((e, i) => {
            e !== t[i] && s.push(i + 1)
        }), i.DecorateIds.forEach((e, i) => {
            e !== r[i] && c.push(i + 1)
        })), this.gDp(e, o), this._2f(t, s), this.fDp(r, c)
    }
    gDp(e, i) {
        var t;
        0 < e && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e), t = ConfigManager_1
                .ConfigManager.MotorDiyConfig.GetMotorFramePartConfig(), this.SetTextureByPath(t.Icon, this
                    .GetTexture(1)), this.SetTextureByPath(e.ModelIconPath, this.GetTexture(3))), this.GetItem(
                2)
            .SetUIActive(i)
    }
    _2f(i, t) {
        var r = [];
        let o = void 0;
        for (let e = 0; e < i.length; e++) {
            var s = i[e],
                c = (0 < s && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(s)),
                    new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData);
            c.Part = e + 1, c.ItemId = s, c.QualityId = o ? o.QualityId : 0, c.SortIndex = o ? o.SortIndex : 0,
                c.IsSticker = !0, c.HasChange = t.includes(e + 1), r.push(c)
        }
        this.Gyf.RefreshByData(r, () => {
            this.Gyf.GetScrollItemList()
                .forEach(e => {
                    e.SetEnableClick(!0)
                })
        })
    }
    fDp(i, t) {
        var r = [];
        let o = void 0;
        for (let e = 0; e < i.length; e++) {
            var s = i[e],
                c = (0 < s && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(s)),
                    new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData);
            c.Part = e + 1, c.ItemId = s, c.QualityId = o ? o.QualityId : 0, c.SortIndex = o ? o.SortIndex : 0,
                c.IsSticker = !1, c.HasChange = t.includes(e + 1), r.push(c)
        }
        this.KEg.RefreshByData(r, () => {
            this.KEg.GetScrollItemList()
                .forEach(e => {
                    e.SetEnableClick(!0)
                })
        })
    }
    HQp(e, i) {
        UiManager_1.UiManager.GetViewByName("MotorcycleDiyEditRootView")
            ?.SwitchToTabPart(e, i)
    }
}
exports.MotorcycleDiyEditPresetPanel = MotorcycleDiyEditPresetPanel;
//# sourceMappingURL=MotorcycleDiyEditPresetPanel.js.map
