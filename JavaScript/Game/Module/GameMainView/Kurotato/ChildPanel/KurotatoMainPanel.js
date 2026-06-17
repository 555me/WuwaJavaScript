"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoMainPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    KurotatoCountItemPanel_1 = require("./KurotatoCountItemPanel"),
    KurotatoSkillPanel_1 = require("./KurotatoSkillPanel"),
    LOW_HP_PERCENT = .2;
class KurotatoMainPanel extends UiPanelBase_1.UiPanelBase { constructor() { super(...arguments), this.tUp = void 0, this
                .iUp = void 0, this.rUp = void 0, this.yKd = void 0, this.oUp = void 0, this.nUp = void 0, this
                .EKd = void 0, this.Gbd = void 0, this.$10 = void 0, this.Cmt = 0, this.dmt = new UE.Margin, this
                .n20 = [], this.Itv = 0, this.Ttv = -1, this.sUp = new KurotatoCountItemPanel_1
                .KurotatoCountItemPanel, this.aUp = new KurotatoCountItemPanel_1.KurotatoCountItemPanel, this.thv =
                void 0, this.ihv = void 0, this.Hea = void 0, this.VNd = void 0, this.snt = -1, this.j1t = 0, this
                .W1t = 0, this.IKd = -1, this.TKd = 0, this.cam = -1, this.hUp = () => { UiManager_1.UiManager
                        .OpenView("KurotatoPauseView") }, this.ccC = () => { var t = ModelManager_1.ModelManager
                        .KurotatoModel,
                        t = { TargetLevel: t.GetCurLevelId(), TargetWave: t.CurWaveNum };
                    UiManager_1.UiManager.OpenView("KurotatoEnemyDetailBookMainView", t) }, this.ucC =
            () => { UiManager_1.UiManager.OpenView("KurotatoTabMainView") }, this.vmt = () => { this.Pnt() }, this
                .IHd = () => { this.Pnt(!0) }, this.jNd = () => { this.InitPlayerData(), this.GetItem(25)
                        .SetUIActive(!0) }, this.Cy0 = () => { this.RefreshAll() }, this.yct = t => { switch (t) {
                        case "KillStart":
                        case "KillMore":
                            this.Ttv = this.Itv } } } get LKd() { var t; return this.VNd && (t = this.VNd.Get(3)) &&
                0 < t ? t : 0 } get tRd() { var t; return this.VNd && (t = this.VNd.Get(2)) && 0 < t ? this.cam =
                t : this.cam } OnRegisterComponent() { this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIButtonComponent],
                [2, UE.UIText],
                [3, UE.UIItem],
                [4, UE.UIText],
                [5, UE.UIItem],
                [6, UE.UIText],
                [7, UE.UIText],
                [8, UE.UIButtonComponent],
                [9, UE.UIButtonComponent],
                [10, UE.UIItem],
                [11, UE.UIText],
                [12, UE.UITexture],
                [13, UE.UISprite],
                [14, UE.UIText],
                [15, UE.UISprite],
                [16, UE.UISprite],
                [17, UE.UIText],
                [18, UE.UIItem],
                [19, UE.UIText],
                [21, UE.UIItem],
                [20, UE.UIItem],
                [22, UE.UISprite],
                [23, UE.UIItem],
                [24, UE.UIItem],
                [25, UE.UIItem],
                [26, UE.UITexture],
                [27, UE.UIItem]
            ], this.BtnBindInfo = [
                [1, this.hUp],
                [8, this.ccC],
                [9, this.ucC]
            ] } async OnBeforeStartAsync() { await Promise.all([this.sUp.CreateThenShowByActorAsync(this.GetItem(21)
                    .GetOwner()), this.aUp.CreateThenShowByActorAsync(this.GetItem(20)
                    .GetOwner()), this.rXc(), this.oXc()]) } OnStart() { this.tUp = this.GetSprite(13), this.iUp =
                    this.GetSprite(22), this.rUp = this.GetSprite(16), this.yKd = this.GetSprite(15), this.oUp =
                    this.GetText(17), this.nUp = this.GetText(19), this.Gbd = this.GetText(7), this.$10 = this
                    .GetItem(23), this.$10.SetUIActive(!1), this.EKd = this.GetItem(18)
                    .GetOwner()
                    .GetComponentByClass(UE.LGUICanvas.StaticClass()), this.Cmt = this.oUp.GetWidth(), this.TKd =
                    CommonParamById_1.configCommonParamById.GetIntConfig("PlayerHPAttenuateBufferSpeed"), this.sUp
                    .SetUiActive(!1), this.aUp.SetUiActive(!1), this.GetItem(5)
                    .SetUIActive(!1), this.GetItem(10)
                    .SetUIActive(!1), this.GetItem(24)
                    .SetUIActive(!1), this.GetItem(25)
                    .SetUIActive(!1), this.GetItem(3)
                    .SetUIActive(!1), this.X10(), this._Up(), this.Hea = new LevelSequencePlayer_1
                    .LevelSequencePlayer(this.GetRootItem()), this.Hea.BindSequenceCloseEvent(this
                    .yct) } OnBeforeShow() { this.OnAddEventListener(), this.RefreshAll(), this.Hea
                    .PlayOrReplaySequenceByName("Start"), ModelManager_1.ModelManager.KurotatoModel
                    .ConsumeNeedShowSaveTip() && (this.GetItem(10)
                        .SetUIActive(!0), this.Hea.PlayOrReplaySequenceByName("Save")) } OnBeforeHide() { this
                    .OnRemoveEventListener(), this.Hea.StopPlayingSequence(!1, !1), this.Ttv = -1, this.$10
                    ?.SetUIActive(!1), this.GetItem(10)
                    .SetUIActive(!1) } OnBeforeDestroy() { this.rhv()
                    ?.Reset() } OnAddEventListener() { EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .TextLanguageChange, this.vmt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnKscPlayerHpChanged, this.IHd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .SurvivorsRoguePlayerEntityCreated, this.jNd), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.KurotatoOnSystemInfoUpdate, this.Cy0) } OnRemoveEventListener() { EventSystem_1
                    .EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange, this.vmt), EventSystem_1
                    .EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1
                    .EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated, this.jNd),
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnSystemInfoUpdate, this
                    .Cy0) } OnTick(t) { this.nmt(t), this.Rtv(t); var i = this.rhv();
                i?.GetVisible() && i.OnTickBattleChildViewPanel(t) } Rtv(t) { this.Ttv < 0 || (this.Ttv -= t, this
                    .Ttv <= 0 && (this.Ttv = -1, this.Hea.PlayOrReplaySequenceByName("KillClose"))) } async rXc() {!
                    Info_1.Info.IsInTouch() || this.thv || (this.thv = await this.ohv("DynKurotatoSkill",
                    37)) } async oXc() { Info_1.Info.IsInTouch() || this.ihv || (this.ihv = await this.ohv(
                        "PC_DynKurotatoSkill", 36)) } async ohv(t, i) { var e = new KurotatoSkillPanel_1
                            .KurotatoSkillPanel; return e.OpenParam = i, await e
                            .CreateThenShowByResourceIdAsync(t, this.GetItem(27)), e } rhv() { return this
                            .thv ?? this.ihv } RefreshAll() { this.InitPlayerData(), this.RefreshRoleHead(),
                            this.RefreshExp(), this.RefreshCurrencyNum(ModelManager_1.ModelManager.KurotatoModel
                                .BattleData.GetCurrencyCount()), this.RefreshSpareGold(ModelManager_1
                                .ModelManager.KurotatoModel.BattleData.GetSpareGold()) } RefreshRoleHead() { var
                            t = ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
                            t = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(t),
                            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t.GetRoleSkinId());
                        this.SetTextureByPath(t.RoleHeadIconCircle, this.GetTexture(12)) } RefreshExp() { var t,
                            i, e, s, h = ModelManager_1.ModelManager.KurotatoModel,
                            a = ConfigManager_1.ConfigManager.KurotatoConfig,
                            r = h.GetCurLevelId();
                        0 === r ? (this.tUp.SetFillAmount(0), this.GetTexture(26)
                            .SetFillAmount(0)) : (t = h.BattleData.GetRoleLevel(), i = h
                            .GetCurWaveStartLevel(), h = h.BattleData.GetRoleExp(), r = a.GetLevelConfig(r),
                            s = a.GetMaxLevel(r.ActivityId), e = a.GetExpByLevel(t, r.ActivityId), s <= t ?
                            (this.tUp.SetFillAmount(1), this.GetTexture(26)
                                .SetFillAmount(1)) : (s = (h - e) / (a.GetExpByLevel(t + 1, r.ActivityId) -
                                    e), this.tUp.SetFillAmount(s), this.GetTexture(26)
                                .SetFillAmount(s)), this.GetText(14)
                            .SetText(t.toString()), this.aUp.SetUiActive(i < t), this.aUp.Refresh(t - i)
                            ) } PlayLvUpAnim() { this.Hea.PlayOrReplaySequenceByName("LvUp") } RefreshCurrencyNum(t,
                        i = 0) { this.GetText(2)
                            .SetText(t.toString()), 0 < i && (this.Hea.PlayOrReplaySequenceByName("Coin"), this
                                .Hea.PlayOrReplaySequenceByName("Coin02")) } RefreshSpareGold(t, i = 0) { this
                            .GetText(4)
                            .SetText(t.toString()), this.GetItem(24)
                            .SetUIActive(0 < t), this.GetItem(5)
                            .SetUIActive(0 < i), 0 < i && (this.GetText(6)
                                .SetText("+" + i), this.Hea.PlayOrReplaySequenceByName("Coin02")), this.GetItem(
                                3)
                            .SetUIActive(i < 0), i < 0 && this.Hea.PlayOrReplaySequenceByName(
                            "CoinX2") } RefreshComboNum(t) { this.n20.includes(t) && (this.Gbd.SetText(t
                                .toString()), this.Hea.IsPlayingSequence("KillStart") || this.Hea
                            .IsPlayingSequence("KillMore") || this.Hea.IsPlayingSequence("KillClose") ||
                            0 <= this.Ttv ? (this.Ttv = -1, this.Hea.PlayOrReplaySequenceByName(
                            "KillMore")) : (this.$10.SetUIActive(!0), this.Hea.PlayOrReplaySequenceByName(
                                "KillStart"))) } RefreshChestCount(t, i = !1) { this.sUp.SetUiActive(0 < t),
                            this.sUp.Refresh(t), i && this.sUp
                    .PlayAcquireAnim() } PlayLevelUpCountAcquireAnim() { this.aUp
                    .PlayAcquireAnim() } InitPlayerData() { var t = ControllerHolder_1.ControllerHolder
                            .KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
                        t && (t = t.GetSkillComp()
                            ?.AttrSet_?.Attrs_) && (this.VNd = t, this.Pnt()) } X10() { var t = ModelManager_1
                            .ModelManager.KurotatoModel.GetActivityConfig();
                        t && (this.n20 = t.ConsecutiveKillStartShowNumArray.filter(t => 0 < t)
                            .sort((t, i) => t - i), this.Itv = t.ConsecutiveKillHoldDuration) } _Up() { this.iUp
                            .SetUIActive(!1), this.rUp.SetUIActive(!0) } Pnt(t = !1) { var i, e;
                        this.VNd && (i = this.LKd / this.tRd, this.dmt.Right = -(1 - i) * this.Cmt, this.EKd
                            .SetRectClipOffset(this.dmt), e = Math.ceil(this.LKd) + "/" + Math.ceil(this
                                .tRd), this.oUp.SetText(e), this.nUp.SetText(e), this.Cst(i), t ? this
                        .fst() : this.ist(), this.snt = i) } Cst(t) {
                        (t <= LOW_HP_PERCENT ? (this.iUp.SetUIActive(!0), this.rUp.SetUIActive(!1), this.iUp) :
                            (this.iUp.SetUIActive(!1), this.rUp.SetUIActive(!0), this.rUp))
                        .SetFillAmount(t) } fst() { var t, i;
                        this.VNd && (t = this.LKd / this.tRd, (i = this.snt) <= t || (this.j1t = t, this.W1t =
                            i, this.IKd = 0)) } ist() { this.j1t = 0, this.W1t = 0, this.IKd = -1, this.yKd
                            .SetUIActive(!1) } nmt(t) { var i; - 1 !== this.IKd && (this.IKd >= this.TKd ? this
                            .ist() : this.j1t >= this.W1t || (i = this.IKd / this.TKd, i = MathUtils_1
                                .MathUtils.Lerp(this.W1t, this.j1t, i), this.yKd.SetFillAmount(i), this.yKd
                                .SetUIActive(!0), this.IKd = this.IKd + t)) } } exports.KurotatoMainPanel =
    KurotatoMainPanel;
//# sourceMappingURL=KurotatoMainPanel.js.map
