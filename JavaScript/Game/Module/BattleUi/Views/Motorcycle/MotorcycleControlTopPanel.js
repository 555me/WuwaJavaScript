"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleControlTopPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TouchUiEditApplyHelper_1 = require("../../../../InputSettings/TouchUiEdit/TouchUiEditApplyHelper"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    MovieModeUtil_1 = require("../../../MovieMode/MovieModeUtil"),
    BattleVisibleChildView_1 = require("../BattleChildView/BattleVisibleChildView"),
    BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer"),
    actionNameList = [InputMappingsDefine_1.actionMappings.载具音乐上一首, InputMappingsDefine_1.actionMappings.载具音乐播放暂停, InputMappingsDefine_1.actionMappings.载具音乐下一首];
class MotorcycleControlTopPanel extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.SPe = void 0, this.pJm = !1, this.EJm = void 0, this.IJm = 0, this.TJm = 0, this.bJm = 0, this.RJm = 0, this.wJm = .1, this.LJm = 1e3, this.PJm = 1e3, this.AJm = 0, this.qmf = void 0, this.dJs = [], this.xGf = 0, this.BGf = -1, this.eut = !1, this.q$i = void 0, this.DJm = () => {
            this.kGf(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.OpenMusicPlayerView()
        }, this.UJm = () => {
            this.kGf(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!1)
        }, this.xJm = () => {
            this.kGf(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!0)
        }, this.BJm = e => {
            this.kGf(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.CheckIsEnable() ? (e = 1 === e, 0 < ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() ? !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() != e && (e ? ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.ResumeMusic() : ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PauseMusic()) : ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!0)) : this.FJm()
        }, this.kJm = (e, t) => {
            this.J_f()
        }, this.Bff = e => {
            this.FJm(), this.$5f()
        }, this.JPm = () => {
            this.qJm(), this.FJm()
        }, this.lqt = () => {
            this.ZAf()
        }, this.RZe = e => {
            this.ZAf()
        }, this.bMe = (e, t) => {
            ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.CheckIsEnable() && 0 === t && (e === InputMappingsDefine_1.actionMappings.载具音乐上一首 ? this.UJm() : e === InputMappingsDefine_1.actionMappings.载具音乐下一首 ? this.xJm() : e === InputMappingsDefine_1.actionMappings.载具音乐播放暂停 && (1 === (t = this.GetExtendToggle(4)).GetToggleState() ? t.SetToggleState(0, !0) : t.SetToggleState(1, !0)))
        }, this.Omf = (e, t) => {
            this.qmf && MovieModeUtil_1.MovieModeUtil.ApplyAspectOffsetToUi(this.qmf, e, t)
        }, this.qGf = e => {
            this.OGf(e)
        }, this.FXf = e => {
            2 === e && this.RCd()
        }
    }
    async Init(e, t) {
        this.InitChildType(37), await this.CreateByResourceIdAsync(t, e), this.Initialize(), await this.InitializeAsync(), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && this.ShowBattleVisibleChildView()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIExtendToggle],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UINiagara]
        ], this.eut = Info_1.Info.IsInTouch(), this.eut || (this.ComponentRegisterInfos.push([11, UE.UIItem]), this.ComponentRegisterInfos.push([12, UE.UIItem]), this.ComponentRegisterInfos.push([13, UE.UIItem])), this.BtnBindInfo = [
            [0, this.DJm],
            [3, this.UJm],
            [5, this.xJm]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        this.eut || ((e = []).push(this.VBf(this.GetItem(11))), e.push(this.VBf(this.GetItem(12))), e.push(this.VBf(this.GetItem(13))), await Promise.all(e))
    }
    async VBf(e) {
        var t = new InputMultiKeyItem_1.InputMultiKeyItem(!0);
        this.dJs.push(t), await t.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnStart() {
        this.Fmf(), this.Eah.InitTweenAnim(8, this.GetItem(8)), this.Eah.InitTweenAnim(9, this.GetItem(9)), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.EJm = this.GetText(2), this.IJm = this.GetItem(1).GetWidth(), this.wJm = CommonParamById_1.configCommonParamById.GetFloatConfig("MusicTitleScrollSpeed"), this.LJm = CommonParamById_1.configCommonParamById.GetFloatConfig("MusicTitleScrollSpeed"), this.PJm = CommonParamById_1.configCommonParamById.GetFloatConfig("MusicTitleScrollEndTime"), this.GetUiNiagara(10).SetUIActive(!1), this.qJm(), this.FJm(), this.$5f(), this.J_f(), this.ZAf(), this.HBf(), this.OGf(ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.HudColorState), this.eut && this.RCd(), this.Ore()
    }
    OnShowBattleChildViewPanel() {
        this.pJm = !0
    }
    OnHideBattleChildViewPanel() {}
    OnBeforeShow() {
        super.OnBeforeShow(), ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(2, !0)
    }
    OnAfterShow() {
        var e = ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() ? "MovieIn" : "Start";
        this.SPe?.PlayLevelSequenceByName(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorMusicPlayerShow), this.kGf()
    }
    async OnBeforeHideAsync() {
        var e;
        ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(2, !1), ModelManager_1.ModelManager.BattleUiModel.GetBattleUiAlpha() <= 0 || (e = ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode(), this.q$i = new CustomPromise_1.CustomPromise, this.SPe?.PlaySequencePurely(e ? "MovieOut" : "Close", !1, !1, this.q$i), await this.q$i.Promise, this.q$i = void 0)
    }
    OnAutoDestroy() {
        super.OnAutoDestroy(), this.q$i && (this.q$i.SetResult(!0), this.q$i = void 0)
    }
    OnBeforeDestroy() {
        this.Eah.Clear(), this.SPe && (this.SPe.Clear(), this.SPe = void 0), this.kre()
    }
    Ore() {
        this.GetExtendToggle(4).OnStateChange.Add(this.BJm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiBossStateAreaChanged, this.kJm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorSwitchMusic, this.JPm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorMusicEnableStateChanged, this.Bff), this.eut ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTouchUiEditSave, this.FXf) : (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiPressMotorcycleCombineButtonChanged, this.RZe), InputDistributeController_1.InputDistributeController.BindActions(actionNameList, this.bMe)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeAspectOffsetApply, this.Omf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.qGf)
    }
    kre() {
        this.GetExtendToggle(4).OnStateChange.Remove(this.BJm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiBossStateAreaChanged, this.kJm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorSwitchMusic, this.JPm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorMusicEnableStateChanged, this.Bff), this.eut ? EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTouchUiEditSave, this.FXf) : (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiPressMotorcycleCombineButtonChanged, this.RZe), InputDistributeController_1.InputDistributeController.UnBindActions(actionNameList, this.bMe)), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeAspectOffsetApply, this.Omf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.qGf)
    }
    $5f() {
        this.SetVisible(2, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable)
    }
    ZAf() {
        var e;
        Info_1.Info.IsInGamepad() ? (e = ModelManager_1.ModelManager.SkillButtonUiModel.GetGamepadDataByType(1)?.GetIsPressCombineButton() ?? !1, this.GetItem(6).SetUIActive(e)) : this.GetItem(6).SetUIActive(!1)
    }
    qJm() {
        var e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId();
        0 < e ? (e = ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(e).Title, this.GetText(2).ShowTextNew(e)) : this.GetText(2).SetText(""), this.jJm()
    }
    FJm() {
        let e = !1;
        0 < ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() && (e = !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable), this.GetExtendToggle(4).SetToggleState(e ? 1 : 0), this.pJm = !1
    }
    jJm() {
        this.bJm = 1, this.EJm.SetAnchorOffsetX(0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "MotorcycleSpeedUI ResetMusicTitleScroll")
    }
    J_f() {
        var e = 2 <= ModelManager_1.ModelManager.BattleUiModel.GetBossStateAreaType();
        this.SetVisible(1, e)
    }
    HBf() {
        if (!this.eut)
            for (let e = 0; e < this.dJs.length; e++) {
                var t = this.dJs[e],
                    i = actionNameList[e];
                t.RefreshByActionOrAxis({
                    ActionOrAxisName: i
                }, !0)
            }
    }
    Tick(e) {
        if (this.IsShowOrShowing) {
            switch (this.pJm && this.FJm(), this.bJm) {
                case 1:
                    this.RJm -= e, this.RJm <= 0 && (this.RJm = this.PJm, this.TJm = this.EJm.GetWidth(), this.TJm > this.IJm ? (this.bJm = 2, this.AJm = 0) : this.bJm = 0);
                    break;
                case 2:
                    this.AJm -= e * this.wJm;
                    var t = this.IJm - this.TJm;
                    this.AJm <= t && (this.AJm = t, this.bJm = 3), this.EJm.SetAnchorOffsetX(this.AJm);
                    break;
                case 3:
                    this.RJm -= e, this.RJm <= 0 && (this.RJm = this.LJm, this.bJm = 1, this.EJm.SetAnchorOffsetX(0))
            }
            this.GGf(e)
        }
    }
    Fmf() {
        var e = this.GetItem(7);
        e && (this.qmf = {
            UiItem: e,
            OriginalOffset: Vector2D_1.Vector2D.Create(e.GetAnchorOffsetX(), e.GetAnchorOffsetY()),
            OffsetWidthDirection: 0,
            OffsetHeightDirection: -1
        }, this.Omf(ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode(), ControllerHolder_1.ControllerHolder.MovieModeController.GetAspectOffset()))
    }
    OGf(e) {
        2 !== e && this.xGf !== e && (1 === (this.xGf = e) ? (this.SPe?.StopSequenceByKey("TurnBlue"), this.SPe?.PlaySequencePurely("TurnGreen")) : (this.SPe?.StopSequenceByKey("TurnGreen"), this.SPe?.PlaySequencePurely("TurnBlue")))
    }
    GGf(e) {
        this.BGf < 0 || (this.BGf -= e, this.BGf <= 0 && (this.BGf = -1, this.Eah.StopTweenAnim(9), this.Eah.PlayTweenAnim(8)))
    }
    kGf() {
        -1 === this.BGf && (this.Eah.StopTweenAnim(8), this.Eah.PlayTweenAnim(9)), this.BGf = 5e3
    }
    RCd() {
        TouchUiEditApplyHelper_1.TouchUiEditApplyHelper.ApplyCommonTouchUiEditData(2, this, "UiItem_MotorcycleControlTopEdit")
    }
}
exports.MotorcycleControlTopPanel = MotorcycleControlTopPanel;
//# sourceMappingURL=MotorcycleControlTopPanel.js.map