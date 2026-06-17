"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    AudioSystem_1 = require("../../Core/Audio/AudioSystem"),
    Log_1 = require("../../Core/Common/Log"),
    CommonParamById_1 = require("../../Core/Define/ConfigCommon/CommonParamById"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    TimeUtil_1 = require("../Common/TimeUtil"),
    Global_1 = require("../Global"),
    ModelManager_1 = require("../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../Module/Activity/ActivityControllerHolder"),
    TsInteractionUtils_1 = require("../Module/Interaction/TsInteractionUtils"),
    InputDistributeController_1 = require("../Ui/InputDistribute/InputDistributeController"),
    ansGameplayTypeMap = new Map([
        [0, "DaemonHack"]
    ]),
    inputActionMap = new Map([
        [15, "通用交互"]
    ]);
class AnsInstanceState {
    constructor() {
        this.IsListening = !1, this.BoundActionNames = [], this.ExternalInteractIds = [], this.Owner = void 0, this
            .IsGameplayOpened = !1, this.StartServerTimeStamp = void 0, this.OnActionCallback = () => {}
    }
}
class TsAnimNotifyStateOpenSimpleGameplay extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.InteractInfos = new UE.TArray, this.GameplayType = 0, this.SkillInfos = new UE
            .TArray, this.StateMap = new Map
    }
    Constructor() {
        this.StateMap = new Map
    }
    GetState(t) {
        return this.StateMap.get(t)
    }
    DeleteState(t) {
        this.StateMap.delete(t)
    }
    CreateState(i, a, t) {
        let e = this.StateMap.get(i);
        return e ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
                "[TsAnimNotifyStateOpenSimpleGameplay] CreateState时发现旧状态残留，先清理"), this
            .CleanupAllInteractions(i), e.IsListening = !0, e.BoundActionNames = [], e
            .ExternalInteractIds = [], e.Owner = t, e.IsGameplayOpened = !1, e.StartServerTimeStamp =
            TimeUtil_1.TimeUtil.GetServerTimeStamp()) : (e = {
            IsListening: !0,
            BoundActionNames: [],
            ExternalInteractIds: [],
            Owner: t,
            IsGameplayOpened: !1,
            StartServerTimeStamp: TimeUtil_1.TimeUtil.GetServerTimeStamp(),
            OnActionCallback: (t, e) => {
                0 === e && a.OnInteractTriggered(i)
            }
        }, this.StateMap.set(i, e)), e
    }
    K2_NotifyBegin(t, e, i) {
        var a, n = t.GetOwner();
        return n instanceof TsBaseCharacter_1.default && !(!(a = n.CharacterActorComponent)
            ?.Valid || !a.IsAutonomousProxy || ModelManager_1.ModelManager.PhotographModel
            .IsOpenPhotograph || n !== Global_1.Global.BaseCharacter || (this.CreateState(t, this, n), this
                .ProcessInteractInfos(t), 0))
    }
    K2_NotifyEnd(t, e) {
        var i = this.GetState(t);
        return !!i && (i.IsGameplayOpened || (i.IsListening && this.CleanupAllInteractions(t), i.IsListening = !
            1, i.Owner = void 0, this.DeleteState(t)), !0)
    }
    GetNotifyName() {
        return "开启休闲玩法ANS"
    }
    ProcessInteractInfos(e) {
        var t = this.GetState(e);
        if (t) {
            t.BoundActionNames = [], t.ExternalInteractIds = [];
            var i = this.InteractInfos?.Num() ?? 0;
            if (!(i <= 0)) {
                for (let t = 0; t < i; t++) {
                    var a = this.InteractInfos.Get(t);
                    a.IsShowInteractUi ? this.RegisterExternalInteractInfo(e, a) : this.BindInputActionFromInfo(
                        e, a)
                }
                0 < t.ExternalInteractIds.length && TsInteractionUtils_1.TsInteractionUtils
                    .OpenInteractHintView()
            }
        }
    }
    RegisterExternalInteractInfo(t, e) {
        var i = this.GetState(t);
        i && (e = {
                Text: e.InteractText ?? "",
                IconType: this.MapExternalInteractIcon(e.InteractIconType),
                Callback: () => {
                    this.OnInteractTriggered(t)
                }
            }, 0 <= (e = ModelManager_1.ModelManager.InteractionModel.RegisterExternalInteractInfo(e))) && i
            .ExternalInteractIds.push(e)
    }
    MapExternalInteractIcon(t) {
        return 0 !== t && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
            "[TsAnimNotifyStateOpenSimpleGameplay] 未知的外部交互图标类型，回退为 Dialog", ["IconType", t]), "Dialog"
    }
    BindInputActionFromInfo(t, e) {
        t = this.GetState(t);
        t && (e = inputActionMap.get(e.InputAction)) && (InputDistributeController_1.InputDistributeController
            .BindAction(e, t.OnActionCallback), t.BoundActionNames.push(e))
    }
    CleanupAllInteractions(t) {
        this.UnBindInputActions(t), this.UnregisterExternalInteractInfos(t)
    }
    UnBindInputActions(t) {
        var e = this.GetState(t);
        if (e) {
            for (const i of e.BoundActionNames) InputDistributeController_1.InputDistributeController
                .UnBindAction(i, e.OnActionCallback);
            e.BoundActionNames = []
        }
    }
    UnregisterExternalInteractInfos(t) {
        t = this.GetState(t);
        if (t) {
            var e = ModelManager_1.ModelManager.InteractionModel;
            for (const i of t.ExternalInteractIds) e.UnregisterExternalInteractInfo(i);
            t.ExternalInteractIds = [], !e.HasExternalInteractInfos() && e.GetInteractEntityIds()
                .length <= 0 && TsInteractionUtils_1.TsInteractionUtils.CloseInteractHintView()
        }
    }
    OnInteractTriggered(t) {
        var e = this.GetState(t);
        e && (e.IsListening ? e.IsGameplayOpened ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
            "[TsAnimNotifyStateOpenSimpleGameplay] 收到交互触发，但玩法已开启，防止重复触发") : (this
            .CleanupAllInteractions(t), e.IsListening = !1, e.IsGameplayOpened = !0, this
            .OpenSimpleGameplay(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
            "[TsAnimNotifyStateOpenSimpleGameplay] 收到交互触发，但当前未处于监听状态"))
    }
    FinalizeGameplay(t) {
        var e = this.GetState(t);
        e && (e.Owner = void 0, e.IsGameplayOpened = !1), this.DeleteState(t)
    }
    OpenSimpleGameplay(t) {
        var e = ansGameplayTypeMap.get(this.GameplayType);
        void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104,
                "[TsAnimNotifyStateOpenSimpleGameplay] 未知的玩法类型", ["GameplayType", this.GameplayType]), this
            .FinalizeGameplay(t)) : "DaemonHack" === e ? this.OpenDaemonHackGameplay(t) : (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 暂不支持的玩法类型",
                ["Type", e]), this.FinalizeGameplay(t))
    }
    OpenDaemonHackGameplay(e) {
        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("GolemHackingGameView");
        var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("LucyIdle2Games") ?? [];
        const i = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.OpenGameplayView(t,
            t => {
                this.OnGameplayResult(e, t), ActivityControllerHolder_1.ActivityControllerHolder
                    .GolemHackingController.OnUiGameplayFinish(i)
            }, !1, t => {
                t ? (AudioSystem_1.AudioSystem.PostEvent("play_vo_luxi_idle_idle02_minigame01"), (t = this
                    .GetState(e)) && (t.StartServerTimeStamp = TimeUtil_1.TimeUtil
                    .GetServerTimeStamp())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
                        "[TsAnimNotifyStateOpenSimpleGameplay] 打开玩法界面失败，可能是参数错误或其他原因", ["ConfigId", i]),
                    this.FinalizeGameplay(e))
            })
    }
    OnGameplayResult(t, e) {
        var i = this.GetResultSkillId(t, e);
        i <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104,
                "[TsAnimNotifyStateOpenSimpleGameplay] 玩法结果无对应技能", ["success", e]), this.FinalizeGameplay(
            t)) : this.CastResultSkill(t, i)
    }
    GetResultSkillId(t, e) {
        var i = this.GetState(t);
        if (i && i.Owner)
            for (let t = 0; t < this.SkillInfos.Num(); t++) {
                var a = this.SkillInfos.Get(t);
                if (this.CheckSkillCondition(i, e, a)) return a.SkillId
            }
        return -1
    }
    CheckSkillCondition(t, e, i) {
        if (i.IsWinResult !== e) return !1;
        if (i.IsCheckStartTimeStamp) {
            e = t.StartServerTimeStamp;
            if ((TimeUtil_1.TimeUtil.GetServerTimeStamp() - (e ?? 0)) * TimeUtil_1.TimeUtil.Millisecond > i
                .TimeStampDelta) return !1
        }
        return !0
    }
    async CastResultSkill(t, e) {
        try {
            var i, a = this.GetState(t)
                ?.Owner?.CharacterActorComponent;
            a?.Valid && a.Entity ? (i = a.Entity.GetComponent(44)) ? await i.BeginSkillAsync(e) && Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 释放结果技能", [
                    "SkillId", e
                ]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
                    "[TsAnimNotifyStateOpenSimpleGameplay] 无法获取BaseSkillComponent") : Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Battle", 104,
                    "[TsAnimNotifyStateOpenSimpleGameplay] 触发ANS的Actor为空或已失效，无法释放结果技能")
        } catch (t) {
            t instanceof Error ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[...] 释放结果技能异常", [
                "SkillId", e
            ], ["msg", t.message]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104,
                "[...] 释放结果技能异常，未知错误类型", ["SkillId", e], ["error", t])
        } finally {
            this.FinalizeGameplay(t)
        }
    }
}
exports.default = TsAnimNotifyStateOpenSimpleGameplay;
//# sourceMappingURL=TsAnimNotifyStateOpenSimpleGameplay.js.map
