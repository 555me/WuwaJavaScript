"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TetrisDetailIconPanel = exports.LockBtnPanel = exports.TetrisTargetItemPanel = exports
    .TetrisLevelDetailView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityTetrisController_1 = require("../Activity/ActivityTetrisController"),
    TerisDefine_1 = require("../TerisDefine"),
    TetrisUtils_1 = require("../TetrisUtils"),
    TetrisLevelDetailGridView_1 = require("./TetrisLevelDetailGridView"),
    HELP_ID = 528;
class TetrisLevelDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pDe = void 0, this.lqe = void 0, this.vkC = void 0, this.$hC = void 0, this
            .Pbg = void 0, this.UgC = void 0, this.Abg = 0, this.jK1 = void 0, this._Vf = void 0, this.nxg = [],
            this.SUC = void 0, this.HpC = () => {
                this.Dbg(), this.USC(), this.Refresh()
            }, this.kgC = () => {
                var e, t, i = [];
                for ([e, t] of this.jK1[this.Abg].TargetResults[0].MapIntInt) i.push({
                    Icon: ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e)
                        .TargetIconPath,
                    Num: t,
                    Tip: 0 === e ? "Tetristext_09" : "Tetristext_10"
                });
                return i
            }, this.COn = () => {
                return new TetrisTargetItemPanel
            }, this.InitRewardItem = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = () => {
                    var e = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData(),
                        t = this.jK1[this.Abg];
                    return e.CheckChallengeComplete(t.Id)
                }, e
            }, this.WhC = () => {
                var e = new TetrisLevelDetailGridView_1.TetrisLevelDetailGridView;
                return this.nxg.push(e), e
            }, this.Lbg = () => {
                ControllerHolder_1.ControllerHolder.TetrisController.OpenActivityTetris(this.jK1[this.Abg].Id)
            }, this.Vgt = () => {
                UiManager_1.UiManager.CloseView("TetrisLevelDetailView")
            }, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
            }, this.g3e = e => {
                e.has(ActivityTetrisController_1.ActivityTetrisController.ActivityId) && ControllerHolder_1
                    .ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIVerticalLayout],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIHorizontalLayout],
            [12, UE.UIArtText],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.Lbg]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate, this.HpC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate, this.HpC)
    }
    async OnBeforeStartAsync() {
        this.SUC = new LockBtnPanel, await this.SUC.CreateThenShowByActorAsync(this.GetItem(13)
            .GetOwner()), this.vkC = new TetrisDetailIconPanel, await this.vkC.CreateThenShowByActorAsync(
            this.GetItem(1)
            .GetOwner())
    }
    OnStart() {
        this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.Vgt), this
            .lqe.SetHelpCallBack(this.pcr), this.pDe = this.OpenParam;
        var e = ActivityTetrisController_1.ActivityTetrisController.ActivityId;
        this.jK1 = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGroupLevels(e, this.pDe.GroupId), this
            .Pbg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(8), this.WhC), this.$hC =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.InitRewardItem), this.UgC =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.COn)
    }
    Dbg() {
        if (this.jK1) {
            var t = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
            if (t)
                for (let e = 0; e < this.jK1.length; e++)(0 === this.jK1[e].UnlockId || t
                    .CheckChallengeComplete(this.jK1[e].UnlockId)) && (this.Abg = e)
        }
    }
    OnBeforeShow() {
        this.Dbg(), this.Refresh(), this.bqe()
    }
    Refresh(e = !1) {
        this.Pqe(e), this.jqe(), this.cHr(), this.MUC(), this.vkC.Refresh(this.pDe)
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    USC() {
        for (const t of this.nxg) {
            var e = t.GetChallengeDifficulty();
            t.SetToggleActive(e === this.Abg)
        }
    }
    Pqe(e = 0) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), ConfigManager_1.ConfigManager.ActivityTetrisConfig
                .GetLevelConfig(this.pDe.ChallengeIds[this.Abg])
                .LevelName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), ConfigManager_1.ConfigManager
                .ActivityTetrisConfig.GetLevelConfig(this.pDe.ChallengeIds[this.Abg])
                .LevelDes), this.GetArtText(12)
            .SetText(this.pDe.GroupId.toString())
    }
    jqe() {
        var e = this.jK1[this.Abg].DropId,
            e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e);
        this.$hC.RefreshByData(e)
    }
    cHr() {
        this.UgC.RefreshByData(this.kgC())
    }
    MUC() {
        var e = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        e && (e = e.CheckPreChallengeComplete(this.jK1[this.Abg].Id), this.GetItem(13)
            .SetUIActive(!e), this.GetButton(7)
            ?.RootUIComp.SetUIActive(e))
    }
    bqe() {
        TetrisUtils_1.TetrisUtils.IsEggLevel(ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(
            this.pDe.ChallengeIds[this.Abg])) ? this.yjC() : this.Pbg.RefreshByData(this.jK1, () => {
            this.USC()
        })
    }
    yjC() {
        var e = ActivityTetrisController_1.ActivityTetrisController.ActivityId,
            t = this.pDe.ChallengeIds[this.Abg];
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(e, TerisDefine_1.TETRIS_REDPOINT_KEY, t, 0,
            1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e)
    }
    ChangeDifficultyIndex(e) {
        this.Abg = e, this.USC(), this.Refresh(!0)
    }
}
exports.TetrisLevelDetailView = TetrisLevelDetailView;
class TetrisTargetItemPanel extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e, t, i) {
        this.SetSpriteByPath(e.Icon, this.GetSprite(0), !1), this.GetText(1)
            .SetText(e.Num.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Tip)
    }
}
exports.TetrisTargetItemPanel = TetrisTargetItemPanel;
class LockBtnPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Tetristext_14"), this.GetItem(2)
            .SetUIActive(!1)
    }
}
exports.LockBtnPanel = LockBtnPanel;
class TetrisDetailIconPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.m_i = void 0, this.hyc = void 0, this.jFe = !1, this.n5g = !1, this.QSa = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIArtText],
            [8, UE.UIArtText],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ]
    }
    Refresh(e) {
        this.m_i = e, this.hyc = this.m_i.ChallengeIds[0], this.jFe = ActivityTetrisController_1
            .ActivityTetrisController.GetTetrisData()
            .CheckChallengeIsOpen(this.m_i.ChallengeIds[0]), this.n5g = ActivityTetrisController_1
            .ActivityTetrisController.GetTetrisData()
            .CheckPreChallengeComplete(this.m_i.ChallengeIds[0]), this.QSa = this.kwC(), this.PKt()
    }
    PKt() {
        this.GetArtText(7)
            ?.SetText("0"), this.GetArtText(8)
            ?.SetText(this.m_i.GroupId.toString()), this.QSa ? this.JbC() : this.jFe && this.n5g ? this.ZbC() :
            this.jFe && this.n5g || this.Kdf()
    }
    JbC() {
        TetrisUtils_1.TetrisUtils.IsEggLevel(ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(
                this.hyc)) ? (this.GetItem(14)
                ?.SetUIActive(!0), this.GetItem(13)
                ?.SetUIActive(!1), this.GetArtText(7)
                ?.SetText(""), this.GetArtText(8)
                ?.SetText("")) : (this.GetItem(13)
                ?.SetUIActive(!0), this.GetItem(14)
                ?.SetUIActive(!1)), this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1), this.GetArtText(7)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.COMPLETE_COLOR_0)), this.GetArtText(8)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.COMPLETE_COLOR_1))
    }
    ZbC() {
        this.GetArtText(7)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.OPEN_COLOR_0)), this.GetArtText(8)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.OPEN_COLOR_1)), TetrisUtils_1.TetrisUtils.IsEggLevel(
                ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(this.hyc)) && (this.GetItem(6)
                ?.SetUIActive(!0), this.GetItem(5)
                ?.SetUIActive(!1), this.GetArtText(7)
                ?.SetText(""), this.GetArtText(8)
                ?.SetText("")), this.GetItem(2)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1)
    }
    Kdf() {
        this.GetArtText(7)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.LOCK_COLOR_0)), this.GetArtText(8)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.LOCK_COLOR_1)), this.GetItem(3)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1)
    }
    kwC() {
        var e = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        if (!e || !this.m_i) return !1;
        for (const t of this.m_i.ChallengeIds)
            if (!e.CheckChallengeComplete(t)) return !1;
        return !0
    }
}
exports.TetrisDetailIconPanel = TetrisDetailIconPanel;
//# sourceMappingURL=TetrisLevelDetailView.js.map
