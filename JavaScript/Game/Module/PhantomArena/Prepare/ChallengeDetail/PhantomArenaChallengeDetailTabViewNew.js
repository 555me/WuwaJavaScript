"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaChallengeDetailTabViewNew = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    PhantomArenaController_1 = require("../../PhantomArenaController"),
    PhantomArenaChildViewBase_1 = require("../PhantomArenaChildViewBase"),
    PhantomArenaChallengeDetailDeckItem_1 = require("./PhantomArenaChallengeDetailDeckItem"),
    PhantomArenaRoleOverviewItem_1 = require("./PhantomArenaRoleOverviewItem");
class PhantomArenaChallengeDetailTabViewNew extends PhantomArenaChildViewBase_1.PhantomArenaChildViewBase {
    constructor() {
        super(...arguments), this.y81 = void 0, this.x3_ = void 0, this.S81 = void 0, this.M81 = void 0, this
            .E81 = void 0, this.I81 = void 0, this.uYm = void 0, this.RewardLayout = void 0, this.pct = !1, this
            .rOe = () => {
                return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
            }, this.tWt = () => {
                var e, i, t;
                this.pct || (t = this.ViewModel.GetUsedDeck(), (e = this.ViewModel.SelectedCardRoleId) <= 0 || !
                    t || !t.CanDeckBeUsed() ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId("PhantomBattleGym_Not_Ready") : (i = this.ViewModel.GetChallengeId(),
                        t = t.GetDeckServerId(), this.pct = !0, ControllerHolder_1.ControllerHolder
                        .PhantomArenaBattleController.RequestEnterPhantomArenaBattleAsync(i, e, t)
                        .finally(() => {
                            this.pct = !1
                        })))
            }, this.T81 = () => {
                this.OpenChildView("PhantomArenaRoleSelectTabView")
            }, this.b81 = () => {
                this.ViewModel.SelectedDeckIndex = 0 <= this.ViewModel.UsedDeckIndex ? this.ViewModel
                    .UsedDeckIndex : 0, this.OpenChildView("PhantomArenaDeckOverviewTabView")
            }, this.R81 = () => {
                var e, i = this.E81;
                i && (i = {
                        DeckInfo: i,
                        ShowLocked: !1,
                        ActivityId: this.ActivityId
                    }, e = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this
                        .ActivityId) ? "PhantomArenaDeckDetailViewNew" : "PhantomArenaDeckDetailView",
                    UiManager_1.UiManager.OpenView(e, i))
            }, this.mxl = () => {
                var e, i = this.uYm;
                i && (i = {
                        DeckInfo: i,
                        ShowLocked: !0,
                        ActivityId: this.ActivityId,
                        IsRecommend: !0,
                        SaveRecommendDeckCallback: this.cYm
                    }, e = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this
                        .ActivityId) ? "PhantomArenaDeckDetailViewNew" : "PhantomArenaDeckDetailView",
                    UiManager_1.UiManager.OpenView(e, i))
            }, this.cYm = e => {
                this.ViewModel.SelectedDeckIndex = 0 <= this.ViewModel.UsedDeckIndex ? this.ViewModel
                    .UsedDeckIndex : 0, this.ViewModel.RecommendDeck = e, this.OpenChildView(
                        "PhantomArenaDeckOverviewTabView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIScrollViewWithScrollbarComponent],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIText],
            [13, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [11, this.tWt],
            [13, this.mxl]
        ]
    }
    async OnBeforeStartAsync() {
        this.x3_ = new PhantomArenaRoleOverviewItem_1.PhantomArenaRoleOverviewItem, this.M81 =
            new PhantomArenaChallengeDetailDeckItem_1.PhantomArenaChallengeDetailDeckItem, this.I81 =
            new PhantomArenaChallengeDetailDeckItem_1.PhantomArenaChallengeDetailDeckItem, await Promise.all([
                this.x3_.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.M81.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner()), this.I81.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())
            ]), this.x3_.OnRoleOverviewItemClick = this.T81, this.M81.OnButtonClick = this.b81, this.I81
            .OnButtonClick = this.R81;
        var e, i = this.ViewModel.GetChallengeId(),
            i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(i);
        i.IsReChallenge ? (e = await PhantomArenaController_1.PhantomArenaController.ReChallengeRequestAsync(
            this.ViewModel.GetChallengeId())) && (this.ViewModel.NpcId = e.y1u, this.ViewModel
            .NpcDeckConfigId = e.S1u) : (e = i.NpcGroupId, i = ConfigManager_1.ConfigManager
            .PhantomArenaConfig.GetPhantomBattleNpcList(e)[0], this.ViewModel.NpcId = i.Id, this.ViewModel
            .NpcDeckConfigId = i.CardGroupId[0])
    }
    OnStart() {
        super.OnStart(), this.RewardLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(9), this.rOe, this.GetItem(10)
            .GetOwner())
    }
    OnBeforeShow() {
        this.ViewModel.SetViewTitle?.("PhantomArenaEntranceLevelTabView_Name"), this.ViewModel
            .SetViewHelpBtnActive?.(!1), this.ViewModel.SetViewIcon?.("SP_IconSoundRemnantArena4"), 0 === this
            .ViewModel.SelectedCardRoleId ? (this.ViewModel.TextureCardRoleId = this.ViewModel
                .SelectedCardRoleId, this.ViewModel.HideRoleTexture?.(!0)) : this.ViewModel.RoleTextureActive ?
            this.ViewModel.TextureCardRoleId !== this.ViewModel.SelectedCardRoleId && this.ViewModel
            .ChangeRoleTexture?.(this.ViewModel.SelectedCardRoleId, !0) : (this.ViewModel.ShowRoleTexture?.(!0),
                this.ViewModel.RefreshRoleTexture?.()), this.D7c(), this.B7c(), this.RefreshView()
    }
    RefreshView() {
        var e = this.ViewModel.GetChallengeId(),
            i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.ChallengeName), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(4), i.NpcName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    5), i.NpcTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i.PassConditionDesc),
                this.GetText(6)
                ?.SetText("Lv." + i.NpcLevel), this.SetTextureByPath(i.NpcChallengeIcon, this.GetTexture(3)),
                this.y81 = {
                    CardRoleId: this.ViewModel.SelectedCardRoleId
                }, this.x3_.Refresh(this.y81), this.S81 = this.ViewModel.GetUsedDeck(), this.S81 ? this.M81
                .Refresh(this.S81) : this.M81.Refresh(void 0), this.E81 = ModelManager_1.ModelManager
                .PhantomArenaModel.CreateDeckInfoFromDeckConfigId(this.ViewModel.NpcDeckConfigId), this.E81 ?
                this.I81.Refresh(this.E81) : this.I81.Refresh(void 0), i.RecommendCardGroupId),
            t = (ModelManager_1.ModelManager.FunctionModel.IsOpen(10139) && 0 !== t ? (this.GetButton(13)
                    ?.RootUIComp.SetUIActive(!0), this.uYm = ModelManager_1.ModelManager.PhantomArenaModel
                    .CreateDeckInfoFromDeckConfigId(t)) : this.GetButton(13)
                ?.RootUIComp.SetUIActive(!1), 2 === ModelManager_1.ModelManager.PhantomArenaModel
                .GetChallengeStateById(e)),
            e = t ? "PhantomBattle_1087" : "PhantomBattle_1088";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), e);
        let h = void 0;
        if (t) {
            h = [];
            for (var [a, s] of i.PassDropId) {
                a = [{
                    ItemId: a,
                    IncId: 0
                }, s];
                h.push(a)
            }
        } else h = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i.FirstPassDropId);
        this.RewardLayout.RefreshByData(h)
    }
    D7c() {
        this.ViewModel.RoleSelectedConfirmFlag && (this.x3_?.PlaySelectAnim(), this.ViewModel
            .RoleSelectedConfirmFlag = !1)
    }
    B7c() {
        this.ViewModel.DeckSelectedConfirmFlag && (this.M81?.PlaySelectAnim(), this.ViewModel
            .DeckSelectedConfirmFlag = !1)
    }
}
exports.PhantomArenaChallengeDetailTabViewNew = PhantomArenaChallengeDetailTabViewNew;
//# sourceMappingURL=PhantomArenaChallengeDetailTabViewNew.js.map
