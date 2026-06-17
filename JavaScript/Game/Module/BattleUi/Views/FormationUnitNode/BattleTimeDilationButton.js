"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleTimeDilationButton = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LogReportController_1 = require("../../../LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    CombineKeyItem_1 = require("../KeyItem/CombineKeyItem"),
    FormationExtraButton_1 = require("./FormationExtraButton"),
    POST_EFFECT_PATH =
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Post_ForTimeStop_White.DA_Fx_Group_Post_ForTimeStop_White",
    SCREEN_EFFECT_PATH =
    "/Game/Aki/Effect/DataAsset/ScreenDA/SD_Fight/Bigworld/DA_Fx_Screen_ForTimeStop_White.DA_Fx_Screen_ForTimeStop_White";
class BattleTimeDilationButton extends FormationExtraButton_1.FormationExtraButton {
    constructor() {
        super(...arguments), this.x8c = void 0, this.D8c = void 0, this.s2d = void 0, this.a2d = void 0, this
            .h2d = void 0, this.O0m = void 0, this.UiLevelSequence = void 0, this.q6d = 0, this.Lod = 0, this
            .mit = 0, this.dit = 0, this.l2d = !1, this.XQd = !1, this._2d = (t, e) => {
                this.GetActive() && 0 === e && this.u2d()
            }, this.jYe = () => {
                this.u2d()
            }, this.lqt = () => {
                this.cNu()
            }, this.UPi = () => {
                if (this.o1h()) {
                    switch (ModelManager_1.ModelManager.BattleUiModel.CurrentTimeDilationSkillState) {
                        case 0:
                            this.l2d = !1, this.s2d?.SetUIActive(!1), this.PlayShowAnim();
                            break;
                        case 1:
                            this.l2d = !1, this.s2d?.SetUIActive(!1), this.PlayLoopAnim(), this.Mtm();
                            break;
                        case 2:
                            this.l2d = !0, this.s2d?.SetUIActive(!0), this.dit = ModelManager_1.ModelManager
                                .BattleUiModel.TimeDilationCoolDownStartTime, this.mit = ModelManager_1
                                .ModelManager.BattleUiModel.TimeDilationSkillCdTime, this.PlayCloseAnim()
                    }
                    this.G6d()
                }
            }, this.F6d = (t, e) => {
                5 === t && this.N6d(e)
            }, this.FQe = t => {
                "FightPhotographView" === t && (this.XQd = !0, this.UPi())
            }, this.$Ge = t => {
                "FightPhotographView" === t && (this.XQd = !1, this.UPi())
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([0, UE.UIItem], [1, UE.UIExtendToggle], [
            2, UE.UIItem
        ], [3, UE.UISprite], [4, UE.UIText]), Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([
            5, UE.UIItem
        ]), this.ComponentRegisterInfos.push([6, UE.UIItem]))
    }
    async OnBeforeStartAsync() {
        var t;
        Info_1.Info.IsInTouch() || (t = this.GetItem(5), this.x8c = new CombineKeyItem_1.CombineKeyItem,
            await this.x8c.CreateByActorAsync(t.GetOwner()), this.x8c.SetUiActive(!1), t = this.GetItem(6),
            this.D8c = new CombineKeyItem_1.CombineKeyItem, await this.D8c.CreateByActorAsync(t.GetOwner()),
            this.D8c.SetUiActive(!1))
    }
    OnBeforeCreateImplement() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    OnStart() {
        super.OnStart(), Info_1.Info.IsInTouch() || (this.x8c?.RefreshAction(InputMappingsDefine_1
                .actionMappings.Link大招), this.D8c?.RefreshAction(InputMappingsDefine_1.actionMappings
                .Link大招), this.cNu()), this.s2d = this.GetItem(2), this.a2d = this.GetSprite(3), this.h2d = this
            .GetText(4), this.O0m = this.GetExtendToggle(1), this.O0m?.OnPointDownCallBack.Bind(this.jYe), this
            .q6d = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils
                .DefaultTransformDouble, POST_EFFECT_PATH, "BattleTimeDilationButton_effect", void 0, 3, void 0,
                this.F6d, void 0, !0), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(
                InputMappingsDefine_1.actionMappings.Link大招, this._2d)
    }
    OnShowBattleChildView() {
        super.OnShowBattleChildView(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .BattleUiTimeDilationStateChanged, this.UPi), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .CloseView, this.$Ge), this.UPi()
    }
    OnHideBattleChildView() {
        super.OnHideBattleChildView(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .BattleUiTimeDilationStateChanged, this.UPi), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .CloseView, this.$Ge), this.l2d = !1
    }
    Tick(t) {
        var e, i;
        !this.l2d || this.mit <= 0 || (i = (e = this.mit - Time_1.Time.WorldTime * TimeUtil_1.TimeUtil
            .Millisecond + this.dit) / this.mit, this.a2d?.SetFillAmount(i), this.h2d?.SetText(e
            .toFixed(1)))
    }
    u2d() {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 57, "[BattleTimeDilationButton]"), this.o1h())
            switch (ModelManager_1.ModelManager.BattleUiModel.CurrentTimeDilationSkillState) {
                case 0:
                    ModelManager_1.ModelManager.BattleUiModel.SetTimeDilationState(1);
                    break;
                case 1:
                    ModelManager_1.ModelManager.BattleUiModel.SetTimeDilationState(2);
                    break;
                case 2:
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "PhotoFightTimeSlowNotReady")
            }
    }
    X2d() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 57, "[BattleTimeDilationButton]ClearAction"), this
            .o1h() && (this.q6d && (EffectSystem_1.EffectSystem.StopEffectById(this.q6d,
                    "[BattleTimeDilationButton]ClearAction", !0), this.q6d = 0), this.Lod && (ModelManager_1
                    .ModelManager.ScreenEffectModel?.EndScreenEffect(this.Lod), this.Lod = 0), 1 ===
                ModelManager_1.ModelManager.BattleUiModel.CurrentTimeDilationSkillState) && ModelManager_1
            .ModelManager.BattleUiModel.SetTimeDilationState(2)
    }
    Mtm() {
        var t = new LogReportDefine_1.FightPhotoTimeDilationLogEvent,
            e = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData()
            .GetCurrentLevelData();
        t.inst_id = e.InstanceId, t.inst_diff = e.IsDifficulty ? 1 : 0, t.trace_id = ModelManager_1.ModelManager
            .CreatureModel.GetSceneTraceId()
            .toString(), LogReportController_1.LogReportController.LogReport(t)
    }
    o1h() {
        return !!ModelManager_1.ModelManager.BattleUiModel
    }
    PlayShowAnim() {
        this.UiLevelSequence.HasSequenceNameInPlaying("Start") || (this.UiLevelSequence.IsInSequence() && this
            .UiLevelSequence.StopPrevSequence(!1, !0), this.UiLevelSequence.PlaySequence("Start", !1))
    }
    PlayLoopAnim() {
        this.UiLevelSequence.HasSequenceNameInPlaying("Loop") || (this.UiLevelSequence.IsInSequence() && this
            .UiLevelSequence.StopPrevSequence(!1, !0), this.UiLevelSequence.PlaySequence("Loop", !1))
    }
    PlayCloseAnim() {
        this.UiLevelSequence.HasSequenceNameInPlaying("Close") || (this.UiLevelSequence.IsInSequence() && this
            .UiLevelSequence.StopPrevSequence(!1, !0), this.UiLevelSequence.PlaySequence("Close", !1))
    }
    cNu() {
        this.x8c?.SetUiActive(Info_1.Info.IsInKeyBoard()), this.D8c?.SetUiActive(Info_1.Info.IsInGamepad())
    }
    OnBeforeDestroy() {
        this.X2d(), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(
            InputMappingsDefine_1.actionMappings.Link大招, this._2d)
    }
    G6d() {
        this.N6d(this.q6d), this.V6d()
    }
    N6d(t) {
        if (EffectSystem_1.EffectSystem.IsValid(t) && this.o1h())
            if (this.XQd) EffectSystem_1.EffectSystem.SetEffectHidden(t, !0);
            else switch (ModelManager_1.ModelManager.BattleUiModel.CurrentTimeDilationSkillState) {
                case 1:
                    EffectSystem_1.EffectSystem.ReplayEffect(t, "[BattleTimeDilationButton.ReplayEffect]"),
                        EffectSystem_1.EffectSystem.SetEffectHidden(t, !1);
                    break;
                case 0:
                case 2:
                    EffectSystem_1.EffectSystem.SetEffectHidden(t, !0)
            }
    }
    V6d() {
        this.Lod && ModelManager_1.ModelManager.ScreenEffectModel?.EndScreenEffect(this.Lod), this.o1h() && !
            this.XQd && 1 === ModelManager_1.ModelManager.BattleUiModel.CurrentTimeDilationSkillState && (this
                .Lod = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(SCREEN_EFFECT_PATH))
    }
}
exports.BattleTimeDilationButton = BattleTimeDilationButton;
//# sourceMappingURL=BattleTimeDilationButton.js.map
