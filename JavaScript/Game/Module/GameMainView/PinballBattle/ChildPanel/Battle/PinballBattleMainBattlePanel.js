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
    dashBarRange = [0, .75],
    PROGRESS_STAR_WIDTH = 50,
    PROGRESS_BAR_WIDTH = 428,
    comboSeqNames = ["Combo_In", "Combo_Out", "Combo_Up"];
class PinballBattleMainBattlePanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.hmC = [], this.$be = void 0, this.IuC = void 0, this.TYe =
            void 0, this.nvC = void 0, this.aRd = void 0, this.EUC = void 0, this.dfp = void 0, this.Hea =
            void 0, this.oCC = void 0, this.mfp = void 0, this.zzp = !0, this.gfp = !1, this.gVC = 0, this.HOu =
            void 0, this.uwa = t => {
                "Combo_Out" === t && this.EUC?.SetUIActive(!1)
            }, this.ffp = t => {
                this.Hea?.PlayOrReplaySequenceByName(t ? "Fever_In" : "Fever_Out")
            }, this.Cfp = () => {
                this.Wmt()
            }, this.F$C = () => {
                this.RefreshRoleSkillItemList()
            }, this.Ecu = t => {
                t === PinballBattleSubController_1.PINBALL_TEAM_PLAYER_ENTITY_KEY && this.RjC()
            }, this.j2p = t => {
                ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.ShowRoleSkillTips(t, this
                    .$2p)
            }, this.$2p = () => {
                this.hmC.forEach(t => {
                    t.StartClickCooldown()
                })
            }, this.NKp = () => {
                this.Ro0()
            }, this.iCC = t => {
                4 === t.HeadUiType && this.IuC?.Refresh(t)
            }, this.CMC = () => {
                var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
                    e = t.Score;
                this.nvC?.SetText(e.toString()), this.Nqe(t.LevelScoreTargetList, e)
            }, this.CwC = t => {
                0 === this.gVC && 0 < t ? this.Jzp("Combo_In") : 0 < this.gVC && 0 === t ? this.Jzp(
                    "Combo_Out") : this.Jzp("Combo_Up"), 0 !== (this.gVC = t) && (this.EUC?.SetUIActive(!0),
                        this.aRd?.SetText(t.toString()))
            }, this.Mup = t => {
                var t = Math.floor(t / CommonDefine_1.MILLIONSECOND_PER_SECOND),
                    e = Math.floor(t % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute),
                    t = t % TimeUtil_1.TimeUtil.Minute,
                    e = this.hq_(e),
                    t = this.hq_(t);
                this.TYe?.SetText(e + ":" + t)
            }, this.zbe = () => new PinballBattleStarItem, this.WIp = () => {
                Info_1.Info.IsInKeyBoard() && (InputSettings_1.InputSettings.IsInputKeyDown(
                        "RightMouseButton") || !InputSettings_1.InputSettings.IsInputKeyDown("LeftMouseButton")
                        ) || this.RuC()
            }, this.RuC = () => {
                var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
                t && t.OnInputTriggerBar()
            }, this.DjC = () => {
                var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
                this.Zzp(t) && t.OnInputUseTeamSkill(DASH_SKILL_INDEX)
            }, this.Zs_ = () => {
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(492);
                t.FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController
                            .ReadyLaunch()
                    }), ActivityControllerHolder_1.ActivityControllerHolder.PinballController
                    .OpenPinballSmallConfirmBoxView(t)
            }, this.xjC = t => {
                var e = t.SkillComp_?.AttrSet_;
                e ? (this.BindDashAttrDelegate(e), this.BjC()) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "PinballBattle", 90, "实体没有属性组件！EntityId：" + t.EntityId_)
            }, this.pfp = (t, e) => {
                this.BjC()
            }, this.vfp = 0, this.yfp = !1, this.k8g = 0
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
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner())), this.IuC = new PinballBattleBossHpBar_1.PinballBattleBossHpBar, e.push(this.IuC
            .CreateByActorAsync(this.GetItem(16)
                .GetOwner()));
        for (let t = 2; t <= 4; t++) {
            var i = new PinballBattleRoleSkillItem_1.PinballBattleRoleSkillItem;
            i.OnSkillClickCallback = this.j2p, e.push(i.CreateThenShowByActorAsync(this.GetItem(t)
                .GetOwner())), this.hmC.push(i)
        }
        await Promise.all(e)
    }
    OnStart() {
        this.Eup(), this.Sfp(), this.zDn(), this.fQg(), this.FFf(), this.nit(), this.Z2f(), this.RjC(),
            ModelManager_1.ModelManager.PinballModel?.SetBattleCenterRootItem(this.GetItem(17))
    }
    OnBeforeDestroy() {
        this.UnBindDashAttrDelegate(), ModelManager_1.ModelManager.PinballModel?.ClearBattleCenterRootItem(),
            this.Hea?.Clear()
    }
    OnShowBattleChildViewPanel(t) {
        this.RefreshRoleSkillItemList(), this.iHd(), this.QIg(!0), this.tJp(), this.Ro0()
    }
    OnHideBattleChildViewPanel() {
        this.QIg(!1)
    }
    OnTickBattleChildViewPanel(t) {
        this.Mfp(t * Time_1.Time.TimeDilation), this.eJp()
    }
    QIg(t) {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, 16, t, !0), ModelManager_1
            .ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, 0, t, !0), ModelManager_1
            .ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, 26, t, !0)
    }
    nit() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea
            .BindSequenceCloseEvent(this.uwa)
    }
    Eup() {
        this.TYe = this.GetText(8), this.nvC = this.GetArtText(9), this.aRd = this.GetArtText(15), this.dfp =
            this.GetTexture(11), this.EUC = this.GetItem(14), this.HOu = this.GetButton(6)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballEntityHpChanged, this.iCC),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballScoreChanged, this.CMC),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballComboChanged, this.CwC),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerCreate, this.F$C), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPinballBattleViewSwitchIn, this.NKp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPinballFirstLaunch, this.Cfp), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnPinballFeverChange, this.ffp)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballEntityHpChanged, this.iCC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballScoreChanged, this.CMC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballComboChanged, this.CwC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerCreate, this.F$C),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballBattleViewSwitchIn, this.NKp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballFirstLaunch, this.Cfp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballFeverChange, this.ffp)
    }
    Z2f() {
        this.GetButton(5)
            ?.OnPointDownCallBack.Bind(this.RuC), this.GetButton(6)
            ?.OnPointDownCallBack.Bind(this.DjC), this.GetButton(18)
            ?.OnPointDownCallBack.Bind(this.WIp), this.GetButton(1)
            ?.OnPointDownCallBack.Bind(this.Zs_)
    }
    Ro0() {
        this.Hea?.StopSequenceByKey("Switch_Out", !1, !0), this.Hea?.PlayOrReplaySequenceByName("Switch_In")
    }
    Jzp(t) {
        for (const e of comboSeqNames) e !== t && this.Hea?.StopSequenceByKey(e, !1, !0);
        this.Hea?.PlayOrReplaySequenceByName(t)
    }
    hq_(t) {
        return (t < 10 ? "0" : "") + t
    }
    zDn() {
        this.Qyi?.SetCloseCallBack(() => {
            var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
            t.GameState === Protocol_1.Aki.Protocol.ZAC._2s && (t = {
                LevelId: t.LevelId
            }, UiManager_1.UiManager.OpenView("PinballBattlePauseView", t))
        });
        var t = ModelManager_1.ModelManager.PinballModel.CurLevelConfigId,
            t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t);
        this.Qyi?.SetTitleLocalText(t?.Name ?? "")
    }
    FFf() {
        var t = ModelManager_1.ModelManager.PinballModel.CurLevelId,
            t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t);
        this.gfp = 2 === t?.Type, this.GetItem(10)
            ?.SetUIActive(this.gfp)
    }
    Nqe(s, r) {
        if (this.gfp) {
            var n = s.length;
            if (0 === n) this.dfp?.SetFillAmount(0);
            else {
                let e = 0,
                    i = 0;
                for (let t = 0; t < n; t++) {
                    var h = 0 === t ? 0 : s[t - 1],
                        o = s[t];
                    if (o <= r) e += 1 / n;
                    else if (h < r) {
                        var a = PROGRESS_BAR_WIDTH / n - PROGRESS_STAR_WIDTH;
                        i = a * ((r - h) / (o - h || 1)) / PROGRESS_BAR_WIDTH;
                        break
                    }
                }
                this.dfp?.SetFillAmount(e + i);
                var l = [];
                for (let t = 0; t < n; t++) l.push(r >= s[t]);
                this.$be?.RefreshByData(l)
            }
        }
    }
    tJp() {
        this.eJp(), this.BjC()
    }
    iHd() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController,
            t = (this.Mup(this.vfp), t.GetModel()),
            e = t.Score;
        this.nvC?.SetText(e.toString()), this.Nqe(t.LevelScoreTargetList, e)
    }
    fQg() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetLayoutBase(12), this.zbe, this.GetItem(13)
            .GetOwner())
    }
    RefreshRoleSkillItemList() {
        const i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
            .PreloadFormationData?.map(t => t.Q6n) ?? [];
        this.hmC.forEach((t, e) => {
            e < i.length ? t.Refresh(i[e]) : t.Refresh(CommonDefine_1.INVALID_VALUE)
        })
    }
    Zzp(t) {
        return this.iJp(t) && 0 !== Time_1.Time.TimeDilation && !t.LaunchPhaseController?.IsActive()
    }
    iJp(t) {
        var e;
        return !(!this.oCC || !t) && void 0 !== (e = t.GetDashNeedCost()) && (this.oCC.Attrs_.Get(
            dashAttrType) ?? 0) >= e && !t.IsInDashCd()
    }
    RjC() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.KscTeamPlayer;
        t && this.xjC(t)
    }
    BjC() {
        var t = this.oCC?.Attrs_.Get(dashAttrType) ?? 0,
            e = this.oCC?.Attrs_.Get(dashMaxAttrType) ?? 1;
        this.GetSprite(7)
            ?.SetFillAmount(MathUtils_1.MathUtils.Lerp(dashBarRange[0], dashBarRange[1], t / e))
    }
    BindDashAttrDelegate(t) {
        this.UnBindDashAttrDelegate(), this.mfp = (0, puerts_1.toManualReleaseDelegate)(this.pfp), t
            .AssignAttrListen(dashAttrType, this.mfp), t.AssignAttrListen(dashMaxAttrType, this.mfp), this.oCC =
            t
    }
    UnBindDashAttrDelegate() {
        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(dashAttrType, this.mfp), this.oCC.RemoveAttrListen(
            dashMaxAttrType, this.mfp), (this.oCC = void 0, puerts_1.releaseManualReleaseDelegate)(this
            .pfp), this.mfp = void 0)
    }
    eJp() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController,
            t = void 0 !== t && this.iJp(t);
        t !== this.zzp && (this.zzp = t, this.HOu?.SetSelfInteractive(t))
    }
    Sfp() {
        var t = ModelManager_1.ModelManager.PinballModel.CurLevelId,
            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t);
        t && (this.vfp = t.LevelTime * CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    Wmt() {
        this.yfp = !0, this.Mup(this.vfp)
    }
    Mfp(t) {
        0 !== t && this.yfp && (this.vfp -= t, this.k8g += t, this.k8g < CommonDefine_1
            .MILLIONSECOND_PER_SECOND || (this.k8g = 0, this.vfp <= 0 ? (this.yfp = !1, this.Mup(0)) : this
                .Mup(this.vfp)))
    }
    PlaySequence(t) {
        this.Hea?.PlayOrReplaySequenceByName(t)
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
        this.GetSprite(0)
            ?.SetUIActive(t)
    }
}
//# sourceMappingURL=PinballBattleMainBattlePanel.js.map
