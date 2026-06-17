"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksRoleStateItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LoadAsyncPromise_1 = require("../../../../UiComponent/LoadAsyncPromise"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    DrinksRoleRequireItem_1 = require("./DrinksRoleRequireItem");
class DrinksRoleStateItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Tweener = void 0, this.Delegate = void 0, this.Layout = void 0, this
            .LevelSequence = void 0, this.CurLikeness = 0, this.EndLikeness = 0, this.CurLikenessState = 1, this
            .MaxScore = 0, this.Curve = void 0, this.LXf = () => new DrinksRoleRequireItem_1
            .DrinksRoleRequireItem, this.cEo = i => {
                this.RefreshLikeTxt(i, !1), this.GetItem(10)
                    ?.SetUIActive(i >= this.MaxScore), 0 <= i ? (this.GetSprite(6)
                        ?.SetFillAmount(0), this.GetSprite(7)
                        ?.SetFillAmount(i / this.MaxScore)) : (this.GetSprite(6)
                        ?.SetFillAmount(-i / this.MaxScore), this.GetSprite(7)
                        ?.SetFillAmount(0)), this.CurLikeness = i
            }, this.Mmu = () => {
                this.CurLikeness = this.EndLikeness, this.Tweener && (this.Tweener = void 0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("DrinksCurve"),
            i = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.CurveFloat);
        this.Curve = await i.Promise
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(4)), this.Layout =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.LXf), this.GetSprite(6)
            ?.SetFillAmount(0), this.GetSprite(7)
            ?.SetFillAmount(0);
        var i = ModelManager_1.ModelManager.DrinksModel.GetRoleId();
        this.SetRoleIcon("", this.GetTexture(0), i), this.MaxScore = ModelManager_1.ModelManager.DrinksModel
            .GetLikenessMax(), this.InitCurState(), this.Delegate = (0, puerts_1.toManualReleaseDelegate)(this
                .cEo)
    }
    OnBeforeDestroy() {
        this.Delegate && ((0, puerts_1.releaseManualReleaseDelegate)(this.cEo), this.Delegate = void 0)
    }
    RefreshCurState() {
        var [i, e] = ModelManager_1.ModelManager.DrinksModel.GetRoleState();
        this.Layout?.RefreshByData(e), i !== this.EndLikeness && (this.EndLikeness = i, this.Tweener && (this
            .Tweener.Kill(), this.Tweener = void 0), this.Tweener = UE.LTweenBPLibrary.FloatTo(
            GlobalData_1.GlobalData.World, this.Delegate, this.CurLikeness, i, .5), this.Tweener) && (this
            .Tweener.OnCompleteCallBack.Bind(this.Mmu), this.Tweener.SetCurveFloat(this.Curve))
    }
    InitCurState() {
        var [, i] = ModelManager_1.ModelManager.DrinksModel.GetRoleState();
        this.Layout?.RefreshByData(i), this.EndLikeness = 0, this.RefreshLikeTxt(0, !0), this.GetSprite(6)
            ?.SetFillAmount(0), this.GetSprite(7)
            ?.SetFillAmount(0)
    }
    RefreshLikeTxt(e, t) {
        let s = 1;
        if ((s = e < 0 ? 0 : 0 === e ? 1 : e >= this.MaxScore ? 3 : 2) !== this.CurLikenessState || t) {
            this.CurLikenessState = s;
            let i = "";
            t = e < 0 ? 1 : .5, t = (this.GetTexture(8)
                    ?.SetAlpha(t), 0 < e ? 1 : .5), t = (this.GetTexture(9)
                    ?.SetAlpha(t), this.GetItem(10)
                    ?.SetUIActive(e >= this.MaxScore), e >= this.MaxScore ? "T_TiaoJiuIconLikeLevel03" :
                    "T_TiaoJiuIconLikeLevel02"), t = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath(t);
            this.SetTextureByPath(t, this.GetTexture(9)), i = e < 0 ? "DRINKS_Drinklist_likeStr_Dislike" : 0 ===
                e ? "DRINKS_Drinklist_likeStr_Justlike" : e < this.MaxScore ? "DRINKS_Drinklist_likeStr_like" :
                "DRINKS_Drinklist_likeStr_Perferlike", e >= this.MaxScore ? this.LevelSequence
                ?.PlayLevelSequenceByName("Max") : this.LevelSequence?.IsPlayingSequence("Max") && this
                .LevelSequence?.StopPlayingSequence(!1, !0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    5), i)
        }
    }
}
exports.DrinksRoleStateItem = DrinksRoleStateItem;
//# sourceMappingURL=DrinksRoleStateItem.js.map
