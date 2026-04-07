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
        super(...arguments), this.OnClickChapterBack = void 0, this.OnPointerEnterChapterBack = void 0, this.vxc = void 0, this.dQa = [], this.Hea = void 0, this.ctp = void 0, this.ZGl = void 0, this.yfl = () => new PinballMainChapterProgressItem_1.PinballMainChapterProgressItem, this.fkC = () => {
            var e, i;
            this.vxc && 0 !== this.dQa.length && (-1 === (e = this.dtp(this.vxc.ChapterId)) ? (i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Pinball_Main_ChapterTips01"), i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.vxc.UnlockTime, i), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(i)) : 0 === e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Pinball_Main_ChapterTips02") : this.OnClickChapterBack?.(this.vxc, this.dQa))
        }, this.ki1 = () => {
            var e;
            this.vxc && (e = this.vxc.ChapterId, !(e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e)) || StringUtils_1.StringUtils.IsBlank(e.PlanetBg) || StringUtils_1.StringUtils.IsBlank(e.PlanetMaskBg) || this.OnPointerEnterChapterBack?.(e.PlanetBg, e.PlanetMaskBg))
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
            [0, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.fkC]
        ]
    }
    OnStart() {
        this.ZGl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.yfl, this.GetItem(8).GetOwner()), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = this.GetText(6).GetOwner().GetComponentByClass(UE.UIEffectOutline.StaticClass());
        this.ctp = e, this.GetButton(0).OnPointEnterCallBack.Bind(this.ki1)
    }
    OnBeforeDestroy() {
        this.GetButton(0).OnPointEnterCallBack.Unbind()
    }
    dtp(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetChapterLockStatus(e)
    }
    Refresh(e, i = !1) {
        var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e.ChapterId),
            r = this.dtp(e.ChapterId),
            s = -1 === r,
            r = 1 === r,
            a = this.GetTexture(2),
            n = this.GetTexture(3),
            o = this.GetTexture(4),
            h = (a?.SetIsGray(i || !r), n?.SetIsGray(i || !r), o?.SetIsGray(i || !r), this.SetTextureByPath(t.IconBg, a), this.SetTextureByPath(t.IconDecoration, n), this.SetTextureByPath(t.IconArtName, o), this.GetItem(5).SetUIActive(i || !r), []),
            l = ModelManager_1.ModelManager.PinballModel.ActivityData;
        for (const g of t.LevelList) {
            var u = l.GetLevelData(g);
            h.push(u)
        }
        this.ZGl?.RefreshByData(h);
        let _ = "";
        s ? (_ = "???", this.ZGl?.SetActive(!1)) : (_ = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), this.ZGl?.SetActive(!0));
        a = this.GetText(6);
        a.SetText(_), a.outlineColor = UE.Color.FromHex(t.OutlineColor), this.ctp?.SetOutlineColor(UE.Color.FromHex(t.ExOutlineColor)), this.vxc = e, this.dQa = h
    }
    SetProgressActive(e) {
        this.ZGl?.SetActive(e)
    }
    SetGray(e) {
        var i = this.GetTexture(2),
            t = this.GetTexture(3),
            r = this.GetTexture(4);
        i?.SetIsGray(e), t?.SetIsGray(e), r?.SetIsGray(e), this.GetItem(5).SetUIActive(e)
    }
    async PlayUnlockTweenAsync() {
        await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
}
exports.PinballMainChapterItem = PinballMainChapterItem;
//# sourceMappingURL=PinballMainChapterItem.js.map