"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ServerGmController_1 = require("../../../World/Controller/ServerGmController"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskPlayMontage extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.Montage = void 0, this.MontagePath = "", this.ExpressionId = 0, this
            .LoopDuration = 0, this.RepeatTimes = 0, this.KeepMontageWhenEnd = !1, this.InitStateName = "", this
            .EndStateName = "", this.IsAdditiveMontage = !1, this.MaskInteract = !1, this.IsInitTsVariables = !
            1, this.TsMontage = "", this.TsMaskInteract = !1, this.TsLoopDuration = 0, this.TsRepeatTimes = 0,
            this.TsExpressionId = 0, this.TsKeepMontageWhenEnd = !1, this.TsInitStateName = "", this
            .TsEndStateName = "", this.TsIsAdditiveMontage = !1, this.InteractComponent = void 0, this
            .PlayingMontageId = -1, this.Entity = void 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsMontage = "", this.TsMaskInteract = !1, this
            .TsLoopDuration = 0, this.TsRepeatTimes = 0, this.TsExpressionId = 0, this.TsKeepMontageWhenEnd = !
            1, this.TsInitStateName = "", this.TsEndStateName = "", this.TsIsAdditiveMontage = !1, this
            .InteractComponent = void 0, this.PlayingMontageId = -1, this.Entity = void 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsMontage = this.Montage.ToAssetPathName(), "" === this.TsMontage && (this.TsMontage = this
                .MontagePath), this.TsMaskInteract = this.MaskInteract, this.TsLoopDuration = this
            .LoopDuration, this.TsRepeatTimes = this.RepeatTimes, this.TsExpressionId = this.ExpressionId,
            this.TsKeepMontageWhenEnd = this.KeepMontageWhenEnd, this.TsInitStateName = this.InitStateName,
            this.TsEndStateName = this.EndStateName, this.TsIsAdditiveMontage = this.IsAdditiveMontage)
    }
    ReceiveExecuteAI(t, s) {
        this.InitTsVariables();
        var i = t.AiController;
        i ? (this.Entity = i.CharActorComp.Entity, ServerGmController_1.ServerGmController.AnimalDebug && Log_1
            .Log.CheckInfo() && Log_1.Log.Info("AI", 6, "AnimalDebug PlayMontage", ["Tree", this.TreeAsset
                ?.GetName()
            ], ["TsMontage", this.TsMontage]), "" === this.TsMontage ? (Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("BehaviorTree", 29, "播放蒙太奇未配置", ["ConfigID", this.Entity?.GetComponent(0)
                    ?.GetPbDataId()
                ], ["BehaviorTree", this.TreeAsset.GetName()]), this.FinishExecute(!0)) : (this
                .InteractComponent = this.Entity.GetComponent(213), this.TsMaskInteract && this
                .InteractComponent && this.InteractComponent.SetInteractionState(!1,
                    "TsTaskPlayMontage ReceiveExecuteAI"), this.Entity.GetComponent(51) ? this
                .PlayMontageByPerformComp() : this.PlayMontageByAnimComp())) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("BehaviorTree", 29, "错误的Controller类型", ["Type", t.GetClass()
                .GetName()
            ]), this.FinishExecute(!0))
    }
    OnAbort() {
        this.TsMaskInteract && this.InteractComponent && this.InteractComponent.SetInteractionState(!0,
            "TsTaskPlayMontage OnClear"), this.InteractComponent = void 0;
        var t = this.Entity?.GetComponent(51);
        t ? t.VolatileMontageStopByLoad(3, this.PlayingMontageId, this.TsKeepMontageWhenEnd ? 1 : 0) : (this
                .Entity?.GetComponent(49))
            ?.MontageManager?.StopMontage({
                HandleId: this.PlayingMontageId,
                Method: this.TsKeepMontageWhenEnd ? 1 : 0
            }), this.PlayingMontageId = -1
    }
    OnClear() {
        this.StopMontageEmotionBubble()
    }
    PlayMontageByAnimComp() {
        const r = this.Entity?.GetComponent(49);
        r ? ResourceSystem_1.ResourceSystem.LoadAsync(this.TsMontage, UE.AnimMontage, i => {
            if (i?.IsValid())
                if (r?.Valid) {
                    var e = i.CompositeSections.Num(),
                        h = this.TsRepeatTimes,
                        o = this.TsLoopDuration;
                    let t = 0,
                        s = !0;
                    1 === e ? 0 < h ? t = h * i.SequenceLength * CommonDefine_1
                        .MILLIONSECOND_PER_SECOND : 0 === h && (s = !1) : 3 === e && (0 < o ? t = o *
                            CommonDefine_1.MILLIONSECOND_PER_SECOND : 0 === o && (s = !1)), this
                        .PlayMontageEmotionBubble(), this.PlayingMontageId = r.MontageManager
                        .PlayMontage({
                            MontageAsset: i,
                            IsLoop: s,
                            Duration: 0 < t ? t : void 0,
                            KeepOtherMontage: this.TsIsAdditiveMontage,
                            OnEndCallback: () => {
                                ServerGmController_1.ServerGmController.AnimalDebug && Log_1.Log
                                    .CheckInfo() && Log_1.Log.Info("AI", 6,
                                        "AnimalDebug PlayMontage3"), this
                                    .StopMontageEmotionBubble(), this.FinishExecute(!0)
                            }
                        }), ServerGmController_1.ServerGmController.AnimalDebug && Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("AI", 6, "AnimalDebug PlayMontage2", [
                            "PlayingMontageId", this.PlayingMontageId
                        ]), this.PlayingMontageId < 0 && this.FinishExecute(!0)
                } else this.FinishExecute(!0);
            else this.FinishExecute(!0)
        }) : this.FinishExecute(!0)
    }
    PlayMontageByPerformComp() {
        var t = ServerGmController_1.ServerGmController.AnimalDebug,
            s = this.Entity.GetComponent(51),
            i = {
                InitStateName: this.TsInitStateName,
                EndStateName: this.TsEndStateName
            };
        this.PlayMontageEmotionBubble(), this.PlayingMontageId = s.VolatileMontagePlayByLoad(3, this.TsMontage,
                i, t => {
                    (this.Entity?.GetComponent(203))
                    ?.ExpressionController?.ChangeFaceForExpression(t, this.TsExpressionId)
                }, () => {
                    ServerGmController_1.ServerGmController.AnimalDebug && Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("AI", 6, "AnimalDebug PlayMontage3"), this.StopMontageEmotionBubble(), this
                        .FinishExecute(!0)
                }, this.TsLoopDuration, this.TsRepeatTimes, !1, this.TsIsAdditiveMontage), t && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("AI", 6, "AnimalDebug PlayMontage2", ["PlayingMontageId", this
                .PlayingMontageId
            ]), this.PlayingMontageId < 0 && this.FinishExecute(!0)
    }
    PlayMontageEmotionBubble() {
        (this.Entity?.GetComponent(347))
        ?.PlayAnimalMontageEmotion(this.TsMontage)
    }
    StopMontageEmotionBubble() {
        (this.Entity?.GetComponent(347))
        ?.StopAnimalMontageEmotion(this.TsMontage)
    }
}
exports.default = TsTaskPlayMontage;
//# sourceMappingURL=TsTaskPlayMontage.js.map
