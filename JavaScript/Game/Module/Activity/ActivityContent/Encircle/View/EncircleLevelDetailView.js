"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncircleLevelDetailView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityRewardList_1 = require("../../UniversalComponents/Content/ActivityRewardList"),
    ActivityEncircleController_1 = require("../ActivityEncircleController"),
    EncirclePlayLevelController_1 = require("../EncirclePlayLevelController"),
    EncircleLevelDetailGridView_1 = require("./EncircleLevelDetailGridView"),
    HELP_ID = 507;
class EncircleLevelDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pDe = void 0, this.lqe = void 0, this.UNe = void 0, this.Pbg = void 0, this
            .Abg = 0, this._Dt = 0, this.jK1 = void 0, this._Vf = void 0, this.nxg = [], this.InitGridItem =
        () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = () => {
                    var e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData(),
                        i = this.jK1[this.Abg];
                    return e.CheckChallengeComplete(i)
                }, e
            }, this.Xqe = () => {
                var e = new EncircleLevelDetailGridView_1.EncircleLevelDetailGridView;
                return this.nxg.push(e), e
            }, this.Lbg = () => {
                ActivityEncircleController_1.ActivityEncircleController.GetEncircleData()
                    .CheckPreChallengeComplete(this.jK1[this.Abg]) ? EncirclePlayLevelController_1
                    .EncirclePlayLevelController.GetInstance()
                    .EnterPlay(this.pDe.GroupId, this.jK1[this.Abg]) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("Encirle_DifficultyLockTips_Text")
            }, this.Vgt = () => {
                UiManager_1.UiManager.CloseView("EncircleLevelDetailView")
            }, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
            }, this.g3e = e => {
                e.has(ActivityEncircleController_1.ActivityEncircleController.ActivityId) && ControllerHolder_1
                    .ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIArtText],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.Lbg]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(6);
        this.UNe = new ActivityRewardList_1.ActivityRewardList, await Promise.all([this.UNe
                .CreateThenShowByActorAsync(e.GetOwner())
            ]), this.UNe.SetTitleByTextId("CollectActivity_reward"), this.UNe.InitGridLayout(this.InitGridItem),
            this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .Vgt), this.lqe.SetHelpCallBack(this.pcr), this.pDe = this.OpenParam;
        var e = ActivityEncircleController_1.ActivityEncircleController.ActivityId;
        this._Dt = this.pDe.GroupId, this.jK1 = ConfigManager_1.ConfigManager.ActivityEncircleConfig
            .GetEncircleChallenges(e, this.pDe.GroupId), this.Pbg = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(2), this.Xqe), this.bqe()
    }
    Dbg() {
        if (this.jK1) {
            var i = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
            if (i)
                for (let e = 0; e < this.jK1.length; e++) {
                    var t = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(this
                        .jK1[e]);
                    (0 === t.PreId || i.CheckChallengeComplete(t.PreId)) && (this.Abg = e)
                }
        }
    }
    OnBeforeShow() {
        this.Dbg(), this.Refresh()
    }
    Refresh(e = !1) {
        this.Pqe(e), this.jqe(), this.vPg(), this.sxg()
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    sxg() {
        for (const i of this.nxg) {
            var e = i.GetChallengeDifficulty();
            e && e === this.Abg && i.SetToggleActive()
        }
    }
    vPg() {
        var e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        if (e)
            for (const i of this.jK1) e?.CheckChallengeNewUnlock(i) && (ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("Encirle_LevelUnlockTips_Text"), e
                .MarkChallengeNewUnlock(i))
    }
    Pqe(e = !1) {
        var i = this.jK1[this.Abg],
            i = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(i);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.LevelTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(5), i.LevelDesc), this.SetSpriteByPath(i.LevelIcon, this.GetSprite(12), !1), this
            .GetArtText(1)
            ?.SetText(10 <= this._Dt ? this._Dt.toString() : "0" + this._Dt.toString()), this.GetItem(9)
            ?.SetUIActive(0 === this.Abg), this.GetItem(10)
            ?.SetUIActive(1 === this.Abg), this.GetItem(11)
            ?.SetUIActive(1 === this.Abg), this.GetItem(12)
            ?.SetUIActive(0 === this.Abg), e && (this._Vf?.StopCurrentSequence(!1, !0), this._Vf
                .PlayLevelSequenceByName(1 === this.Abg ? "Switch" : "Switch02"))
    }
    jqe() {
        var e = this.jK1[this.Abg],
            e = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(e)
            .RewardId,
            e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e);
        this.UNe.RefreshItemLayout(e)
    }
    bqe() {
        this.Pbg.RefreshByData(this.jK1)
    }
    ChangeDifficultyIndex(e) {
        this.Abg = e, this.Refresh(!0)
    }
}
exports.EncircleLevelDetailView = EncircleLevelDetailView;
//# sourceMappingURL=EncircleLevelDetailView.js.map
