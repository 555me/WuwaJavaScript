"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomSelectItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    PhantomAttrItem_1 = require("./PhantomAttrItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class PhantomSelectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t = !0) {
        super(), this.RogueGainEntry = void 0, this.PhantomAttrLayout = void 0, this.Jf0 = void 0, this
            .IsRaycastTarget = !0, this.NewUnlockAttrSet = new Set, this.CanToggleStateChange = void 0, this
            .SPe = void 0, this.vho = void 0, this.Mho = t => {
                this.vho?.(this.RogueGainEntry.ConfigId)
            }, this.Eho = () => {
                return new PhantomAttrItem_1.PhantomAttrItem
            }, this.T2C = () => {
                var t;
                return !this.CanToggleStateChange || (t = this.GetExtendToggle(5)
                    .GetToggleState(), this.CanToggleStateChange(1 === t))
            }, this.IsRaycastTarget = t
    }
    Refresh(t, e, i) {
        this.Update(t)
    }
    Update(t) {
        var e = t.RogueGainEntry;
        e.RoguelikeGainDataType === Protocol_1.Aki.Protocol.a8s.hxs && (this.RogueGainEntry = e, this.Jf0 = t
            .RoguelikeInfo, this.RefreshPanel())
    }
    SetToggleStateChangeCallback(t) {
        this.vho = t
    }
    SetToggleUnDetermined() {
        this.GetExtendToggle(5)
            .SetToggleState(2)
    }
    SetToggleStateForce(t) {
        var e = this.GetExtendToggle(5);
        t ? e.SetToggleStateForce(1) : e.SetToggleStateForce(0)
    }
    SetToggleRaycastTarget(t) {
        this.GetExtendToggle(5)
            .RootUIComp.SetBubbleUpToParent(t), this.GetExtendToggle(5)
            .SetSelfInteractive(t)
    }
    IsSelect() {
        return 1 === this.GetExtendToggle(5)
            .GetToggleState()
    }
    GetSubItem() {
        return this.GetGuideUiItem("0")
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UITexture],
            [7, UE.UITexture],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.Mho]
        ]
    }
    OnStart() {
        this.PhantomAttrLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.Eho), this
            .SetToggleRaycastTarget(this.IsRaycastTarget), this.GetExtendToggle(5)
            .CanExecuteChange.Bind(this.T2C), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem)
    }
    OnBeforeDestroy() {
        this.vho = void 0, this.GetExtendToggle(5)
            .CanExecuteChange.Unbind()
    }
    RefreshPanel() {
        this.RogueGainEntry && (this.F7i(), this.Sho())
    }
    F7i() {
        var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(this.RogueGainEntry
            .ConfigId);
        t && (this.GetText(1)
            .ShowTextNew(t.PokemonName), this.SetTextureByPath(t.PokemonIcon, this.GetTexture(0)),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.PokemonSkillDesc), this.GetText(2)
            .SetUIActive(1 === ModelManager_1.ModelManager.RoguelikeModel.GetDescModel()), t =
            ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueQualityConfigByQualityId(t.Quality)) && (
            this.SetTextureByPath(t.PhantomBgA, this.GetTexture(6)), this.SetTextureByPath(t.PhantomBgB,
                this.GetTexture(7)))
    }
    Sho() {
        var t = new UiAsyncTask_1.UiAsyncTask("PhantomSelectItem.RefreshAffixEntryList", async () => {
            if (await this.PhantomAttrLayout.RefreshByDataAsync(this.Zf0()), !(this.NewUnlockAttrSet
                    .size <= 0)) {
                let e = 0;
                this.PhantomAttrLayout.BindLateUpdate(() => {
                    if (0 === e) e++;
                    else {
                        var t = this.GetItem(8),
                            r = this.GetItem(9);
                        const h = this.GetVerticalLayout(3);
                        let e = h.GetSpacing() + h.GetPadding()
                            .Top,
                            i = !1,
                            s = h.GetPadding()
                            .Top;
                        this.PhantomAttrLayout.GetLayoutItemList()
                            .forEach(t => {
                                this.NewUnlockAttrSet.has(t.AffixEntry.Id) && (t
                                        .PlayComplete(), i = !0), i || (e += t
                                        .GetRootItem()
                                        .Height + h.GetSpacing()), s += t.GetRootItem()
                                    .Height + h.GetSpacing()
                            });
                        t = s - t.Height;
                        e = Math.min(e, t), r.SetAnchorOffsetY(e), this.PhantomAttrLayout
                            ?.UnBindLateUpdate()
                    }
                })
            }
        });
        this.RunAsyncTask(t)
    }
    Zf0() {
        const e = this.Jf0;
        return (this.RogueGainEntry.AffixEntryList ?? [])
            .map(t => {
                return {
                    AffixEntry: t,
                    RoguelikeInfo: e
                }
            })
    }
    SetUnlockAttrSet(t) {
        this.NewUnlockAttrSet = t
    }
    PlaySequenceByName(t) {
        this.SPe?.PlayOrReplaySequenceByName(t)
    }
}
exports.PhantomSelectItem = PhantomSelectItem;
//# sourceMappingURL=PhantomSelectItem.js.map
