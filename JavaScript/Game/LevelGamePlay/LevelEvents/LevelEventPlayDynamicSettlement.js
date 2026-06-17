"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPlayDynamicSettlement = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GameplayCueController_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController"),
    UiManager_1 = require("../../Ui/UiManager"),
    PreloadConstants_1 = require("../../World/Controller/PreloadConstants"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    SCREEN_EFFECT_CUE_ID = 10010092;
class LevelEventPlayDynamicSettlement extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.j3 = void 0, this.$De = new Map, this.YDe = !0, this.wQl = 0, this.vau =
            GameplayCueController_1.INVALID_CUE_HANDLE, this.aeu = void 0, this.I5l = "Battle", this.fK1 =
            void 0, this.JDe = () => {
                this.YDe && (this.YDe = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 17,
                    "主界面打开，战斗结算效果继续执行"), this.j3 ? (TimerSystem_1.GameplayTimerSystem.Resume(this.j3),
                    ModelManager_1.ModelManager.BattleUiModel.IsInBattleSettlement = !0,
                    ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .BattleSettlementStateChanged, !0)) : this.zDe())
            }, this.ZDe = () => {
                this.YDe || (this.YDe = !0, this.j3 && (TimerSystem_1.GameplayTimerSystem.Pause(this.j3),
                    ModelManager_1.ModelManager.BattleUiModel.IsInBattleSettlement = !1,
                    ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(),
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 17, "主界面关闭，战斗结算效果暂停"),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .BattleSettlementStateChanged, !1)))
            }, this.FQe = e => {
                "FlySettlementView" === e && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OpenView, this.FQe), this.eRe())
            }
    }
    ExecuteInGm(e, t) {
        this.FinishExecute(!0)
    }
    ExecuteNew(t, e) {
        if (t) {
            t = t.DynamicSettlementConfig;
            this.I5l = t.Type;
            let e = 0;
            var i;
            t && (i = t.GamePlayCue) && (e = i), this.wQl = 0 < e ? e : SCREEN_EFFECT_CUE_ID, this.fK1 = t
                .BgmType, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 17, "战斗结算效果开始"), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, this.JDe), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.DisActiveBattleView, this.ZDe), UiManager_1.UiManager.IsViewShow(
                    "BattleView") ? this.zDe() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 17,
                    "当前不在主界面，延后执行战斗结算效果"), this.YDe = !0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 17, "战斗结算镜头效果参数不合法"), this.FinishExecute(
            !1)
    }
    zDe() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(1, [16]), ModelManager_1
            .ModelManager.BattleUiModel.IsInBattleSettlement = !0, ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag(), ControllerHolder_1.ControllerHolder.CameraController
            .MainModel.FightCamera.LogicComponent.PlaySettlementCamera(this.I5l);
        var e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(PreloadConstants_1
                .BATTLE_SETTLEMENT_TIME_SCALE_CURVE_PATH, UE.CurveFloat),
            e = (this.tRe(e), ControllerHolder_1.ControllerHolder.DamageUiController.SetDamageTimeScaleEnable(!
                0), Global_1.Global.BaseCharacter?.GetEntityNoBlueprint());
        switch (e && (0 !== this.wQl && (this.aeu = e.GetComponent(23), this.aeu) && (this.vau = this.aeu
                .AddCue(this.wQl)), e = e.GetComponent(69)) && e.ClearInputCache(0, 0), "BattleSoundWave" ===
            this.fK1 ? AudioSystem_1.AudioSystem.SetState("plot_phantom_arena_battle_state", "ending") : (e =
                CommonParamById_1.configCommonParamById.GetStringConfig("BattleSettlementAudioEvent")) &&
            AudioSystem_1.AudioSystem.PostEvent(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .BattleSettlementStateChanged, !0), this.I5l) {
            case "Battle":
                this.z8l(), this.IsAsync && this.FinishExecute(!0);
                break;
            case "SoaringChallenge":
                this.IsAsync ? (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, this.FQe), this
                    .FinishExecute(!0)) : this.z8l()
        }
    }
    tRe(e) {
        if (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()) {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (t) {
                var i = CommonParamById_1.configCommonParamById.GetIntConfig("BattleSettlementTimeScaleRadius"),
                    o = CommonParamById_1.configCommonParamById.GetIntConfig(
                        "BattleSettlementTimeScalePriority"),
                    r = CommonParamById_1.configCommonParamById.GetFloatConfig("BattleSettlementTimeDilation"),
                    n = CommonParamById_1.configCommonParamById.GetFloatConfig(
                        "BattleSettlementTimeScaleDuration"),
                    a = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
                if (a)
                    for (const l of a) this.iRe(l, t, i, o, r, e, n);
                for (const s of ModelManager_1.ModelManager.CreatureModel.DelayRemoveContainer.GetAllEntities())
                    this.iRe(s, t, i, o, r, e, n);
                ModelManager_1.ModelManager.BulletModel.SetAllBulletTimeScale(t, i, o, r, e, n, !0)
            }
        }
    }
    iRe(e, t, i, o, r, n, a) {
        var l, s;
        e?.Valid && (s = e.Entity)
            ?.IsInit && (l = s.GetComponent(136)) && (s = s.GetComponent(1)
                ?.ActorLocationProxy) && Math.abs(s.X - t.X) <= i && Math.abs(s.Y - t.Y) <= i && Math.abs(s.Z -
                t.Z) <= i && (s = l.SetTimeScale(o, r, n, a, 5), this.$De.set(e, s))
    }
    z8l() {
        var e = CommonParamById_1.configCommonParamById.GetFloatConfig("BattleSettlementTime") * TimeUtil_1
            .TimeUtil.InverseMillisecond;
        this.j3 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.j3 = void 0, this.eRe(), this.FinishExecute(!0)
        }, e)
    }
    eRe() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(1), ModelManager_1.ModelManager
            .BattleUiModel.IsInBattleSettlement = !1, ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag(), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.ActiveBattleView, this.JDe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.DisActiveBattleView, this.ZDe), this.$De.clear(), ControllerHolder_1
            .ControllerHolder.DamageUiController.SetDamageTimeScaleEnable(!1), this.vau !==
            GameplayCueController_1.INVALID_CUE_HANDLE && (this.aeu?.RemoveCueByHandle(this.vau), this.vau =
                GameplayCueController_1.INVALID_CUE_HANDLE, this.aeu = void 0), this.wQl = 0, Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("LevelEvent", 17, "战斗结算效果结束"), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.BattleSettlementStateChanged, !1)
    }
    Release() {
        super.Release(), this.j3 && (TimerSystem_1.GameplayTimerSystem.Remove(this.j3), this.j3 = void 0, this
            .eRe()), "BattleSoundWave" === this.fK1 && AudioSystem_1.AudioSystem.SetState(
            "plot_phantom_arena_battle_state", "none")
    }
}
exports.LevelEventPlayDynamicSettlement = LevelEventPlayDynamicSettlement;
//# sourceMappingURL=LevelEventPlayDynamicSettlement.js.map
