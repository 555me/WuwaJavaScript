"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleDetailsView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    InputExtraShowCursorCenter_1 = require("../../../../../Ui/Input/InputExtraShowCursorCenter"),
    InputManager_1 = require("../../../../../Ui/Input/InputManager"),
    InputDistributeDefine_1 = require("../../../../../Ui/InputDistribute/InputDistributeDefine"),
    UiProhibitFightInputCenter_1 = require("../../../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    FlowController_1 = require("../../../../Plot/Flow/FlowController"),
    LoadAsyncPromise_1 = require("../../../../UiComponent/LoadAsyncPromise"),
    LguiFloatTween_1 = require("../../../../Util/Lgui/LguiFloatTween"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaBattleDamageStatisticsPanel_1 = require("./DamageStatistics/PhantomArenaBattleDamageStatisticsPanel"),
    PhantomArenaBattleDetailsAreaItem_1 = require("./PhantomArenaBattleDetailsAreaItem"),
    PhantomArenaJoystick_1 = require("./PhantomArenaJoystick"),
    ANIM_DAMAGE_DELAY = 4500,
    DAMAGE_FIRST = 10;
class PhantomArenaBattleDetailsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.OwnArea = void 0, this.OpponentArea = void 0, this.Proxy = void 0, this
            .HeadStatePanel = void 0, this.MobileJoystick = void 0, this.DamageStatistics = void 0, this
            .IsWin = !1, this.AccumulateTween = !1, this.AnimDamageTween = !1, this.CurveZ = void 0, this
            .CurveMeX = void 0, this.CurveOppositeX = void 0, this.CurveCommon = void 0, this.CurveDamageX =
            void 0, this.CurveDamageYMe = void 0, this.CurveDamageYNpc = void 0, this.TweenerNpcX = void 0, this
            .TweenerNpcZ = void 0, this.TweenerMeX = void 0, this.TweenerMeZ = void 0, this.SequencePlayer =
            void 0, this.MeDamaged = 0, this.MeBeforeDamaged = 0, this.MeOriginalDamage = 0, this.NpcDamaged =
            0, this.NpcBeforeDamaged = 0, this.NpcOriginalDamage = 0, this.IsFinishSettle = !1, this
            .FlowListName = "", this.DamageAnimEnd = !1, this.TimeHandle = void 0, this.Awe = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonController.OnClickInstanceDungeonExitButton(
                    ModelManager_1.ModelManager.PhantomArenaBattleModel.OnClickExitButtonConfirm)
            }, this.$Ht = () => {
                ModelManager_1.ModelManager.PhantomArenaBattleModel.SetSpeedUp(), this.Emu()
            }, this.Pcu = t => {
                this.IsWin = t.nD1, this.NpcDamaged = t.hD1, this.NpcOriginalDamage = t.MKm, this.MeDamaged = t
                    .sD1, this.MeOriginalDamage = t.SKm, this.IsFinishSettle = t.uBm, this.KTm()
            }, this.Ucu = t => {
                "DamageAccumulate" === t ? this.AccumulateTween || (this.AccumulateTween = !0, (this.IsWin ||
                            0 < this.NpcBeforeDamaged) && this.OwnArea?.StartAccumulate(this.CurveMeX, this
                            .CurveZ, this.CurveCommon), !this.IsWin && 0 < this.MeBeforeDamaged && this
                        .OpponentArea?.StartAccumulate(this.CurveOppositeX, this.CurveZ, this.CurveCommon)) :
                    "Damage" === t ? this.AnimDamageTween || (this.AnimDamageTween = !0, 0 < this.MeDamaged &&
                        this.OwnArea?.SetDamageTween(this.CurveDamageX, this.MeDamaged)) : "DamageNPC" !== t ||
                    this.AnimDamageTween || (this.AnimDamageTween = !0, 0 < this.NpcDamaged && this.OpponentArea
                        ?.SetDamageTween(this.CurveDamageX, this.NpcDamaged))
            }, this.oSu = t => {
                var i = this.GetUiNiagara(5)
                    .D_K2_GetComponentLocation(),
                    t = Vector_1.Vector.Create(t, i.Y, i.Z)
                    .ToUeVector();
                this.GetUiNiagara(5)
                    .D_K2_SetWorldLocation(t, !1, void 0, !1)
            }, this.nSu = t => {
                var i = this.GetUiNiagara(5)
                    .D_K2_GetComponentLocation(),
                    i = Vector_1.Vector.Create(i.X, i.Y, t)
                    .ToUeVector();
                this.GetUiNiagara(5)
                    .D_K2_SetWorldLocation(i, !1, void 0, !1)
            }, this.sSu = t => {
                var i = this.GetUiNiagara(7)
                    .D_K2_GetComponentLocation(),
                    t = Vector_1.Vector.Create(t, i.Y, i.Z)
                    .ToUeVector();
                this.GetUiNiagara(7)
                    .D_K2_SetWorldLocation(t, !1, void 0, !1)
            }, this.aSu = t => {
                var i = this.GetUiNiagara(7)
                    .D_K2_GetComponentLocation(),
                    i = Vector_1.Vector.Create(i.X, i.Y, t)
                    .ToUeVector();
                this.GetUiNiagara(7)
                    .D_K2_SetWorldLocation(i, !1, void 0, !1)
            }, this.hSu = () => {
                this.GetUiNiagara(5)
                    .SetUIActive(!1), this.SequencePlayer?.PlayLevelSequenceByName("Damage"), this.YFf()
            }, this._Su = () => {
                this.GetUiNiagara(7)
                    .SetUIActive(!1), this.SequencePlayer?.PlayLevelSequenceByName("DamageNPC"), this.zFf()
            }, this.Bcu = () => {
                var t, i;
                this.IsWin && this.IsFinishSettle ? (t = ModelManager_1.ModelManager.PhantomArenaBattleModel
                    .InstId, (i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetSeqConfig(t)) ? (this
                        .FlowListName = i.FlowListName, FlowController_1.FlowController.StartFlow(i
                            .FlowListName, i.FlowId, i.StateId)) : (ModelManager_1.ModelManager
                        .PhantomArenaBattleModel.TryPhantomBattleDealCardNotify(), Log_1.Log.CheckError() &&
                        Log_1.Log.Error("PhantomArena", 77, "声骸竞技场3D BvB缺少胜利Seq配置", ["instId", t]))) : (this
                    .MeBeforeDamaged && this.kcu(), this.NpcBeforeDamaged && this.kJm())
            }, this.Ocu = t => {
                "Damage" !== t && "DamageNPC" !== t || this.DamageAnimEnd || (this.DamageAnimEnd = !0,
                    ModelManager_1.ModelManager.PhantomArenaBattleModel.TryPhantomBattleDealCardNotify())
            }, this.djo = () => {
                var t, i;
                this.IsWin && "" !== this.FlowListName && (t = ModelManager_1.ModelManager
                    .PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1.Aki.Protocol.qC1
                        .Proto_PhantomBattleLife), i = ModelManager_1.ModelManager.PhantomArenaBattleModel
                    .OpponentData.GetBattleStatusValue(Protocol_1.Aki.Protocol.qC1
                        .Proto_PhantomBattleMaxLife), this.OpponentArea?.RoleItem.RefreshLifeNum(Math.max(t,
                        0), i), this.HeadStatePanel?.RefreshAllHeadState(0), this.TimeHandle = TimerSystem_1
                    .GameplayTimerSystem.Delay(() => {
                        UiManager_1.UiManager.OpenView("PhantomArenaBattleDamageView", this
                            .MeOriginalDamage), this.TimeHandle = void 0
                    }, ANIM_DAMAGE_DELAY))
            }, this.Cjo = t => {
                this.IsWin && t.FlowListName === this.FlowListName && (this.TimeHandle ? this.GAn() :
                    UiManager_1.UiManager.CloseView("PhantomArenaBattleDamageView"), ModelManager_1
                    .ModelManager.PhantomArenaBattleModel.TryPhantomBattleDealCardNotify())
            }, this.Etl = t => {
                2 === t && this.Proxy.SetIsInGamepadNavigation(!1)
            }
    }
    OnRegisterComponent() {
        this.Proxy = this.OpenParam, this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIDraggableComponent],
            [5, UE.UINiagara],
            [6, UE.UIText],
            [7, UE.UINiagara],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.Awe],
            [3, this.$Ht]
        ]
    }
    async EEu() {
        var t;
        Info_1.Info.IsMobilePlatform() && (this.MobileJoystick = new PhantomArenaJoystick_1
            .PhantomArenaJoystick, t = this.GetItem(8), await this.MobileJoystick.NewByResourceId(t,
                "PnlJoystick"))
    }
    async $i1() {
        this.OwnArea = new PhantomArenaBattleDetailsAreaItem_1.PhantomArenaBattleDetailsAreaItem, this.OwnArea
            .IsOwn = !0, this.OwnArea.RegisterProxy(this.Proxy);
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetPlayerEntityIdListBySort(),
            t = (this.OwnArea.EntityIdList = t, await this.OwnArea.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.OwnArea.RoleItem.SetBarActive(!0), ModelManager_1.ModelManager
                .PhantomArenaBattleModel.OwnData.RoleId),
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRole(t);
        this.OwnArea.RoleItem.RefreshHeadIcon(t.RoleHeadTexture), this.VU1(), this.YFf()
    }
    async Wi1() {
        this.OpponentArea = new PhantomArenaBattleDetailsAreaItem_1.PhantomArenaBattleDetailsAreaItem, this
            .OpponentArea.IsOwn = !1, this.OpponentArea.RegisterProxy(this.Proxy);
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetNpcEntityIdListBySort(),
            t = (this.OpponentArea.EntityIdList = t, await this.OpponentArea.CreateThenShowByActorAsync(this
                    .GetItem(1)
                    .GetOwner()), this.OpponentArea.RoleItem.SetBarActive(!1), ModelManager_1.ModelManager
                .PhantomArenaBattleModel.OpponentData.RoleId);
        t && (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.ChallengeId, t = ConfigManager_1
            .ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeConfig(t), this.OpponentArea.RoleItem
            .RefreshHeadIcon(t.NpcHead)), this.jU1(), this.zFf()
    }
    async qcu() {
        var t = [this.hAf(), this.lAf(), this._Af(), this.uAf(), this.cAf(), this.dAf(), this.mAf()];
        await Promise.all(t)
    }
    async hAf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleAccumulateY"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveZ = await t.Promise
    }
    async lAf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleAccumulateMeX"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveMeX = await t.Promise
    }
    async _Af() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleAccumulateNpcX"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveOppositeX = await t.Promise
    }
    async uAf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleAccumulateCommon"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveCommon = await t.Promise
    }
    async cAf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleDamage"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveDamageX = await t.Promise
    }
    async dAf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleDamageY"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveDamageYMe = await t.Promise
    }
    async mAf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleDamageYNPC"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        this.CurveDamageYNpc = await t.Promise
    }
    oU1() {
        var t = UiManager_1.UiManager.GetViewByName("BattleView")
            .OpenParam;
        this.HeadStatePanel = t.HeadStatePanel
    }
    async G4m() {
        this.DamageStatistics = new PhantomArenaBattleDamageStatisticsPanel_1
            .PhantomArenaBattleDamageStatisticsPanel, await this.DamageStatistics.CreateThenShowByActorAsync(
                this.GetItem(9)
                .GetOwner())
    }
    async OnBeforeStartAsync() {
        this.Proxy.RegisterView(this), await Promise.all([this.$i1(), this.Wi1(), this.EEu(), this.qcu(), this
            .G4m()
        ]), this.oU1()
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SequencePlayer
            .BindSequenceCloseEvent(this.Ocu), this.TweenerNpcX = new LguiFloatTween_1.LguiFloatTween, this
            .TweenerNpcX.BindUpdateTween(this.oSu), this.TweenerNpcX.BindCompleteTween(this.hSu), this
            .TweenerNpcZ = new LguiFloatTween_1.LguiFloatTween, this.TweenerNpcZ.BindUpdateTween(this.nSu), this
            .TweenerMeX = new LguiFloatTween_1.LguiFloatTween, this.TweenerMeX.BindUpdateTween(this.sSu), this
            .TweenerMeX.BindCompleteTween(this._Su), this.TweenerMeZ = new LguiFloatTween_1.LguiFloatTween, this
            .TweenerMeZ.BindUpdateTween(this.aSu), this.GetUiNiagara(5)
            .SetUIActive(!1), this.GetUiNiagara(7)
            .SetUIActive(!1), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .AddBattleUiCommonChildVisibleReason(1), this.W31(), this.Gk1(), this.Fk1(), this.Emu();
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? 10093 : 10141,
            t = ModelManager_1.ModelManager.FunctionModel.IsOpen(t);
        this.GetButton(3)
            ?.RootUIComp.SetUIActive(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotSequencePlay, this.djo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotNetworkEnd, this.Cjo)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhantomArenaStartTurnResult, this.Pcu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaBattleDamageAccumulateEnd, this
                .Bcu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange,
                this.Etl)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhantomArenaStartTurnResult, this.Pcu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaBattleDamageAccumulateEnd,
                this.Bcu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .InputControllerMainTypeChange, this.Etl)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequencePlay, this.djo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd, this.Cjo), this.Nk1(), this.Vk1(),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(1),
            this.Proxy.DialogManager.Clear(), this.TweenerNpcX.Destroy(), this.TweenerNpcZ.Destroy(), this
            .TweenerMeX.Destroy(), this.TweenerMeZ.Destroy(), this.CurveZ = void 0, this.CurveMeX = void 0, this
            .CurveOppositeX = void 0, this.CurveCommon = void 0, this.CurveDamageX = void 0, UiManager_1
            .UiManager.IsViewOpen("PhantomArenaBattleFloatTips") && UiManager_1.UiManager.CloseView(
                "PhantomArenaBattleFloatTips"), this.GAn(), ModelManager_1.ModelManager.PhantomArenaBattleModel
            .SetIsInBattle(!1), UiManager_1.UiManager.CloseView("PhantomArenaBattleDamageView")
    }
    OnTick(t) {
        this.HeadStatePanel?.Tick(t), this.OwnArea?.TickMonster(t), this.OpponentArea?.TickMonster(t), this
            .MobileJoystick?.Tick(t), this.DamageStatistics?.Tick(t)
    }
    Gk1() {
        InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.RegisterExtraRefreshData(this.Info.Name, this)
    }
    Nk1() {
        InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.UnRegisterExtraRefreshData(this.Info.Name)
    }
    Fk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name, this)
    }
    Vk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name)
    }
    W31() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetAllEntityIdList();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "场上的实体列表", ["entityIdList", t])
    }
    VU1() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleStatusValue(Protocol_1.Aki
                .Protocol.qC1.Proto_PhantomBattleLife),
            i = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleStatusValue(Protocol_1.Aki
                .Protocol.qC1.Proto_PhantomBattleMaxLife);
        this.OwnArea.RoleItem.RefreshLifeNum(t, i)
    }
    YFf() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleBattleAttr(Protocol_1.Aki
            .Protocol.GC1.Proto_Defence);
        this.OwnArea.RoleItem.RefreshShieldNum(t)
    }
    jU1() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleLife),
            i = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleMaxLife);
        this.OpponentArea.RoleItem.RefreshLifeNum(t, i)
    }
    zFf() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleBattleAttr(Protocol_1
            .Aki.Protocol.GC1.Proto_Defence);
        this.OpponentArea.RoleItem.RefreshShieldNum(t)
    }
    Emu() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.GetSpeedUpText();
        this.GetText(6)
            ?.SetText(t.toFixed(1) + "X")
    }
    SetOwnAllSettlePoint(t) {
        this.OwnArea.SetSettlePoint(t)
    }
    SetOpponentSettlePoint(t) {
        this.OpponentArea.SetSettlePoint(t)
    }
    CheckCondition() {
        var t = ModelManager_1.ModelManager.InputDistributeModel.GetNotAllowFightInputViewNameSet(),
            t = Array.from(t);
        return 0 !== t.length && t[t.length - 1] === this.Info.Name
    }
    GetDistributeTags() {
        return this.Proxy.IsInGamepadNavigation ? [InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot
            .MouseInputTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag
        ] : InputManager_1.InputManager.IsShowMouseCursor() && Info_1.Info.IsInKeyBoard() ? [
            InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag
        ] : [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag, InputDistributeDefine_1
            .inputDistributeTagDefine.UiInputRoot.MouseInputTag, InputDistributeDefine_1
            .inputDistributeTagDefine.UiInputRoot.NavigationTag
        ]
    }
    IsShowCursor() {
        var t = ModelManager_1.ModelManager.InputDistributeModel.GetNotAllowFightInputViewNameSet(),
            t = Array.from(t);
        return 0 === t.length || t[t.length - 1] !== this.Info.Name
    }
    KTm() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 77, "声骸竞技场BvB结算表现开始", ["isWin", this.IsWin], [
                "MeDamaged", this.MeDamaged
            ], ["NpcDamaged", this.NpcDamaged]), this.NpcBeforeDamaged = this.OwnArea.GetBeforeDamage(), this
            .MeBeforeDamaged = this.OpponentArea.GetBeforeDamage(), this.NpcBeforeDamaged || this
            .MeBeforeDamaged ? (this.OwnArea?.SetHitNum(this.MeDamaged), this.OpponentArea?.SetHitNum(this
                    .NpcDamaged), (this.IsWin || this.NpcBeforeDamaged) && this.OwnArea?.StartShowWinAnim(),
                this.IsWin && !this.MeBeforeDamaged || this.OpponentArea?.StartShowWinAnim()) : ModelManager_1
            .ModelManager.PhantomArenaBattleModel.TryPhantomBattleDealCardNotify()
    }
    qJm(t) {
        let i = "";
        return i = t < DAMAGE_FIRST ? "NS_Fx_LGUI_Trail_0" : "NS_Fx_LGUI_Trail_1", ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(i)
    }
    async kcu() {
        var t = this.qJm(this.NpcOriginalDamage),
            t = (await this.SetNiagaraSystemByPathAsync(t, this.GetUiNiagara(5)), this.GetUiNiagara(5)
                .SetUIActive(!0), this.OwnArea.GetHeadLocation()),
            i = this.OpponentArea.GetHeadLocation();
        this.GetUiNiagara(5)
            .D_K2_SetWorldLocation(i, !1, void 0, !1), this.TweenerNpcX.PlayTween(i.X, t.X, PhantomArenaDefine_1
                .DAMAGE_TWEEN_TIME, this.CurveDamageX), this.TweenerNpcZ.PlayTween(i.Z, t.Z,
                PhantomArenaDefine_1.DAMAGE_TWEEN_TIME, this.CurveDamageYNpc), AudioSystem_1.AudioSystem
            .PostEvent(PhantomArenaDefine_1.DAMAGE_AUDIO)
    }
    async kJm() {
        var t = this.qJm(this.MeOriginalDamage),
            t = (await this.SetNiagaraSystemByPathAsync(t, this.GetUiNiagara(7)), this.GetUiNiagara(7)
                .SetUIActive(!0), this.OpponentArea.GetHeadLocation()),
            i = this.OwnArea.GetHeadLocation();
        this.GetUiNiagara(7)
            .D_K2_SetWorldLocation(i, !1, void 0, !1), this.TweenerMeX.PlayTween(i.X, t.X, PhantomArenaDefine_1
                .DAMAGE_TWEEN_TIME, this.CurveDamageX), this.TweenerMeZ.PlayTween(i.Z, t.Z, PhantomArenaDefine_1
                .DAMAGE_TWEEN_TIME, this.CurveDamageYMe), AudioSystem_1.AudioSystem.PostEvent(
                PhantomArenaDefine_1.DAMAGE_AUDIO)
    }
    GAn() {
        this.TimeHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimeHandle), this.TimeHandle = void 0)
    }
    OnGetLoopAudioEvent() {
        return ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? this.Info.LoopAudioEvent :
            "play_ui_music_3_0_arena_card_battle"
    }
}
exports.PhantomArenaBattleDetailsView = PhantomArenaBattleDetailsView;
//# sourceMappingURL=PhantomArenaBattleDetailsView.js.map
