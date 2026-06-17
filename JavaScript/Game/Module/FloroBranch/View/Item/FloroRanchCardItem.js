"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCardItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.nY1 = 0, this.hDp = void 0, this.CardType = 0, this.CardData = void 0, this
            .UnlockConditionText = "", this.OverrideTermViewType = 0, this.OnToggleCallBack = void 0, this.yPu =
            void 0, this.SPe = void 0, this.kqe = () => {
                this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex, this.nY1)
            }, this.gke = () => !this.yPu || this.yPu(this.GridIndex)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [6, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UITexture],
            [12, UE.UIText],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UITexture],
            [17, UE.UIItem],
            [18, UE.UITexture],
            [19, UE.UIItem],
            [20, UE.UITexture],
            [21, UE.UITexture],
            [22, UE.UIItem],
            [23, UE.UITexture],
            [24, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke), this.b2u(), this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy() {
        this.R2u()
    }
    SetActivityDataType(t) {
        this.hDp = t
    }
    _Dp() {
        return ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.hDp ?? 0)
    }
    Refresh(t, i, s) {
        this.GetItem(19)
            .SetAlpha(0), this.nY1 = t, 0 === this.CardType ? this.RefreshPhantomCardData() : this
            .RefreshToyCardData(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), this.CardData
        .GetName()), this.GetText(13)
            .SetText(this.CardData.Desc), this.GetText(13)
            .bBestFit = !1;
        var t = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRarity(this.CardData.GetRarity()),
            e = (this.GetTexture(5)
                ?.SetUIActive(!0), this.SetTextureShowUntilLoaded(this.CardData.GetIcon(), this.GetTexture(5)),
                this.SetTextureShowUntilLoaded(this.CardData.GetIcon(), this.GetTexture(18)), this
                .SetTextureShowUntilLoaded(t.GetRarityDetailCardBigBg(), this.GetTexture(1)), this
                .SetTextureShowUntilLoaded(t.GetRarityDetailCardSmallBg(), this.GetTexture(2)), this
                .SetTextureShowUntilLoaded(t.GetSelectTexture(), this.GetTexture(16)), t.IsGoldRarity()),
            e = (this.GetTexture(20)
                ?.SetUIActive(!1), this.GetTexture(21)
                ?.SetUIActive(e || t.IsSpecialRarity()), this.GetTexture(1)
                ?.SetIsGray(!1), this.GetTexture(2)
                ?.SetIsGray(!1), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(3)),
            t = (this.SetTextureShowUntilLoaded(e.GetIcon(), this.GetTexture(11)), this.GetItem(17)
                ?.SetUIActive(!1), this._Dp());
        this.UnlockConditionText = 0 === this.CardType ? t.GetCardConditionText(this.nY1) : t
            .GetToyConditionText(this.nY1), this.W4p()
    }
    RefreshPhantomCardData() {
        var t = this._Dp(),
            i = (this.GetItem(7)
                ?.SetUIActive(!0), this.GetItem(10)
                ?.SetUIActive(!0), this.CardData = ModelManager_1.ModelManager.FloroRanchModel
                .GetFloroRanchCardData(this.nY1), this.GetText(12)
                ?.SetText(this.CardData.GetBasicSalary()
                    .toString()), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(this
                    .CardData.GetRace()));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), i.GetRaceName()), this.SetTextureShowUntilLoaded(i
                .SmallIcon, this.GetTexture(8)), this.GetItem(14)
            ?.SetUIActive(this.CardData.IsSpecialPhantom), this.GetItem(15)
            ?.SetUIActive(t.IsCardHasNewLabel(this.nY1)), this.GetText(6)
            ?.ShowTextNew("Farm_CardType1"), this.GetItem(22)
            ?.SetUIActive(!1)
    }
    RefreshToyCardData() {
        this.CardData = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchToyData(this.nY1), this
            .GetItem(7)
            ?.SetUIActive(!1), this.GetItem(10)
            ?.SetUIActive(!1), this.GetItem(14)
            ?.SetUIActive(!1), this.GetItem(15)
            ?.SetUIActive(!1), this.GetText(6)
            ?.ShowTextNew("Farm_CardType2"), this.GetItem(22)
            ?.SetUIActive(!0);
        var t = this.CardData.GetToyRaceData();
        t ? (this.GetItem(22)
                ?.SetUIActive(!0), this.SetTextureShowUntilLoaded(t.SmallIcon, this.GetTexture(23))) : this
            .GetItem(22)
            ?.SetUIActive(!1)
    }
    HideNewLabel() {
        this.GetItem(15)
            ?.SetUIActive(!1)
    }
    SetLock() {
        this.GetText(3)
            ?.SetText("??"), this.GetText(12)
            ?.SetText("+?"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), this.UnlockConditionText),
            this.GetText(13)
            .bBestFit = !1, this.GetItem(17)
            ?.SetUIActive(!0), this.GetTexture(5)
            ?.SetUIActive(!1), this.W4p()
    }
    W4p() {
        var t = this._Dp(),
            i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            t = t.IsSubDungeonRecommendItem(i, this.nY1, this.CardType),
            i = this.GetSprite(24);
        t ? i?.SetUIActive(!0) : i?.SetUIActive(!1)
    }
    SetInteractive(t) {
        this.GetExtendToggle(0)
            ?.SetSelfInteractive(t)
    }
    SetToggleCallBack(t) {
        this.OnToggleCallBack = t
    }
    SetCanToggleExecuteFunction(t) {
        this.yPu = t
    }
    OnSelected(t) {
        this.SetToggleState(!0)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
    SetToggleState(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(t ? 1 : 0)
    }
    b2u() {
        var t = this.OverrideTermViewType ?? 0,
            t = {
                UiText: this.GetText(13),
                ViewType: t,
                ReportType: 8,
                AttachDirection: 1 === t ? 1 : void 0,
                AttachItem: this.GetRootItem(),
                Group: 3,
                Style: 2
            };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    R2u() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(13))
    }
    PlayAppearAnim() {
        var t = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRarity(this.CardData.GetRarity());
        t.IsGoldRarity() || t.IsSpecialRarity() ? this.SPe.PlayLevelSequenceByName("GoldCard") : this.SPe
            .PlayLevelSequenceByName("Start")
    }
    StopAppearAnim() {
        this.SPe.StopCurrentSequence(), this.GetItem(19)
            .SetAlpha(0)
    }
    SetItemAlpha(t) {
        this.GetItem(19)
            .SetAlpha(t)
    }
}
exports.FloroRanchCardItem = FloroRanchCardItem;
//# sourceMappingURL=FloroRanchCardItem.js.map
