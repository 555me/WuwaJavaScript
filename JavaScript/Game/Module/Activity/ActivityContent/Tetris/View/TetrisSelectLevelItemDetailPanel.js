"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisSelectLevelItemDetailPanel = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../../Core/Tick/TickSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityTetrisController_1 = require("../Activity/ActivityTetrisController"),
    TerisDefine_1 = require("../TerisDefine"),
    TetrisUtils_1 = require("../TetrisUtils");
class TetrisSelectLevelItemDetailPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.m_i = void 0, this.jFe = !1, this.n5g = !1, this.hyc = void 0, this._Vf =
            void 0, this.QSa = !1, this.sKe = TickSystem_1.TickSystem.InvalidId, this.RefreshTimeTick = i => {
                var t;
                ActivityTetrisController_1.ActivityTetrisController.GetTetrisData() && this.m_i && (t = this
                    .jFe, this.jFe = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()
                    .CheckChallengeIsOpen(this.m_i.ChallengeIds[0]), t !== this.jFe ? (this.n5g =
                        ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()
                        .CheckPreChallengeComplete(this.m_i.ChallengeIds[0]), this.QSa = this.kwC(), this
                        .PKt(), this._Ge()) : this.jFe || this.GetText(4)
                    .SetText(ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()
                        .GetUnlockDesc(this.hyc)))
            }, this.Qbg = () => {
                var i;
                if (this.jFe) return this.n5g ? void UiManager_1.UiManager.OpenView("TetrisLevelDetailView",
                    this.m_i) : (i = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(
                        this.hyc)
                    .UnlockId) ? (i = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(
                        i)
                    .LevelName, i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i, i),
                    void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "Encirle_DifficultyLockTips_Text", i)) : void 0;
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "Encirle_LevelLockTips_Text")
            }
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
        ], this.BtnBindInfo = [
            [0, this.Qbg]
        ]
    }
    J$l() {
        this.sKe = TickSystem_1.TickSystem.Add(this.RefreshTimeTick, "TetrisSelectLevelItemDetailPanel", 0, !0,
                void 0, !0)
            .Id, this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    OnStart() {
        this.J$l(), this.m_i = this.OpenParam, this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this
            .RootItem)
    }
    OnBeforeShow() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe)
    }
    Refresh(i) {
        this.m_i = i, this.hyc = this.m_i.ChallengeIds[0], this.jFe = ActivityTetrisController_1
            .ActivityTetrisController.GetTetrisData()
            .CheckChallengeIsOpen(this.m_i.ChallengeIds[0]), this.n5g = ActivityTetrisController_1
            .ActivityTetrisController.GetTetrisData()
            .CheckPreChallengeComplete(this.m_i.ChallengeIds[0]), this.QSa = this.kwC(), this.PKt(), this._Ge(),
            this.PlayAnim("Start")
    }
    OnAfterHide() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    OnBeforeDestroy() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe =
            TickSystem_1.TickSystem.InvalidId), this._Vf?.Clear(), this._Vf = void 0
    }
    PKt() {
        this.GetArtText(7)
            ?.SetText("0"), this.GetArtText(8)
            ?.SetText(this.m_i.GroupId.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
                ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(this.hyc)
                .TotalLevelName), this.QSa ? this.JbC() : this.jFe && this.n5g ? this.ZbC() : this.jFe && this
            .n5g || this.Kdf()
    }
    JbC() {
        this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1), TetrisUtils_1.TetrisUtils.IsEggLevel(ConfigManager_1.ConfigManager
                .ActivityTetrisConfig.GetLevelConfig(this.hyc)) ? (this.GetItem(14)
                ?.SetUIActive(!0), this.GetItem(13)
                ?.SetUIActive(!1), this.GetArtText(7)
                ?.SetText(""), this.GetArtText(8)
                ?.SetText("")) : (this.GetItem(13)
                ?.SetUIActive(!0), this.GetItem(14)
                ?.SetUIActive(!1)), this.GetArtText(7)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.COMPLETE_COLOR_0)), this.GetArtText(8)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.COMPLETE_COLOR_1)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(10), TerisDefine_1.DONE_TEXT)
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
            ?.SetUIActive(!1);
        let i = 0;
        for (const e of this.m_i.ChallengeIds) ActivityTetrisController_1.ActivityTetrisController
            .GetTetrisData()
            .CheckChallengeComplete(e) && i++;
        var t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(TerisDefine_1.OPEN_TEXT,
            TerisDefine_1.OPEN_TEXT);
        this.GetText(11)
            .SetText(t + `(${i}/${this.m_i.ChallengeIds.length})`)
    }
    Kdf() {
        this.GetArtText(7)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.LOCK_COLOR_0)), this.GetArtText(8)
            ?.SetColor(UE.Color.FromHex(TerisDefine_1.LOCK_COLOR_1)), this.GetItem(3)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1), this.jFe ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), TerisDefine_1
                .PREVLOCK_TEXT) : this.GetText(4)
            .SetText(ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()
                .GetUnlockDesc(this.hyc))
    }
    kwC() {
        var i = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        if (!i || !this.m_i) return !1;
        for (const t of this.m_i.ChallengeIds)
            if (!i.CheckChallengeComplete(t)) return !1;
        return !0
    }
    _Ge() {
        var i = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        i && (i = i.CheckGroupRedPointShow(this.m_i.ChallengeIds), this.GetItem(12)
            ?.SetUIActive(i))
    }
    PlayAnim(i) {
        this._Vf.GetCurrentSequence() === i ? this._Vf.ReplaySequenceByKey(i) : (this._Vf.StopPlayingSequence(!
            1, !0), this._Vf.PlayLevelSequenceByName(i, !1))
    }
}
exports.TetrisSelectLevelItemDetailPanel = TetrisSelectLevelItemDetailPanel;
//# sourceMappingURL=TetrisSelectLevelItemDetailPanel.js.map
