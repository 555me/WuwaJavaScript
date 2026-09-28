"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSettlementView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
CameraController_1 = require("../../../../../Camera/CameraController");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiBehaviorGachaSequence_1 = require("../../../../../Ui/Base/UiBehaviorGachaSequence");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
ShareBtnItem_1 = require("../../../../Photograph/View/ShareBtnItem");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiIntTween_1 = require("../../../../Util/LguiIntTween");
LguiUtil_1 = require("../../../../Util/LguiUtil");
WheelTowerSettlementBossResultPanel_1 = require("../Component/Settlement/WheelTowerSettlementBossResultPanel");
WheelTowerSettlementRoleItem_1 = require("../Component/Settlement/WheelTowerSettlementRoleItem");
WheelTowerSettlementRoundPanel_1 = require("../Component/Settlement/WheelTowerSettlementRoundPanel");
WheelTowerSettlementScorePanel_1 = require("../Component/Settlement/WheelTowerSettlementScorePanel");
WheelTowerModeTitleItem_1 = require("../Component/WheelTowerModeTitleItem");
WheelTowerDefine_1 = require("../WheelTowerDefine");
class WheelTowerSettlementView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.dzg = void 0;
        this.Czg = void 0;
        this.pzg = void 0;
        this.vzg = void 0;
        this.tFe = void 0;
        this.yzg = void 0;
        this.Szg = void 0;
        this.Mzg = void 0;
        this.gfy = void 0;
        this.Pe = void 0;
        this.FQc = void 0;
        this.Qma = void 0;
        this.Hha = void 0;
        this.M_c = !1;
        this.avc = 0;
        this.XMC = void 0;
        this.YMC = -1;
        this.uyi = () => new WheelTowerSettlementRoleItem_1.WheelTowerSettlementRoleItem;
        this.zMC = () =>
        {
            this.XMC.PlayTween(0; this.Pe.TotalScore, WheelTowerDefine_1.WHEEL_TOWER_RESULT_SCORE_TWEEN_DURATION)
        };
        this.Ezg = () =>
        {
            var e = this.Pe?.CenterButtonData;
            e && this.sQl(e)
        };
        this.plo = () =>
        {
            var e = this.Pe?.LeftButtonData;
            e && this.sQl(e)
        };
        this.Izg = () =>
        {
            var e = this.Pe?.RightButtonData;
            e && this.sQl(e)
        };
        this.sQl = e =>
        {
            var t;
            e?.ConfirmBoxId ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e.ConfirmBoxId)).FunctionMap.set(2, () =>
            {
                e.OnClick();
                this.CloseMe()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : (e?.OnClick(); this.CloseMe())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIVerticalLayout], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem]]
    }
    OnBeforeCreate()
    {
        this.FQc = new UiBehaviorGachaSequence_1.UiBehaviorGachaSequence;
        this.AddUiBehavior(this.FQc)
    }
    async OnBeforeStartAsync()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WheelTower", 59, "WheelTowerSettlement Stop Current Skill");
        for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) e.Entity?.GetComponent(44)?.StopAllSkills("WheelTowerSettlementStop");
        CameraController_1.CameraController.MainModel.SequenceCamera.PlayerComponent.GetIsInCinematic() && CameraController_1.CameraController.MainModel.SequenceCamera.PlayerComponent.StopSequence();
        this.Pe = this.OpenParam;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.dzg = new WheelTowerModeTitleItem_1.WheelTowerModeSettlementTitleItem;
        this.Czg = new WheelTowerSettlementRoundPanel_1.WheelTowerSettlementRoundPanel;
        this.pzg = new WheelTowerSettlementScorePanel_1.WheelTowerSettlementScorePanel;
        this.vzg = new WheelTowerSettlementBossResultPanel_1.WheelTowerSettlementBossResultPanel;
        this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6); this.uyi; this.GetItem(7).GetOwner());
        this.yzg = new ButtonItem_1.ButtonItem;
        this.Szg = new ButtonItem_1.ButtonItem;
        this.Mzg = new ButtonItem_1.ButtonItem;
        this.gfy = new ShareBtnItem_1.ShareBtnItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.dzg.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.Czg.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.pzg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.vzg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.yzg.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
this.Szg.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.Mzg.CreateThenShowByActorAsync(this.GetItem(10).GetOwner());
this.gfy.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())]);
        this.yzg.SetFunction(this.Ezg);
        this.Szg.SetFunction(this.plo);
        this.Mzg.SetFunction(this.Izg);
        this.avc = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(this.Pe.RoleList[0].RoleId), await this.FQc.PreLoadLevelSequence(this.avc);
        this.JMC();
        this.Tzg();
        this.ffy()
    }
    OnHandleLoadScene()
    {
        this.BfC()
    }
    OnBeforeShow()
    {
        this.kfC();
        this.UiViewSequence.PlaySequence("Start01")
    }
    OnBeforeDestroy()
    {
        this.XMC?.Destroy()
    }
    kfC()
    {
        this.M_c || (this.Qma || this.BfC(); this.Qma && (this.M_c = !0; this.FQc.PlayRoleSequence(this.avc)))
    }
    BfC()
    {
        this.Qma || (this.Qma = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("SceneCamera1"), 0); this.Qma && this.FQc.BindSceneSequenceCamera(this.Qma));
        this.Hha || (this.Hha = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("UpdateInteractBP"), 0); this.Hha && (this.Hha.SetTickableWhenPaused(!0); this.FQc.BindUpdateInteractBp(this.Hha)))
    }
    JMC()
    {
        this.XMC = new LguiIntTween_1.LguiIntTween;
        this.XMC.UpdateTween = e =>
        {
            var t = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(e);
            t !== this.YMC && (this.YMC = t; this.UiViewSequence.PlaySequence("LevelUp"); this.pzg?.RefreshScoreLevel(t));
            this.pzg?.RefreshTotalScore(e)
        };
        this.UiViewSequence.AddSequenceFinishEvent("Start01"; this.zMC)
    }
    IvC(e)
    {
        let t = 1;
        i = 0;
        for (const s of e)
        {
            s.BossInfo.Round > t && (t = s.BossInfo.Round);
            var h = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(s.BossInfo.WaveConfigId);
            i = h.Wave
        }
        return [t, i]
    }
    ffy()
    {
        this.Pe && this.gfy && (this.gfy?.SetUiActive(this.Pe.EndlessMode); this.Pe.EndlessMode) && (this.gfy.SetShareActionId(12); this.gfy.SetClickCallBack(() =>
        {
            var e = {
                ScreenShot: !1,
                IsHiddenBattleView: !1,
                ShareId: 12,
                WheelTowerSettlementViewData: this.Pe
            };
            UiManager_1.UiManager.OpenView("PhotoSaveView", e)
        }))
    }
    Tzg()
    {
        var e = this.Pe,
            [t, i] = this.IvC(e.BossInfoList);
        i = i % e.MaxBossWaveNum;
        i = 0 != i ? i : e.MaxBossWaveNum;
        h = e.LeftButtonData;
        s = e.RightButtonData;
        r = e.CenterButtonData;
        o = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(0);
        o = (this.dzg?.Refresh(e.EndlessMode); this.Czg?.RefreshRoundScore(e.CurrentScore); this.pzg?.RefreshTotalScore(0); this.pzg?.RefreshScoreLevel(o); this.pzg?.RefreshRoundWave(e.EndlessMode, t, i, e.MaxBossWaveNum); this.vzg?.Refresh(e.BossInfoList); this.tFe?.RefreshByData(e.RoleList); this.yzg?.SetUiActive(void 0 !== r); this.Szg?.SetUiActive(void 0 !== h); this.Mzg?.SetUiActive(void 0 !== s), r && this.yzg?.SetLocalTextNew(r.Name), h && this.Szg?.SetLocalTextNew(h.Name), s && this.Mzg?.SetLocalTextNew(s.Name), e.FinishedSeasonTaskIds);
        this.GetItem(11).SetUIActive(0 < o.length), o.length <= 0 || (t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(o[0]), 1 < o.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "WheelTower_Settlement_SeasonTask", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Desc), o.length) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Desc))
    }
}
exports.WheelTowerSettlementView = WheelTowerSettlementView;
//# sourceMappingURL=WheelTowerSettlementView.js.map
