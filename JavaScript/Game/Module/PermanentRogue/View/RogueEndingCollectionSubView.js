"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueResEndingSubView = void 0;
const UE = require("ue"),
    RogueResEndById_1 = require("../../../../Core/Define/ConfigQuery/RogueResEndById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RogueEndingCollectionItem_1 = require("./RogueEndingCollectionItem");
class RogueResEndingSubView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Ps1 = void 0, this.xs1 = 0, this.aF1 = 0, this.Ds1 = [],
            this.Wk1 = new Map, this.Us1 = new Map, this.$pt = void 0, this._5e = () => {
                this.CloseMe()
            }, this.q5c = () => {
                var i = this.Ds1.indexOf(this.xs1);
                0 !== i && (1 === i ? this.GetButton(1)
                    ?.RootUIComp?.SetUIActive(!1) : this.GetButton(1)
                    ?.RootUIComp?.SetUIActive(!0), this.GetButton(2)
                    ?.RootUIComp?.SetUIActive(!0), this.xs1 = this.Ds1[i - 1], this.RefreshEnding(), this
                    .$pt?.IsPlayingSequence("SwitchRight") && this.$pt?.StopCurrentSequence(), this.$pt
                    ?.IsPlayingSequence("SwitchLeft") ? this.$pt?.ReplaySequenceByKey("SwitchLeft") : this
                    .$pt?.PlayLevelSequenceByName("SwitchLeft"))
            }, this.QOe = () => {
                var i = this.Ds1.indexOf(this.xs1);
                i !== this.Ds1.length - 1 && ((i === this.Ds1.length - 2 ? (this.GetButton(2)
                        ?.RootUIComp?.SetUIActive(!1), this.GetButton(1)) : (this.GetButton(1)
                        ?.RootUIComp?.SetUIActive(!0), this.GetButton(2)))
                    ?.RootUIComp?.SetUIActive(!0), this.xs1 = this.Ds1[i + 1], this.RefreshEnding(), this
                    .$pt?.IsPlayingSequence("SwitchLeft") && this.$pt?.StopCurrentSequence(), this.$pt
                    ?.IsPlayingSequence("SwitchRight") ? this.$pt?.ReplaySequenceByKey("SwitchRight") : this
                    .$pt?.PlayLevelSequenceByName("SwitchRight"))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.q5c],
            [2, this.QOe]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpBtnActive(!1), this
            .lqe.SetCloseCallBack(this._5e), this.Ps1 = new RogueEndingCollectionItem_1
            .RogueEndingCollectionItem, await this.Ps1.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())
    }
    OnStart() {
        this.xs1 = this.OpenParam;
        var i = RogueResEndById_1.configRogueResEndById.GetConfig(this.xs1),
            i = (this.aF1 = i.SeasonId, ModelManager_1.ModelManager.ActivityPermanentRogueModel
                .GetEndingListBySeasonId(i.SeasonId));
        for (const t of i) ModelManager_1.ModelManager.ActivityPermanentRogueModel.GetEndingIsUnlock(t) && this
            .Ds1.push(t);
        this.GetText(3)
            ?.SetUIActive(!1), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        var i = this.Ds1.indexOf(this.xs1);
        for (let i = 0; i < this.Ds1.length; i++) {
            var t = this.Ds1[i];
            ModelManager_1.ModelManager.ActivityPermanentRogueModel.GetEndingIsUnlock(t) && !ModelManager_1
                .ModelManager.ActivityPermanentRogueModel.GetCacheEndingOpen(t) && this.Wk1.set(t, i)
        }
        0 === i && this.GetButton(1)
            ?.RootUIComp?.SetUIActive(!1), i === this.Ds1.length - 1 && this.GetButton(2)
            ?.RootUIComp?.SetUIActive(!1), this.RefreshEnding()
    }
    OnBeforeDestroy() {
        this.lqe = void 0, this.Ps1 = void 0, this.$pt = void 0, this.Us1.clear()
    }
    RefreshEnding() {
        var i = ModelManager_1.ModelManager.ActivityPermanentRogueModel.GetEndingIsUnlock(this.xs1),
            t = ModelManager_1.ModelManager.ActivityPermanentRogueModel.GetEndingListBySeasonId(this.aF1),
            t = (this.Us1.get(this.xs1) || (t = {
                    ConfigId: this.xs1,
                    Index: t.indexOf(this.xs1) + 1,
                    IsSubView: !0,
                    IsUnlock: i
                }, this.Us1.set(this.xs1, t)), this.Ps1?.Refresh(this.Us1.get(this.xs1)), RogueResEndById_1
                .configRogueResEndById.GetConfig(this.xs1));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Desc), i && !ModelManager_1.ModelManager
            .ActivityPermanentRogueModel.GetCacheEndingOpen(this.xs1) && ModelManager_1.ModelManager
            .ActivityPermanentRogueModel.SetCacheEndingOpen(this.xs1), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.RogueResEndingSwitch, this.xs1), this.BNe()
    }
    BNe() {
        var i = this.xs1;
        ModelManager_1.ModelManager.ActivityPermanentRogueModel.GetCacheEndingOpen(i) && this.Wk1.has(i) && this
            .Wk1.delete(i);
        let t = !1,
            e = !1;
        var s = this.Ds1.indexOf(i);
        for (const h of this.Wk1) h[1] < s ? t = !0 : h[1] > s && (e = !0);
        this.GetItem(6)
            ?.SetUIActive(t), this.GetItem(7)
            ?.SetUIActive(e)
    }
}
exports.RogueResEndingSubView = RogueResEndingSubView;
//# sourceMappingURL=RogueEndingCollectionSubView.js.map
