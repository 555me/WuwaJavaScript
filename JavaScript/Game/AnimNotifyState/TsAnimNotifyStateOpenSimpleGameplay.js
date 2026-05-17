"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    CommonParamById_1 = require("../../Core/Define/ConfigCommon/CommonParamById"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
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
class TsAnimNotifyStateOpenSimpleGameplay extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.InteractInfos = new UE.TArray, this.GameplayType = 0, this.SuccessSkillId = 0, this.FailSkillId = 0, this.StateMap = new Map
    }
    Constructor() {
        this.StateMap = new Map
    }
    GetState(t) {
        return this.StateMap.get(t)
    }
    DeleteState(t) {
        this.StateMap.get(t) && this.StateMap.delete(t)
    }
    CreateState(a, i, t) {
        let e = this.StateMap.get(a);
        return e || (e = {
            IsListening: !0,
            BoundActionNames: [],
            ExternalInteractIds: [],
            Owner: t,
            IsGameplayOpened: !1,
            OnActionCallback: (t, e) => {
                0 === e && i.OnInteractTriggered(a)
            }
        }, this.StateMap.set(a, e)), e
    }
    K2_NotifyBegin(t, e, a) {
        var i, n = t.GetOwner();
        return n instanceof TsBaseCharacter_1.default && !(!(i = n.CharacterActorComponent)?.Valid || !i.IsAutonomousProxy || ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph || n !== Global_1.Global.BaseCharacter || (this.CreateState(t, this, n), this.ProcessInteractInfos(t), 0))
    }
    K2_NotifyEnd(t, e) {
        var a = this.GetState(t);
        return !(!a || !a.IsListening || (this.CleanupAllInteractions(t), a.IsListening = !1, a.Owner = void 0, this.DeleteState(t), 0))
    }
    GetNotifyName() {
        return "开启休闲玩法ANS"
    }
    ProcessInteractInfos(e) {
        var t = this.GetState(e);
        if (t && (t.BoundActionNames = [], t.ExternalInteractIds = [], this.InteractInfos) && !(this.InteractInfos.Num() <= 0)) {
            for (let t = 0; t < this.InteractInfos.Num(); t++) {
                var a = this.InteractInfos.Get(t);
                a.IsShowInteractUi ? this.RegisterExternalInteractInfo(e, a) : this.BindInputActionFromInfo(e, a)
            }
            0 < t.ExternalInteractIds.length && TsInteractionUtils_1.TsInteractionUtils.OpenInteractHintView()
        }
    }
    RegisterExternalInteractInfo(t, e) {
        var a = this.GetState(t);
        a && (e = {
            Text: e.InteractText ?? "",
            IconType: this.MapExternalInteractIcon(e.InteractIconType),
            Callback: () => {
                this.OnInteractTriggered(t)
            }
        }, 0 <= (e = ModelManager_1.ModelManager.InteractionModel.RegisterExternalInteractInfo(e))) && a.ExternalInteractIds.push(e)
    }
    MapExternalInteractIcon(t) {
        return "Dialog"
    }
    BindInputActionFromInfo(t, e) {
        t = this.GetState(t);
        t && (e = inputActionMap.get(e.InputAction)) && (InputDistributeController_1.InputDistributeController.BindAction(e, t.OnActionCallback), t.BoundActionNames.push(e))
    }
    CleanupAllInteractions(t) {
        this.UnBindInputActions(t), this.UnregisterExternalInteractInfos(t)
    }
    UnBindInputActions(t) {
        var e = this.GetState(t);
        if (e) {
            for (const a of e.BoundActionNames) InputDistributeController_1.InputDistributeController.UnBindAction(a, e.OnActionCallback);
            e.BoundActionNames = []
        }
    }
    UnregisterExternalInteractInfos(t) {
        t = this.GetState(t);
        if (t) {
            for (const e of t.ExternalInteractIds) ModelManager_1.ModelManager.InteractionModel.UnregisterExternalInteractInfo(e);
            t.ExternalInteractIds = [];
            t = ModelManager_1.ModelManager.InteractionModel;
            !t.HasExternalInteractInfos() && t.GetInteractEntityIds().length <= 0 && TsInteractionUtils_1.TsInteractionUtils.CloseInteractHintView()
        }
    }
    OnInteractTriggered(t) {
        var e = this.GetState(t);
        e && (e.IsListening ? e.IsGameplayOpened ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 收到交互触发，但玩法已开启，防止重复触发") : (this.CleanupAllInteractions(t), e.IsListening = !1, e.IsGameplayOpened = !0, this.OpenSimpleGameplay(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 收到交互触发，但当前未处于监听状态"))
    }
    OpenSimpleGameplay(t) {
        var e = ansGameplayTypeMap.get(this.GameplayType);
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 未知的玩法类型", ["GameplayType", this.GameplayType]) : "DaemonHack" === e ? this.OpenDaemonHackGameplay(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 暂不支持的玩法类型", ["Type", e])
    }
    OpenDaemonHackGameplay(e) {
        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("GolemHackingGameView");
        var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("LucyIdle2Games") ?? [];
        const a = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.OpenGameplayView(t, t => {
            this.OnGameplayResult(e, t), ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.OnUiGameplayFinish(a)
        }, !1)
    }
    OnGameplayResult(t, e) {
        var a = e ? this.SuccessSkillId : this.FailSkillId;
        a <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 玩法结果无对应技能", ["success", e]) : this.CastResultSkill(t, a, e)
    }
    async CastResultSkill(t, e, a) {
        var t = this.GetState(t);
        void 0 === t?.Owner?.CharacterActorComponent?.Entity ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 触发ANS的Actor为空，无法释放结果技能") : (t = t.Owner.CharacterActorComponent?.Entity?.GetComponent(44)) ? await t.BeginSkillAsync(e) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 释放结果技能", ["SkillId", e], ["Success", a]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[TsAnimNotifyStateOpenSimpleGameplay] 无法获取BaseSkillComponent")
    }
}
exports.default = TsAnimNotifyStateOpenSimpleGameplay;
//# sourceMappingURL=TsAnimNotifyStateOpenSimpleGameplay.js.map