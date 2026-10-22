"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoMainPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
KurotatoCountItemPanel_1 = require("./KurotatoCountItemPanel");
KurotatoSkillPanel_1 = require("./KurotatoSkillPanel");
LOW_HP_PERCENT = .2;
EXP_BAR_FILL_MIN = .1;
EXP_BAR_FILL_MAX = .68;
class KurotatoMainPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.tUp = void 0;
        this.iUp = void 0;
        this.rUp = void 0;
        this.yKd = void 0;
        this.oUp = void 0;
        this.nUp = void 0;
        this.EKd = void 0;
        this.Gbd = void 0;
        this.J10 = void 0;
        this.Cmt = 0;
        this.dmt = new UE.Margin;
        this.F20 = [];
        this.wav = 0;
        this.bav = -1;
        this.sUp = new KurotatoCountItemPanel_1.KurotatoCountItemPanel;
        this.aUp = new KurotatoCountItemPanel_1.KurotatoCountItemPanel;
        this.eRv = void 0;
        this.tRv = void 0;
        this.Hea = void 0;
        this.VNd = void 0;
        this.snt = -1;
        this.j1t = 0;
        this.W1t = 0;
        this.IKd = -1;
        this.TKd = 0;
        this.cam = -1;
        this.hUp = () =>
        {
            UiManager_1.UiManager.OpenView("KurotatoPauseView")
        };
        this.ccC = () =>
        {
            var t = ModelManager_1.ModelManager.KurotatoModel;
            t.GetIsSpecialWave() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Flying_Tip") : (t = {
                TargetLevel: t.GetCurLevelId(),
                TargetWave: t.CurWaveNum
            }, UiManager_1.UiManager.OpenView("KurotatoEnemyDetailBookMainView", t))
        };
        this.ucC = () =>
        {
            UiManager_1.UiManager.OpenView("KurotatoTabMainView")
        };
        this.vmt = () =>
        {
            this.Pnt()
        };
        this.IHd = () =>
        {
            this.Pnt(!0)
        };
        this.jNd = () =>
        {
            this.InitPlayerData()
        };
        this.Ty0 = () =>
        {
            this.RefreshAll()
        };
        this.yct = t =>
        {
            switch (t)
            {
                case "KillStart":
                case "KillMore":
                    this.bav = this.wav
            }
        }
    }
    get LKd()
    {
        var t;
        return this.VNd && (t = this.VNd.Get(3)) && 0 < t ? t : 0
    }
    get tRd()
    {
        var t;
        return this.VNd && (t = this.VNd.Get(2)) && 0 < t ? this.cam = t : this.cam
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIText], [12, UE.UITexture], [13, UE.UISprite], [14, UE.UIText], [15, UE.UISprite], [16, UE.UISprite], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIText], [21, UE.UIItem], [20, UE.UIItem], [22, UE.UISprite], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UITexture], [27, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.hUp], [8;
this.ccC], [9;
this.ucC]]
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.sUp.CreateThenShowByActorAsync(this.GetItem(21).GetOwner());
this.aUp.CreateThenShowByActorAsync(this.GetItem(20).GetOwner());
this.rXc();
this.oXc()])
    }
    OnStart()
    {
        this.tUp = this.GetSprite(13);
        this.iUp = this.GetSprite(22);
        this.rUp = this.GetSprite(16);
        this.yKd = this.GetSprite(15);
        this.oUp = this.GetText(17);
        this.nUp = this.GetText(19);
        this.Gbd = this.GetText(7);
        this.J10 = this.GetItem(23);
        this.J10.SetUIActive(!1);
        this.EKd = this.GetItem(18).GetOwner().GetComponentByClass(UE.LGUICanvas.StaticClass());
        this.Cmt = this.oUp.GetWidth();
        this.TKd = CommonParamById_1.configCommonParamById.GetIntConfig("PlayerHPAttenuateBufferSpeed");
        this.sUp.SetUiActive(!1);
        this.aUp.SetUiActive(!1);
        this.GetItem(5).SetUIActive(!1);
        this.GetItem(10).SetUIActive(!1);
        this.GetItem(24).SetUIActive(!1);
        this.GetItem(25).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!1);
        this.i_0();
        this._Up();
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.Hea.BindSequenceCloseEvent(this.yct)
    }
    OnBeforeShow()
    {
        this.OnAddEventListener();
        this.RefreshAll();
        this.Hea.PlayOrReplaySequenceByName("Start"), ModelManager_1.ModelManager.KurotatoModel.ConsumeNeedShowSaveTip() && (this.GetItem(10).SetUIActive(!0); this.Hea.PlayOrReplaySequenceByName("Save"));
        this.iRv()?.ShowBattleChildViewPanel()
    }
    OnBeforeHide()
    {
        this.OnRemoveEventListener();
        this.Hea.StopPlayingSequence(!1, !1);
        this.bav = -1;
        this.J10?.SetUIActive(!1);
        this.GetItem(10).SetUIActive(!1);
        this.iRv()?.HideBattleChildViewPanel()
    }
    OnBeforeDestroy()
    {
        this.iRv()?.Reset()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange; this.vmt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerHpChanged; this.IHd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated; this.jNd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnSystemInfoUpdate; this.Ty0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange; this.vmt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerHpChanged; this.IHd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated; this.jNd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnSystemInfoUpdate; this.Ty0)
    }
    OnTick(t)
    {
        this.nmt(t);
        this.Pav(t);
        var i = this.iRv();
        i?.GetVisible() && i.OnTickBattleChildViewPanel(t)
    }
    Pav(t)
    {
        this.bav < 0 || (this.bav -= t; this.bav <= 0 && (this.bav = -1; this.Hea.PlayOrReplaySequenceByName("KillClose")))
    }
    async rXc()
    {
        !Info_1.Info.IsInTouch() || this.eRv || (this.eRv = await this.rRv("DynKurotatoSkill", 37))
    }
    async oXc()
    {
        Info_1.Info.IsInTouch() || this.tRv || (this.tRv = await this.rRv("PC_DynKurotatoSkill", 36))
    }
    async rRv(t, i)
    {
        var e = new KurotatoSkillPanel_1.KurotatoSkillPanel;
        return e.OpenParam = i, await e.CreateThenShowByResourceIdAsync(t; this.GetItem(27)), e
    }
    iRv()
    {
        return this.eRv ?? this.tRv
    }
    RefreshAll()
    {
        this.InitPlayerData();
        this.RefreshRoleHead();
        this.RefreshExp();
        this.RefreshChestCount(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetChestCount());
        this.RefreshLevelUpCount(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetUpgradeCount());
        this.RefreshCurrencyNum(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount());
        this.RefreshSpareGold(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetSpareGold())
    }
    RefreshRoleHead()
    {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetRoleId();
        t = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(t);
        t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t.GetRoleSkinId());
        this.SetTextureByPath(t.RoleHeadIconCircle; this.GetTexture(12))
    }
    RefreshExp()
    {
        var t, i;
        e = ModelManager_1.ModelManager.KurotatoModel;
        s = ConfigManager_1.ConfigManager.KurotatoConfig;
        h = e.GetCurLevelId();
        0 === h ? this.Cay(0) : (t = e.BattleData.GetRoleLevel(); e = e.BattleData.GetRoleExp(); h = s.GetLevelConfig(h); i = s.GetMaxLevel(h.ActivityId), t <= 0 ? this.Cay(0) : i <= t ? this.Cay(1) : (i = s.GetExpByLevel(t, h.ActivityId); s = s.GetExpByLevel(t + 1, h.ActivityId); this.Cay((e - i) / (s - i))); this.GetText(14).SetText(t.toString()))
    }
    Cay(t)
    {
        t = MathUtils_1.MathUtils.Lerp(EXP_BAR_FILL_MIN, EXP_BAR_FILL_MAX, t);
        this.tUp.SetFillAmount(t);
        this.GetTexture(26).SetFillAmount(t)
    }
    PlayLvUpAnim()
    {
        this.Hea.PlayOrReplaySequenceByName("LvUp")
    }
    RefreshCurrencyNum(t; i = 0)
    {
        this.GetText(2).SetText(t.toString()), 0 < i && (this.Hea.PlayOrReplaySequenceByName("Coin"); this.Hea.PlayOrReplaySequenceByName("Coin02"))
    }
    RefreshSpareGold(t; i = 0)
    {
        this.GetText(4).SetText(t.toString());
        this.GetItem(24).SetUIActive(0 < t), 0 < i && (this.GetText(6).SetText("+" + i); this.Hea.PlayOrReplaySequenceByName("Coin02"));
        this.GetItem(3).SetUIActive(i < 0), i < 0 && this.Hea.PlayOrReplaySequenceByName("CoinX2")
    }
    RefreshComboNum(t)
    {
        this.F20.includes(t) && (this.Gbd.SetText(t.toString()); this.Hea.IsPlayingSequence("KillStart") || this.Hea.IsPlayingSequence("KillMore") || this.Hea.IsPlayingSequence("KillClose") || 0 <= this.bav ? (this.bav = -1; this.Hea.PlayOrReplaySequenceByName("KillMore")) : (this.J10.SetUIActive(!0); this.Hea.PlayOrReplaySequenceByName("KillStart")))
    }
    RefreshChestCount(t; i = !1)
    {
        this.sUp.SetUiActive(0 < t);
        this.sUp.Refresh(t), i && this.sUp.PlayAcquireAnim()
    }
    RefreshLevelUpCount(t; i = !1)
    {
        this.aUp.SetUiActive(0 < t);
        this.aUp.Refresh(t), i && this.aUp.PlayAcquireAnim()
    }
    InitPlayerData()
    {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
        t && (t = t.GetSkillComp()?.AttrSet_?.Attrs_) && (this.VNd = t; this.Pnt(); this.GetItem(25).SetUIActive(!0))
    }
    i_0()
    {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig();
        t && (this.F20 = t.ConsecutiveKillStartShowNumArray.filter(t => 0 < t).sort((t, i) => t - i); this.wav = t.ConsecutiveKillHoldDuration)
    }
    _Up()
    {
        this.iUp.SetUIActive(!1);
        this.rUp.SetUIActive(!0)
    }
    Pnt(t = !1)
    {
        var i, e;
        this.VNd && (i = this.LKd / this.tRd; this.dmt.Right = -(1 - i) * this.Cmt; this.EKd.SetRectClipOffset(this.dmt); e = Math.ceil(this.LKd) + "/" + Math.ceil(this.tRd); this.oUp.SetText(e); this.nUp.SetText(e); this.Cst(i), t ? this.fst() : this.ist(); this.snt = i)
    }
    Cst(t)
    {
        (t <= LOW_HP_PERCENT ? (this.iUp.SetUIActive(!0); this.rUp.SetUIActive(!1); this.iUp) : (this.iUp.SetUIActive(!1); this.rUp.SetUIActive(!0); this.rUp)).SetFillAmount(t)
    }
    fst()
    {
        var t, i;
        this.VNd && (t = this.LKd / this.tRd, (i = this.snt) <= t || (this.j1t = t; this.W1t = i; this.IKd = 0))
    }
    ist()
    {
        this.j1t = 0;
        this.W1t = 0;
        this.IKd = -1;
        this.yKd.SetUIActive(!1)
    }
    nmt(t)
    {
        var i; -
        1 !== this.IKd && (this.IKd >= this.TKd ? this.ist() : this.j1t >= this.W1t || (i = this.IKd / this.TKd; i = MathUtils_1.MathUtils.Lerp(this.W1t; this.j1t, i); this.yKd.SetFillAmount(i); this.yKd.SetUIActive(!0); this.IKd = this.IKd + t))
    }
}
exports.KurotatoMainPanel = KurotatoMainPanel;
//# sourceMappingURL=KurotatoMainPanel.js.map
