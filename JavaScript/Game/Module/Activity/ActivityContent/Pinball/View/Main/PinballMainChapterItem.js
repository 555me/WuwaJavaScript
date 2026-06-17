"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMainChapterItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    PinballMainChapterProgressItem_1 = require("./PinballMainChapterProgressItem");
class PinballMainChapterItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickChapterBack = void 0, this.OnPointerEnterChapterBack = void 0, this
            .vxc = void 0, this.dQa = [], this.Hea = void 0, this.qvp = void 0, this.ZGl = void 0, this.yfl =
        () => new PinballMainChapterProgressItem_1.PinballMainChapterProgressItem, this.kNC = () => {
                var e, t;
                this.vxc && 0 !== this.dQa.length && (-1 === (t = this.smp(this.vxc.ChapterId)) ? (e =
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Pinball_Main_ChapterTips01"),
                    e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.vxc.UnlockTime,
                        e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(
                        e)) : 0 === t ? (e = ConfigManager_1.ConfigManager.PinballConfig
                    .GetPinballChapterConfigById(this.vxc.PreChapterId), t = MultiTextLang_1
                    .configMultiTextLang.GetLocalTextNew(e.Name), ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("Pinball_Level_UnlockInfo", t)) : (this
                    .SetRedDotVisible(!1), this.OnClickChapterBack?.(this.vxc, this.dQa)))
            }, this.ki1 = () => {
                var e, t;
                this.vxc && (e = this.vxc.ChapterId, !(t = ConfigManager_1.ConfigManager.PinballConfig
                        .GetPinballChapterConfigById(e)) || StringUtils_1.StringUtils.IsBlank(t.PlanetBg) ||
                    StringUtils_1.StringUtils.IsBlank(t.PlanetMaskBg) || this.OnPointerEnterChapterBack?.(t
                        .PlanetBg, t.PlanetMaskBg, e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem],
            [0, UE.UIButtonComponent],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kNC]
        ]
    }
    OnStart() {
        this.ZGl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.yfl, this.GetItem(8)
            .GetOwner()), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = this.GetText(6)
            .GetOwner()
            .GetComponentByClass(UE.UIEffectOutline.StaticClass());
        this.qvp = e, this.GetButton(0)
            .OnPointEnterCallBack.Bind(this.ki1)
    }
    OnBeforeDestroy() {
        this.GetButton(0)
            .OnPointEnterCallBack.Unbind()
    }
    GetChapterButtonUiItem() {
        var e = this.GetButton(0);
        if (e) return e.GetOwner()
            ?.GetUIItem()
    }
    smp(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetChapterLockStatus(e)
    }
    Refresh(e, t = !1) {
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e.ChapterId),
            r = this.smp(e.ChapterId),
            s = -1 === r,
            r = 1 === r,
            a = this.GetTexture(2),
            n = this.GetTexture(3),
            o = this.GetTexture(4),
            h = (a?.SetIsGray(t || !r), n?.SetIsGray(t || !r), o?.SetIsGray(t || !r), this.SetTextureByPath(i
                    .IconBg, a), this.SetTextureByPath(i.IconDecoration, n), this.SetTextureByPath(i
                    .IconArtName, o), this.GetItem(5)
                .SetUIActive(t || !r), []),
            l = ModelManager_1.ModelManager.PinballModel.ActivityData;
        for (const g of i.LevelList) {
            var u = l.GetLevelData(g);
            h.push(u)
        }
        this.SetRedDotVisible(l.HasNewChapterRedDot(e.ChapterId)), this.ZGl?.RefreshByData(h);
        let _ = "";
        s ? (_ = "???", this.ZGl?.SetActive(!1)) : (_ = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i
            .Name), this.ZGl?.SetActive(!0));
        a = this.GetText(6);
        a.SetText(_), a.outlineColor = UE.Color.FromHex(i.OutlineColor), this.qvp?.SetOutlineColor(UE.Color
            .FromHex(i.ExOutlineColor)), this.vxc = e, this.dQa = h
    }
    SetProgressActive(e) {
        this.ZGl?.SetActive(e)
    }
    SetRedDotVisible(e) {
        this.GetItem(9)
            ?.SetUIActive(e)
    }
    SetGray(e) {
        var t = this.GetTexture(2),
            i = this.GetTexture(3),
            r = this.GetTexture(4);
        t?.SetIsGray(e), i?.SetIsGray(e), r?.SetIsGray(e), this.GetItem(5)
            .SetUIActive(e)
    }
    async PlayUnlockTweenAsync() {
        await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
}
exports.PinballMainChapterItem = PinballMainChapterItem;
//# sourceMappingURL=PinballMainChapterItem.js.map
