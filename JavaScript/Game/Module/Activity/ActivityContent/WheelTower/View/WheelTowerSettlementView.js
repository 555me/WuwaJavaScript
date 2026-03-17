"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSettlementView = void 0;
const UE = require("ue"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiBehaviorGachaSequence_1 = require("../../../../../Ui/Base/UiBehaviorGachaSequence"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiIntTween_1 = require("../../../../Util/LguiIntTween"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    WheelTowerSettlementBossResultPanel_1 = require("../Component/Settlement/WheelTowerSettlementBossResultPanel"),
    WheelTowerSettlementRoleItem_1 = require("../Component/Settlement/WheelTowerSettlementRoleItem"),
    WheelTowerSettlementRoundPanel_1 = require("../Component/Settlement/WheelTowerSettlementRoundPanel"),
    WheelTowerSettlementScorePanel_1 = require("../Component/Settlement/WheelTowerSettlementScorePanel"),
    WheelTowerModeTitleItem_1 = require("../Component/WheelTowerModeTitleItem"),
    WheelTowerDefine_1 = require("../WheelTowerDefine");
class WheelTowerSettlementView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.mYg = void 0, this.pYg = void 0, this.vYg = void 0, this.yYg = void 0, this.tFe = void 0, this.SYg = void 0, this.MYg = void 0, this.EYg = void 0, this.Pe = void 0, this.FQc = void 0, this.Qma = void 0, this.Hha = void 0, this.M_c = !1, this.avc = 0, this.DfC = void 0, this.UfC = -1, this.uyi = () => new WheelTowerSettlementRoleItem_1.WheelTowerSettlementRoleItem, this.xfC = () => {
            this.vYg?.RefreshTotalScore(0), this.DfC.PlayTween(0, this.Pe.TotalScore, WheelTowerDefine_1.WHEEL_TOWER_RESULT_SCORE_TWEEN_DURATION)
        }, this.IYg = () => {
            var e = this.Pe?.CenterButtonData;
            e && this.sQl(e)
        }, this.plo = () => {
            var e = this.Pe?.LeftButtonData;
            e && this.sQl(e)
        }, this.TYg = () => {
            var e = this.Pe?.RightButtonData;
            e && this.sQl(e)
        }, this.sQl = e => {
            var t;
            e?.ConfirmBoxId ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e.ConfirmBoxId)).FunctionMap.set(2, () => {
                e.OnClick(), this.CloseMe()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : (e?.OnClick(), this.CloseMe())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ]
    }
    OnBeforeCreate() {
        this.FQc = new UiBehaviorGachaSequence_1.UiBehaviorGachaSequence, this.AddUiBehavior(this.FQc)
    }
    async OnBeforeStartAsync() {
        this.Pe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.mYg = new WheelTowerModeTitleItem_1.WheelTowerModeSettlementTitleItem, this.pYg = new WheelTowerSettlementRoundPanel_1.WheelTowerSettlementRoundPanel, this.vYg = new WheelTowerSettlementScorePanel_1.WheelTowerSettlementScorePanel, this.yYg = new WheelTowerSettlementBossResultPanel_1.WheelTowerSettlementBossResultPanel, this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.uyi, this.GetItem(7).GetOwner()), this.SYg = new ButtonItem_1.ButtonItem, this.MYg = new ButtonItem_1.ButtonItem, this.EYg = new ButtonItem_1.ButtonItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.mYg.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.pYg.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.vYg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.yYg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.SYg.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), this.MYg.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.EYg.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())]), this.SYg.SetFunction(this.IYg), this.MYg.SetFunction(this.plo), this.EYg.SetFunction(this.TYg), this.avc = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(this.Pe.RoleList[0]), await this.FQc.PreLoadLevelSequence(this.avc), this.BfC(), this.RYg()
    }
    OnHandleLoadScene() {
        this.X_C()
    }
    OnBeforeShow() {
        this.Y_C(), this.UiViewSequence.PlaySequence("Start01")
    }
    OnBeforeDestroy() {
        this.DfC?.Destroy()
    }
    Y_C() {
        this.M_c || (this.Qma || this.X_C(), this.Qma && (this.M_c = !0, this.FQc.PlayRoleSequence(this.avc)))
    }
    X_C() {
        this.Qma || (this.Qma = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("SceneCamera1"), 0), this.Qma && this.FQc.BindSceneSequenceCamera(this.Qma)), this.Hha || (this.Hha = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("UpdateInteractBP"), 0), this.Hha && (this.Hha.SetTickableWhenPaused(!0), this.FQc.BindUpdateInteractBp(this.Hha)))
    }
    BfC() {
        this.DfC = new LguiIntTween_1.LguiIntTween, this.DfC.UpdateTween = e => {
            var t = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(e);
            t !== this.UfC && (this.UfC = t, this.UiViewSequence.PlaySequence("LevelUp"), this.vYg?.RefreshScoreLevel(t)), this.vYg?.RefreshTotalScore(e)
        }, this.UiViewSequence.AddSequenceFinishEvent("Start01", this.xfC)
    }
    ZdC(e) {
        let t = 1,
            i = 0;
        for (const h of e) {
            h.BossInfo.Round > t && (t = h.BossInfo.Round);
            var s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(h.BossInfo.WaveConfigId);
            i = s.Wave
        }
        return [t, i]
    }
    RYg() {
        var e, t, i, s, h, o = this.Pe;
        o && ([s, h] = this.ZdC(o.BossInfoList), h = 0 != (h = h % o.MaxBossWaveNum) ? h : o.MaxBossWaveNum, e = o.LeftButtonData, t = o.RightButtonData, i = o.CenterButtonData, this.mYg?.Refresh(o.EndlessMode), this.pYg?.RefreshRoundScore(o.CurrentScore), this.vYg?.RefreshRoundWave(o.EndlessMode, s, h, o.MaxBossWaveNum), this.yYg?.Refresh(o.BossInfoList), this.tFe?.RefreshByData(o.RoleList), this.SYg?.SetUiActive(void 0 !== i), this.MYg?.SetUiActive(void 0 !== e), this.EYg?.SetUiActive(void 0 !== t), i && this.SYg?.SetLocalTextNew(i.Name), e && this.MYg?.SetLocalTextNew(e.Name), t && this.EYg?.SetLocalTextNew(t.Name), s = o.FinishedSeasonTaskIds, this.GetItem(11).SetUIActive(0 < s.length), 0 < s.length) && (h = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(s[0]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), h.Desc))
    }
}
exports.WheelTowerSettlementView = WheelTowerSettlementView;
//# sourceMappingURL=WheelTowerSettlementView.js.map