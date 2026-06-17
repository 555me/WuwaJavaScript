"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeNewEnemyTabView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    AdvanceNoticeFetterSuitDetailItem_1 = require("./AdvanceNoticeFetterSuitDetailItem"),
    AdvanceNoticeSuitItem_1 = require("./AdvanceNoticeSuitItem"),
    AdvanceNoticeTabViewBase_1 = require("./AdvanceNoticeTabViewBase");
class AdvanceNoticeNewEnemyTabView extends AdvanceNoticeTabViewBase_1.AdvanceNoticeTabViewBase {
    constructor() {
        super(...arguments), this.IFm = void 0, this.TFm = void 0, this.bFm = () => {
            return new AdvanceNoticeSuitItem_1.AdvanceNoticeSuitItem
        }, this.RFm = () => {
            return new AdvanceNoticeFetterSuitDetailItem_1.AdvanceNoticeFetterSuitDetailItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UITexture],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UINiagara],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UILayoutBase],
            [16, UE.UIItem],
            [17, UE.UIText],
            [18, UE.UILayoutBase],
            [19, UE.UIText],
            [20, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    async OnBeforeStartAsync() {
        return this.GetText(19)
            ?.ShowTextNew("Advertising_EnemyTips"), this.IFm = new GenericLayout_1.GenericLayout(this
                .GetLayoutBase(15), this.bFm), this.TFm = new GenericLayout_1.GenericLayout(this.GetLayoutBase(
                18), this.RFm), super.OnBeforeStartAsync()
    }
    RefreshView() {
        var i = this.ViewModel.CurrentSubTabId;
        switch (ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabEnemyById(i)
            .Type) {
            case 1:
                this.RefreshEnemyView();
                break;
            case 2:
                this.RefreshVisionView();
                break;
            case 3:
                this.RefreshFetterView()
        }
        this.GetScrollViewWithScrollbar(20)
            .SetScrollProgress(0)
    }
    RefreshEnemyView() {
        this.GetItem(4)
            .SetUIActive(!1), this.GetTexture(0)
            .SetUIActive(!0);
        var i = this.ViewModel.CurrentSubTabId,
            i = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabEnemyById(i);
        this.SetTextureByPath(i.MainPic, this.GetTexture(0)), this.Bym(i), this.GetItem(12)
            .SetUIActive(!0), this.GetText(11)
            .SetUIActive(!0), this.GetItem(13)
            .SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!0), this.GetLayoutBase(18)
            .RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i
                .EnemyDescription), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                "AdvertisingEnemy_Description"), this.GetText(19)
            ?.SetUIActive(!0)
    }
    RefreshVisionView() {
        this.GetItem(4)
            .SetUIActive(!1), this.GetTexture(0)
            .SetUIActive(!0);
        var i = this.ViewModel.CurrentSubTabId,
            i = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabEnemyById(i),
            t = (this.SetTextureByPath(i.MainPic, this.GetTexture(0)), this.Bym(i), []);
        for (const e of i.VisionFetterIconList) t.push(e);
        this.IFm.RefreshByData(t), this.GetItem(12)
            .SetUIActive(!0), this.GetText(11)
            .SetUIActive(!0), this.GetItem(13)
            .SetUIActive(!0), this.GetItem(16)
            .SetUIActive(!0), this.GetLayoutBase(18)
            .RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i
                .VisionDescription), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14),
                "AdvertisingEnemy_Fetter"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                "AdvertisingEnemy_Skill"), this.GetText(19)
            ?.SetUIActive(!0)
    }
    RefreshFetterView() {
        this.GetItem(4)
            .SetUIActive(!0), this.GetTexture(0)
            .SetUIActive(!1);
        var i, t, e = this.ViewModel.CurrentSubTabId,
            e = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabEnemyById(e),
            s = (this.Bym(e), this.SetSpriteByPath(e.SuitCoreSprite, this.GetSprite(5), !1), this
                .SetSpriteByPath(e.SuitCoreBgSprite, this.GetSprite(6), !1), this.SetTextureByPath(e
                    .SuitOuterBgTexture, this.GetTexture(7)), new UE.LinearColor(UE.Color.FromHex(e
                    .SuitNiagaraColor))),
            s = (this.GetUiNiagara(10)
                .SetNiagaraVarLinearColor("Color", s), e.VisionEffectMap),
            r = [];
        for ([i, t] of s) {
            var h = {
                TitleTextData: {
                    TextKey: "AdvertisingEnemy_FetterTitle",
                    Params: [i]
                },
                DescTextData: {
                    TextKey: t,
                    Params: []
                }
            };
            r.push(h)
        }
        this.TFm.RefreshByData(r), this.GetItem(12)
            .SetUIActive(!1), this.GetText(11)
            .SetUIActive(!1), this.GetLayoutBase(18)
            .RootUIComp.SetUIActive(!0), this.GetText(19)
            ?.SetUIActive(!1)
    }
    Bym(i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(2), i.Title), StringUtils_1.StringUtils.IsEmpty(i.Description) ? this.GetText(3)
            .SetUIActive(!1) : (this.GetText(3)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Description))
    }
}
exports.AdvanceNoticeNewEnemyTabView = AdvanceNoticeNewEnemyTabView;
//# sourceMappingURL=AdvanceNoticeNewEnemyTabView.js.map
