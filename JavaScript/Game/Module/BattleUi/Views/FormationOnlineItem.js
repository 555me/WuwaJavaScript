"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationOnlineItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class FormationOnlineItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.fht = void 0, this.pht = void 0, this.RA0 = void 0, this.vht = !1, this.Mht = !1, this
            .Eht = !1, this.Sht = void 0, this.CreateThenShowByResourceIdAsync("UiItem_FigthRoleHeadOnline", t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.Sht = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(1)), this.yht()
    }
    OnBeforeDestroy() {
        this.Sht.Clear(), this.Sht = void 0
    }
    SetNameText(t) {
        this.InAsyncLoading() ? this.fht = t : (this.fht = t, this.Erh(t))
    }
    async Erh(t) {
        var i = this.GetText(3);
        return StringUtils_1.StringUtils.IsEmpty(t) ? i.SetUIActive(!1) : (i.SetUIActive(!0), i.SetText(t)),
            Promise.resolve()
    }
    SetOnlineNumber(t) {
        var i;
        this.InAsyncLoading() ? this.pht = t : (i = this.GetTexture(2), t < 0 ? i.SetUIActive(!1) : (i
            .SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                `FormationOnline${t}PIcon`), this.SetTextureByPath(t, i)))
    }
    SetIsGrayByOtherControl(t) {
        var i;
        this.InAsyncLoading() ? this.vht = t : ((i = this.GetTexture(2))
            .SetChangeColor(t, i.changeColor), (i = this.GetText(3))
            .SetChangeColor(t, i.changeColor))
    }
    SetNetWeak(t) {
        this.InAsyncLoading() ? this.Mht = t : this.GetItem(0)
            .SetUIActive(t)
    }
    RefreshThirdPartyItem(t) {
        this.InAsyncLoading() ? this.RA0 = t : (this.RA0 = t, this.LA0(t), this.sPa(t), this.fht && this.Erh(
            this.fht))
    }
    sPa(t) {
        ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId() ? (t = "" !== t, this
                .GetItem(5)
                ?.SetUIActive(!t)) : this.GetItem(5)
            ?.SetUIActive(!1)
    }
    async LA0(t) {
        ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId() ? (t = "" !== t, this
                .GetTexture(4)
                ?.SetUIActive(t), t = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetThirdPartyLogoTexturePath("36"), this.SetTextureByPath(t, this.GetTexture(4)), await Promise
                .resolve()) : this.GetTexture(4)
            ?.SetUIActive(!1)
    }
    SetNetDisconnect(t) {
        this.InAsyncLoading() ? this.Eht = t : this.Iht(t)
    }
    Iht(t) {
        this.GetItem(1)
            .SetUIActive(t), this.Sht.StopCurrentSequence(), t && this.Sht.PlayLevelSequenceByName("AutoLoop")
    }
    yht() {
        void 0 !== this.fht && (this.SetNameText(this.fht), this.fht = void 0), this.pht && (this
                .SetOnlineNumber(this.pht), this.pht = void 0), void 0 !== this.RA0 && (this
                .RefreshThirdPartyItem(this.RA0), this.RA0 = void 0), this.GetItem(0)
            .SetUIActive(this.Mht), this.Iht(this.Eht), this.SetIsGrayByOtherControl(this.vht)
    }
}
exports.FormationOnlineItem = FormationOnlineItem;
//# sourceMappingURL=FormationOnlineItem.js.map
