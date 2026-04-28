"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSettlementView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    CameraController_1 = require("../../../../../Camera/CameraController"),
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
        super(...arguments), this.lqe = void 0, this.rJg = void 0, this.aJg = void 0, this.hJg = void 0, this.lJg = void 0, this.tFe = void 0, this._Jg = void 0, this.uJg = void 0, this.cJg = void 0, this.Pe = void 0, this.FQc = void 0, this.Qma = void 0, this.Hha = void 0, this.M_c = !1, this.avc = 0, this.cvC = void 0, this.dvC = -1, this.uyi = () => new WheelTowerSettlementRoleItem_1.WheelTowerSettlementRoleItem, this.mvC = () => {
            this.cvC.PlayTween(0, this.Pe.TotalScore, WheelTowerDefine_1.WHEEL_TOWER_RESULT_SCORE_TWEEN_DURATION)
        }, this.dJg = () => {
            var e = this.Pe?.CenterButtonData;
            e && this.sQl(e)
        }, this.plo = () => {
            var e = this.Pe?.LeftButtonData;
            e && this.sQl(e)
        }, this.mJg = () => {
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
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WheelTower", 58, "WheelTowerSettlement Stop Current Skill");
        for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) e.Entity?.GetComponent(44)?.StopAllSkills("WheelTowerSettlementStop");
        CameraController_1.CameraController.SequenceCamera.PlayerComponent.GetIsInCinematic() && CameraController_1.CameraController.SequenceCamera.PlayerComponent.StopSequence(), this.Pe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.rJg = new WheelTowerModeTitleItem_1.WheelTowerModeSettlementTitleItem, this.aJg = new WheelTowerSettlementRoundPanel_1.WheelTowerSettlementRoundPanel, this.hJg = new WheelTowerSettlementScorePanel_1.WheelTowerSettlementScorePanel, this.lJg = new WheelTowerSettlementBossResultPanel_1.WheelTowerSettlementBossResultPanel, this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.uyi, this.GetItem(7).GetOwner()), this._Jg = new ButtonItem_1.ButtonItem, this.uJg = new ButtonItem_1.ButtonItem, this.cJg = new ButtonItem_1.ButtonItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.rJg.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.aJg.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.hJg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.lJg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this._Jg.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), this.uJg.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.cJg.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())]), this._Jg.SetFunction(this.dJg), this.uJg.SetFunction(this.plo), this.cJg.SetFunction(this.mJg), this.avc = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(this.Pe.RoleList[0].RoleId), await this.FQc.PreLoadLevelSequence(this.avc), this.gvC(), this.fJg()
    }
    OnHandleLoadScene() {
        this.ucC()
    }
    OnBeforeShow() {
        this.ccC(), this.UiViewSequence.PlaySequence("Start01")
    }
    OnBeforeDestroy() {
        this.cvC?.Destroy()
    }
    ccC() {
        this.M_c || (this.Qma || this.ucC(), this.Qma && (this.M_c = !0, this.FQc.PlayRoleSequence(this.avc)))
    }
    ucC() {
        this.Qma || (this.Qma = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("SceneCamera1"), 0), this.Qma && this.FQc.BindSceneSequenceCamera(this.Qma)), this.Hha || (this.Hha = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("UpdateInteractBP"), 0), this.Hha && (this.Hha.SetTickableWhenPaused(!0), this.FQc.BindUpdateInteractBp(this.Hha)))
    }
    gvC() {
        this.cvC = new LguiIntTween_1.LguiIntTween, this.cvC.UpdateTween = e => {
            var t = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(e);
            t !== this.dvC && (this.dvC = t, this.UiViewSequence.PlaySequence("LevelUp"), this.hJg?.RefreshScoreLevel(t)), this.hJg?.RefreshTotalScore(e)
        }, this.UiViewSequence.AddSequenceFinishEvent("Start01", this.mvC)
    }
    XfC(e) {
        let t = 1,
            i = 0;
        for (const o of e) {
            o.BossInfo.Round > t && (t = o.BossInfo.Round);
            var s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(o.BossInfo.WaveConfigId);
            i = s.Wave
        }
        return [t, i]
    }
    fJg() {
        var e = this.Pe,
            [t, i] = this.XfC(e.BossInfoList),
            i = i % e.MaxBossWaveNum,
            i = 0 != i ? i : e.MaxBossWaveNum,
            s = e.LeftButtonData,
            o = e.RightButtonData,
            h = e.CenterButtonData,
            r = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(0),
            r = (this.rJg?.Refresh(e.EndlessMode), this.aJg?.RefreshRoundScore(e.CurrentScore), this.hJg?.RefreshTotalScore(0), this.hJg?.RefreshScoreLevel(r), this.hJg?.RefreshRoundWave(e.EndlessMode, t, i, e.MaxBossWaveNum), this.lJg?.Refresh(e.BossInfoList), this.tFe?.RefreshByData(e.RoleList), this._Jg?.SetUiActive(void 0 !== h), this.uJg?.SetUiActive(void 0 !== s), this.cJg?.SetUiActive(void 0 !== o), h && this._Jg?.SetLocalTextNew(h.Name), s && this.uJg?.SetLocalTextNew(s.Name), o && this.cJg?.SetLocalTextNew(o.Name), e.FinishedSeasonTaskIds);
        this.GetItem(11).SetUIActive(0 < r.length), r.length <= 0 || (t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(r[0]), 1 < r.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "WheelTower_Settlement_SeasonTask", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Desc), r.length) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Desc))
    }
}
exports.WheelTowerSettlementView = WheelTowerSettlementView;
//# sourceMappingURL=WheelTowerSettlementView.js.map