"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleMainBattlePanel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    InputSettings_1 = require("../../../../../InputSettings/InputSettings"),
    PinballBattleSubController_1 = require("../../../../../KuroSimpleCombat/PB/PinballBattleSubController"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    InputMappingsDefine_1 = require("../../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../../Activity/ActivityControllerHolder"),
    BattleChildViewPanel_1 = require("../../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    PinballBattleBossHpBar_1 = require("./PinballBattleBossHpBar"),
    PinballBattleRoleSkillItem_1 = require("./PinballBattleRoleSkillItem"),
    dashAttrType = 75,
    dashMaxAttrType = 76,
    DASH_SKILL_INDEX = 1,
    dashBarRange = [0, .75];
class PinballBattleMainBattlePanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.duC = [], this.$be = void 0, this.m_C = void 0, this.K8C = void 0, this.TYe = void 0, this.xfC = void 0, this.aRd = void 0, this.AwC = void 0, this.Gip = void 0, this.Hea = void 0, this.Yrp = void 0, this.xdC = void 0, this.Oip = void 0, this.Fip = !1, this.k3C = 0, this.uwa = t => {
            "Combo_Out" === t && this.AwC?.SetUIActive(!1)
        }, this.Nip = t => {
            this.Hea?.PlayOrReplaySequenceByName(t ? "Fever_In" : "Fever_Out")
        }, this.Vip = () => {
            this.Wmt()
        }, this.H6C = () => {
            this.RefreshRoleSkillItemList()
        }, this.Ecu = t => {
            t === PinballBattleSubController_1.PINBALL_TEAM_PLAYER_ENTITY_KEY && this.H8C()
        }, this.AdC = (t, e) => {
            0 === e && (e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController, t === InputMappingsDefine_1.actionMappings.幻象探索选择界面 ? e.OnInputResetPlayerPosition() : t === InputMappingsDefine_1.actionMappings.轮盘2 && e.OnInputRebuildBounds())
        }, this.Oli = (t, e) => {
            "PinballPlotView" === t && this.Hea?.PlayOrReplaySequenceByName("Start")
        }, this.DdC = t => {
            4 === t.HeadUiType && this.m_C?.Refresh(t)
        }, this.BpC = () => {
            var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
                e = t.Score;
            this.xfC?.SetText(e.toString()), this.Nqe(t.LevelScoreTargetList, e)
        }, this.tRC = t => {
            0 === this.k3C && 0 < t ? (this.Hea?.PlayOrReplaySequenceByName("Combo_In"), this.AwC?.SetUIActive(!0)) : 0 < this.k3C && 0 === t ? this.Hea?.PlayOrReplaySequenceByName("Combo_Out") : this.Hea?.PlayOrReplaySequenceByName("Combo_Up"), 0 !== (this.k3C = t) && this.aRd?.SetText(t.toString())
        }, this.Hip = t => {
            var t = Math.floor(t / CommonDefine_1.MILLIONSECOND_PER_SECOND),
                e = Math.floor(t % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute),
                t = t % TimeUtil_1.TimeUtil.Minute,
                e = this.hq_(e),
                t = this.hq_(t);
            this.TYe?.SetText(e + ":" + t)
        }, this.zbe = () => new PinballBattleStarItem, this.zrp = () => {
            Info_1.Info.IsInKeyBoard() && (InputSettings_1.InputSettings.IsInputKeyDown("RightMouseButton") || !InputSettings_1.InputSettings.IsInputKeyDown("LeftMouseButton")) || this.g_C()
        }, this.g_C = () => {
            var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
            t && t.OnInputTriggerBar()
        }, this.Y8C = () => {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.OnInputUseTeamSkill(DASH_SKILL_INDEX)
        }, this.Zs_ = () => {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(483);
            t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.ReadyLaunch()
            }), ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenPinballSmallConfirmBoxView(t)
        }, this.z8C = t => {
            var e = t.SkillComp_?.AttrSet_;
            e ? (this.BindDashAttrDelegate(e), this.J8C()) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "实体没有属性组件！EntityId：" + t.EntityId_)
        }, this.jip = (t, e) => {
            this.J8C()
        }, this.$ip = 0, this.Wip = !1, this.k8g = 0, this.Jrp = t => {
            "Sequence_Change_In" === t && this.Zrp.OnCutSceneSwitch()
        }, this.eop = t => {
            "Sequence_Change_In" === t && this.Zrp.OnCutSceneEnd()
        }
    }
    get Zrp() {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIArtText],
            [10, UE.UIItem],
            [11, UE.UITexture],
            [12, UE.UILayoutBase],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIArtText],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIButtonComponent],
            [19, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var e = [];
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.m_C = new PinballBattleBossHpBar_1.PinballBattleBossHpBar, e.push(this.m_C.CreateByActorAsync(this.GetItem(16).GetOwner()));
        for (let t = 2; t <= 4; t++) {
            var i = new PinballBattleRoleSkillItem_1.PinballBattleRoleSkillItem;
            e.push(i.CreateThenShowByActorAsync(this.GetItem(t).GetOwner())), this.duC.push(i)
        }
        await Promise.all(e)
    }
    OnStart() {
        this.Kip(), this.Qip(), this.zDn(), this.dQg(), this.FFf(), this.nit(), this.Z2f(), this.H8C(), ModelManager_1.ModelManager.PinballModel?.SetBattleCenterRootItem(this.GetItem(17))
    }
    OnBeforeDestroy() {
        this.UnBindDashAttrDelegate(), ModelManager_1.ModelManager.PinballModel?.ClearBattleCenterRootItem(), this.Hea?.Clear(), this.Yrp?.Clear()
    }
    OnShowBattleChildViewPanel(t) {
        this.RefreshRoleSkillItemList(), this.iHd(), this.QIg(!0), t && this.Hea?.PlayOrReplaySequenceByName("Start")
    }
    OnHideBattleChildViewPanel() {
        this.QIg(!1)
    }
    OnTickBattleChildViewPanel(t) {
        this.Xip(t * Time_1.Time.TimeDilation)
    }
    QIg(t) {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, 16, t, !0)
    }
    nit() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea.BindSequenceCloseEvent(this.uwa);
        var t = this.GetItem(19);
        t.GetOwner().OnSequencePlayEvent.Bind(this.Jrp), this.Yrp = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.Yrp.BindSequenceCloseEvent(this.eop)
    }
    Kip() {
        this.TYe = this.GetText(8), this.xfC = this.GetArtText(9), this.aRd = this.GetArtText(15), this.K8C = this.GetButton(6), this.Gip = this.GetTexture(11), this.AwC = this.GetItem(14)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballEntityHpChanged, this.DdC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballScoreChanged, this.BpC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballComboChanged, this.tRC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerCreate, this.H6C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.Oli), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballFirstLaunch, this.Vip), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballFeverChange, this.Nip), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.幻象探索选择界面, this.AdC), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.轮盘2, this.AdC)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballEntityHpChanged, this.DdC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballScoreChanged, this.BpC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballComboChanged, this.tRC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerCreate, this.H6C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.Oli), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballFirstLaunch, this.Vip), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballFeverChange, this.Nip), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.幻象探索选择界面, this.AdC), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.轮盘2, this.AdC)
    }
    Z2f() {
        this.GetButton(5)?.OnPointDownCallBack.Bind(this.g_C), this.GetButton(6)?.OnPointDownCallBack.Bind(this.Y8C), this.GetButton(18)?.OnPointDownCallBack.Bind(this.zrp), this.GetButton(1)?.OnPointDownCallBack.Bind(this.Zs_)
    }
    hq_(t) {
        return (t < 10 ? "0" : "") + t
    }
    zDn() {
        this.Qyi?.SetCloseCallBack(() => {
            var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
            t.GameState === Protocol_1.Aki.Protocol.HLC._2s && (t = {
                LevelId: t.LevelId
            }, UiManager_1.UiManager.OpenView("PinballBattlePauseView", t))
        });
        var t = ModelManager_1.ModelManager.PinballModel.CurLevelId,
            t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t);
        this.Qyi?.SetTitleLocalText(t?.Name ?? "")
    }
    FFf() {
        var t = ModelManager_1.ModelManager.PinballModel.CurLevelId,
            t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t);
        this.Fip = 2 === t?.Type, this.GetItem(10)?.SetUIActive(this.Fip)
    }
    Nqe(e, i) {
        if (this.Fip) {
            var s = e.length,
                t = e[s - 1],
                n = (this.Gip?.SetFillAmount(i / t), []);
            for (let t = 0; t < s; t++) n.push(i >= e[t]);
            this.$be?.RefreshByData(n)
        }
    }
    iHd() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController,
            t = (this.Hip(this.$ip), t.GetModel()),
            e = t.Score;
        this.xfC?.SetText(e.toString()), this.Nqe(t.LevelScoreTargetList, e)
    }
    dQg() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetLayoutBase(12), this.zbe, this.GetItem(13).GetOwner())
    }
    RefreshRoleSkillItemList() {
        const i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.FormationData?.map(t => t.Q6n) ?? [];
        this.duC.forEach((t, e) => {
            e < i.length ? t.Refresh(i[e]) : t.Refresh(CommonDefine_1.INVALID_VALUE)
        })
    }
    H8C() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.KscTeamPlayer;
        t && this.z8C(t)
    }
    J8C() {
        var t, e;
        this.xdC && (t = this.xdC.Attrs_.Get(dashAttrType) ?? 0, e = this.xdC.Attrs_.Get(dashMaxAttrType) ?? 0, this.GetSprite(7)?.SetFillAmount(MathUtils_1.MathUtils.Lerp(dashBarRange[0], dashBarRange[1], t / e)), this.K8C?.SetSelfInteractive(0 < t))
    }
    BindDashAttrDelegate(t) {
        this.UnBindDashAttrDelegate(), this.Oip = (0, puerts_1.toManualReleaseDelegate)(this.jip), t.AssignAttrListen(dashAttrType, this.Oip), t.AssignAttrListen(dashMaxAttrType, this.Oip), this.xdC = t
    }
    UnBindDashAttrDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(dashAttrType, this.Oip), this.xdC.RemoveAttrListen(dashMaxAttrType, this.Oip), (this.xdC = void 0, puerts_1.releaseManualReleaseDelegate)(this.jip), this.Oip = void 0)
    }
    Qip() {
        var t = ModelManager_1.ModelManager.PinballModel.CurLevelId,
            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        t && (this.$ip = t.LevelTime * CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    Wmt() {
        this.Wip = !0, this.Hip(this.$ip)
    }
    Xip(t) {
        0 !== t && this.Wip && (this.$ip -= t, this.k8g += t, this.k8g < CommonDefine_1.MILLIONSECOND_PER_SECOND || (this.k8g = 0, this.$ip <= 0 ? (this.Wip = !1, this.Hip(0)) : this.Hip(this.$ip)))
    }
    PlayCutSceneAnimation() {
        this.Yrp?.PlayOrReplaySequenceByName("Start"), this.Zrp.OnCutSceneStart()
    }
}
exports.PinballBattleMainBattlePanel = PinballBattleMainBattlePanel;
class PinballBattleStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(t, e, i) {
        this.GetSprite(0)?.SetIsGray(!t)
    }
}
//# sourceMappingURL=PinballBattleMainBattlePanel.js.map