"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiCardItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Macro_1 = require("../../../../../Core/Preprocessor/Macro"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    FloroRanchDefine_1 = require("../../FloroRanchDefine"),
    FloroRanchBuffRemindDayItem_1 = require("./FloroRanchBuffRemindDayItem"),
    FloroRanchEntityDebugInfoItem_1 = require("./FloroRanchEntityDebugInfoItem"),
    FloroRanchEvolveItem_1 = require("./FloroRanchEvolveItem"),
    FloroRanchUiItemBase_1 = require("./FloroRanchUiItemBase");
class FloroRanchUiCardItem extends FloroRanchUiItemBase_1.FloroRanchUiItemBase {
    constructor() {
        super(...arguments), this.MAu = void 0, this.QHu = void 0, this.UiLevelSequence = void 0, this.M$e =
            void 0, this.cWu = void 0, this.TDe = void 0, this.cAo = void 0, this.qKu = void 0, this.xsr =
            Vector_1.Vector.Create(), this.Igo = Vector_1.Vector.Create(), this.l$t = Vector_1.Vector.Create(),
            this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.cie = Rotator_1.Rotator
            .Create(), this.Ele = Rotator_1.Rotator.Create(), this.e8 = 0, this.J_ = i => {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? (this
                    .MoveToOriginalPositionImmediate(), this._1o()) : (this.e8 += i, this.xsr.Multiply(this
                        .cWu.GetFloatValue(this.e8 / FloroRanchDefine_1.FLORO_RANCH_CARD_MOVE_TIME), this.cz
                        ), this.Igo.Addition(this.cz, this.fz), this.GetRootItem()
                    .SetUIWorldLocation(this.fz.ToUeVectorOld()), this.e8 >= FloroRanchDefine_1
                    .FLORO_RANCH_CARD_MOVE_TIME && (this.GetRootItem()
                        .SetUIWorldLocation(this.l$t.ToUeVectorOld()), this.GetItem(0)
                        .SetUIRelativeRotation(this.Ele.ToUeRotator()), this._1o()))
            }, this.dWu = i => {
                i && "eat" === i.getAnimationName() && ((i = this.GetSpine(1))
                    .SetAnimation(0, "idle", !0), i.SetTimeScale(1))
            }, this.mWu = i => {
                this.GetRootItem()
                    .SetUIWorldLocation(this.M$e), this.GetRootItem()
                    .SetUIActive(!1), this.GetSpine(1)
                    .ClearTracks()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.SpineSkeletonAnimationComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UINiagara],
            [5, UE.UINiagara],
            [6, UE.UINiagara],
            [7, UE.UINiagara]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    async OnBeforeStartAsync() {
        this.GetSpine(1)
            .AnimationComplete.Add(this.dWu), this.UiLevelSequence.AddSequenceFinishEvent("Fushion2", this.mWu),
            this.UiLevelSequence.AddSequenceFinishEvent("Swallowed", this.mWu), this.UiLevelSequence
            .AddSequenceFinishEvent("Sacrifice", this.mWu), this.UiLevelSequence.AddSequenceFinishEvent("Close",
                this.mWu), this.MAu = new FloroRanchEvolveItem_1.FloroRanchEvolveItem, await this.MAu
            .CreateByActorAsync(this.GetItem(2)
                .GetOwner()), this.MAu.SetUiActive(!1), this.QHu = new FloroRanchBuffRemindDayItem_1
            .FloroRanchBuffRemindDayItem, await this.QHu.CreateByActorAsync(this.GetItem(3)
                .GetOwner()), this.QHu.SetUiActive(!1)
    }
    FollowPosition(i) {
        i = i.GetLocation();
        i.Z -= FloroRanchDefine_1.FLORO_RANCH_CARD_OFFSET_Z, this.M$e = i, this.GetRootItem()
            .SetUIWorldLocation(this.M$e)
    }
    async RefreshItem() {
        var i = this.Entity.CheckGetComponent(1)
            .CardData;
        this.RefreshEvolveItem(), this.RefreshRemainTimeItem(), this.RefreshSpecialEffect(), this
            .RefreshDebugInfo(), await this.SetSpineAssetByPath(i.GetSpineAtlas(), i.GetSpineData(), this
                .GetSpine(1))
    }
    RefreshEvolveItem() {
        var i = this.Entity.CheckGetComponent(1);
        this.MAu.Refresh(i.EvolveData), this.MAu.GetRootItem()
            .SetAnchorOffsetY(i.CardData.GetEvolveItemOffsetY())
    }
    RefreshRemainTimeItem() {
        var i = this.Entity.CheckGetComponent(0);
        this.QHu.Refresh(i.GetMinRemindDayBuff())
    }
    RefreshSpecialEffect() {
        var i = this.Entity.CheckGetComponent(1)
            .CardData.GetCardSpecialEffect();
        this.GetUiNiagara(4)
            .SetUIActive(1 === i), this.GetUiNiagara(5)
            .SetUIActive(2 === i)
    }
    RefreshDebugInfo() {}
    async PlayShowAnim() {
        await this.RefreshItem(), this.GetSpine(1)
            .SetAnimation(0, "idle", !0), this.GetRootItem()
            .SetUIActive(!0), this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !
                0), this.UiLevelSequence.PlaySequence("Start", !1, ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.GetTimeDilation()), await ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(FloroRanchDefine_1
                .FLORO_RANCH_CARD_SHOW_ANIM_WAIT_TIME)
    }
    async PlayHideAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), this
            .UiLevelSequence.PlaySequence("Close", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation());
        var i = this.GetSpine(1);
        i && i.ClearTracks(), await ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem
            .Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_HIDE_ANIM_WAIT_TIME)
    }
    ShowCoinNiagara(i) {
        var t = this.GetUiNiagara(6),
            e = this.GetUiNiagara(7);
        t.SetUIActive(!1), e.SetUIActive(!1), i >= FloroRanchDefine_1.FLORO_RANCH_POPUP_REWARD_RED_COIN_COUNT ?
            e.SetUIActive(!0) : i >= FloroRanchDefine_1.FLORO_RANCH_POPUP_REWARD_YELLOW_COIN_COUNT && t
            .SetUIActive(!0)
    }
    async ShowUiItem() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), await this
            .RefreshItem(), this.GetSpine(1)
            .SetAnimation(0, "idle", !0), this.GetRootItem()
            .SetUIActive(!0);
        var i = new CustomPromise_1.CustomPromise;
        await this.UiLevelSequence.PlaySequenceAsync("SkipStart", i)
    }
    async HideUiItem() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), this.GetRootItem()
            .SetUIActive(!1), this.GetSpine(1)
            .ClearTracks(), await Promise.resolve()
    }
    Pause() {
        this.UiLevelSequence.PauseSequence(), this.GetSpine(1)
            .SetTimeScale(0)
    }
    Resume() {
        this.UiLevelSequence.ResumeSequence(), this.GetSpine(1)
            .SetTimeScale(1)
    }
    async PlayNormalAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!0, !0), this
            .UiLevelSequence.PlaySequence("Act", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_NORAML_WAIT_ANIM_TIME)
    }
    async MoveToItem(i) {
        this.TDe && (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
            "FloroRanchUiCardItem 已经有一个计时器在运行"), this._1o()), this.cAo = new CustomPromise_1.CustomPromise;
        var t = Vector_1.Vector.Create(this.RootActor.GetTransform()
                .GetLocation()),
            e = (this.Igo.DeepCopy(t), i.GetWidth() / 2),
            s = i.GetUIWorldPosition()
            .X < t.X,
            i = Vector_1.Vector.Create(i.GetUIWorldPosition()),
            s = (i.X += s ? e : -e, i.Subtraction(t, this.xsr), t.Addition(this.xsr, this.l$t), this.n3u(t, this
                .l$t));
        this.GetItem(0)
            .SetUIRelativeRotation(s.ToUeRotator()), this.Ele.DeepCopy(s), this.e8 = 0, this.TDe =
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Forever(this.J_,
                TimerSystem_1.MIN_TIME), await this.cAo.Promise
    }
    async MoveToOriginalPosition() {
        this.TDe && (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
            "FloroRanchUiCardItem 已经有一个计时器在运行"), this._1o()), this.cAo = new CustomPromise_1.CustomPromise;
        var i = Vector_1.Vector.Create(this.RootActor.GetTransform()
                .GetLocation()),
            i = (this.Igo.DeepCopy(i), this.l$t = Vector_1.Vector.Create(this.M$e), this.l$t.Subtraction(i, this
                .xsr), this.n3u(i, this.l$t));
        this.GetItem(0)
            .SetUIRelativeRotation(i.ToUeRotator()), this.Ele.Set(0, 0, 0), this.e8 = 0, this.TDe =
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Forever(this.J_,
                TimerSystem_1.MIN_TIME), await this.cAo.Promise
    }
    MoveToOriginalPositionImmediate() {
        this.GetRootItem()
            .SetUIWorldLocation(this.M$e), this.Ele.Set(0, 0, 0), this.GetItem(0)
            .SetUIRelativeRotation(this.Ele.ToUeRotator())
    }
    GetRewardPopTransform() {
        return this.GetRootActor()
            .GetTransform()
    }
    async PlayEatAnim() {
        var i = this.GetSpine(1);
        i.SetAnimation(0, "eat", !1), i.SetTimeScale(ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_EAT_TIME)
    }
    async PlayBeEatAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!0, !0), this
            .UiLevelSequence.PlaySequence("Swallowed", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_BE_EAT_TIME)
    }
    async PlaySacrificeAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!0, !0), this
            .UiLevelSequence.PlaySequence("Sacrifice", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_SACRIFICE_TIME)
    }
    async PlayFusionHideAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!0, !0), this
            .UiLevelSequence.PlaySequence("Fushion2", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_FUSION_HIDE_TIME)
    }
    async PlayFusionShowAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), await this
            .ShowUiItem(), this.UiLevelSequence.PlaySequence("Fushion1", !1, ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.GetTimeDilation()), await ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(FloroRanchDefine_1
                .FLORO_RANCH_CARD_FUSION_SHOW_TIME)
    }
    async PlayEvolveUpAnim() {
        this.UiLevelSequence.PlaySequence("Evolution", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_CARD_EVOLVE_UP_TIME)
    }
    n3u(i, t) {
        this.cie.Set(0, 0, 0);
        var e = this.Entity.CheckGetComponent(1)
            .CardData.GetCardDefaultDirection();
        return 0 !== e && (t.Subtraction(i, this.cz), e !== (0 < this.cz.X ? 2 : 1)) && this.cie.Set(180, 0, 0),
            this.cie
    }
    OnBeforeDestroy() {
        this.GetSpine(1)
            .AnimationComplete.Remove(this.dWu), this._1o()
    }
    _1o() {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Has(this.TDe) && (
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Remove(this.TDe), this
            .TDe = void 0), this.cAo && (this.cAo.SetResult(void 0), this.cAo = void 0)
    }
    BindMoveCurve(i) {
        this.cWu = i
    }
}
exports.FloroRanchUiCardItem = FloroRanchUiCardItem;
//# sourceMappingURL=FloroRanchUiCardItem.js.map
