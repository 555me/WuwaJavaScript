"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRecommendItem = void 0;
const UE = require("ue"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    fallbackTagColor = UE.Color.FromHex("FFFFFF");
class ActivityRecommendItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.HLn = void 0, this.NHe = 0, this.jWt = () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.Wpa = () => {
                this.HLn?.OnClickJump(this.NHe)
            }, this.wV0 = () => {
                this.HLn?.OnClickPreOpen(this.NHe)
            }
    }
    SetViewModel(t) {
        this.HLn = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UISprite],
            [16, UE.UIItem],
            [17, UE.UISprite]
        ], this.BtnBindInfo = [
            [11, this.Wpa],
            [12, this.wV0]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.jWt)
    }
    Refresh(t, i, s) {
        this.NHe = t;
        t = this.HLn?.GetItemDisplayData(t);
        t && this.bV0(t)
    }
    bV0(t) {
        this.GetText(3)
            .SetText(t.Title);
        var i, s = this.GetText(4),
            s = (void 0 === t.SubTitle ? s.SetUIActive(!1) : (s.SetUIActive(!0), LguiUtil_1.LguiUtil
                .SetLocalText(s, t.SubTitle.Key, ...t.SubTitle.Args)), this.Uov(t), this.GetItem(5));
        t.Tag ? (s.SetUIActive(!0), this.SetSpriteByPath(t.Tag.BgSpritePath, this.GetSprite(6), !1), i = this
                .GetSprite(7), t.Tag.IconSpritePath ? (i.SetUIActive(!0), this.SetSpriteByPath(t.Tag
                    .IconSpritePath, i, !1), i.SetColor(t.Tag.IconColor ?? fallbackTagColor)) : i.SetUIActive(!
                    1), i = this.GetText(8), t.Tag.TextLocalize ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Tag
                    .TextLocalize.Key, ...t.Tag.TextLocalize.Args) : i.SetText(t.Tag.Text ?? ""), i.SetColor(t
                    .Tag.IconColor ?? fallbackTagColor)) : s.SetUIActive(!1), 3 === t.Tag?.Style ? this.H3e
            ?.RefreshByData(t.RewardList, () => {
                for (const t of this.H3e.GetLayoutItemList()) t.SetBottomTextVisible(!1)
            }) : this.H3e?.RefreshByData(t.RewardList), this.H3e?.GetRootUiItem()
            ?.SetUIActive(0 < t.RewardList.length), this.GetButton(11)
            .RootUIComp.SetUIActive(t.ShowJumpBtn), this.GetButton(12)
            .RootUIComp.SetUIActive(t.ShowPreOpenBtn), this.GetItem(13)
            .SetUIActive(t.ShowDownMask), this.GetItem(14)
            .SetUIActive(!t.IsMainQuestFinished)
    }
    Uov(t) {
        const i = this.GetSprite(1),
            s = this.GetTexture(2);
        var e = this.GetItem(16);
        if (t.IsBigIcon) i.SetUIActive(!1), s.SetUIActive(!1), t.IconSpritePath ? (e.SetUIActive(!0), this
            .SetSpriteByPath(t.IconSpritePath, this.GetSprite(17), !1)) : e.SetUIActive(!1);
        else switch (e.SetUIActive(!1), t.IconSource) {
            case 0:
                i.SetUIActive(!1), s.SetUIActive(!1);
                break;
            case 1:
                t.IconSpritePath ? (s.SetUIActive(!1), this.SetSpriteByPath(t.IconSpritePath, i, !1, void 0,
                    () => {
                        i.SetUIActive(!0)
                    })) : (i.SetUIActive(!1), s.SetUIActive(!1));
                break;
            case 2:
                t.IconTexturePath ? (i.SetUIActive(!1), this.SetTextureByPath(t.IconTexturePath, s, void 0,
                    () => {
                        s.SetUIActive(!0)
                    })) : (i.SetUIActive(!1), s.SetUIActive(!1))
        }
    }
}
exports.ActivityRecommendItem = ActivityRecommendItem;
//# sourceMappingURL=ActivityRecommendItem.js.map
