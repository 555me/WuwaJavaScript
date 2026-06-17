"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleControlTopPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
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
    BattleVisibleChildView_1 = require("../BattleChildView/BattleVisibleChildView"),
    BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer"),
    actionNameList = [InputMappingsDefine_1.actionMappings.载具音乐上一首, InputMappingsDefine_1.actionMappings.载具音乐播放暂停,
        InputMappingsDefine_1.actionMappings.载具音乐下一首
    ];
class MotorcycleControlTopPanel extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.SPe =
            void 0, this.otf = !1, this.ltf = void 0, this._tf = 0, this.utf = 0, this.ctf = 0, this.dtf = 0,
            this.mtf = .1, this.ftf = 1e3, this.gtf = 1e3, this.Ctf = 0, this.dJs = [], this.X6f = 0, this
            .Y6f = -1, this.eut = !1, this.b0g = !1, this.q$i = void 0, this.ptf = () => {
                this.z6f(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController
                    .OpenMusicPlayerView()
            }, this.vtf = () => {
                this.z6f(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!
                    1)
            }, this.ytf = () => {
                this.z6f(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!
                    0)
            }, this.Stf = t => {
                this.z6f(), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController
                .CheckIsEnable() ? (t = 1 === t, 0 < ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                        .GetCurPlayMusicId() ? !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                        .GetIsPause() != t && (t ? ControllerHolder_1.ControllerHolder
                            .MotorcycleMusicPlayerController.ResumeMusic() : ControllerHolder_1.ControllerHolder
                            .MotorcycleMusicPlayerController.PauseMusic()) : ControllerHolder_1.ControllerHolder
                        .MotorcycleMusicPlayerController.QuickPlayMusic(!0), this.R0g(t)) : this.btf()
            }, this.Mtf = (t, e) => {
                this.udf()
            }, this.wCf = t => {
                this.btf(), this.SQf()
            }, this.CUm = () => {
                this.Etf(), this.btf()
            }, this.lqt = () => {
                this.Dqf()
            }, this.RZe = t => {
                this.Dqf()
            }, this.bMe = (t, e) => {
                ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && ControllerHolder_1
                    .ControllerHolder.MotorcycleMusicPlayerController.CheckIsEnable() && 0 === e && (t ===
                        InputMappingsDefine_1.actionMappings.载具音乐上一首 ? this.vtf() : t === InputMappingsDefine_1
                        .actionMappings.载具音乐下一首 ? this.ytf() : t === InputMappingsDefine_1.actionMappings
                        .载具音乐播放暂停 && (1 === (e = this.GetExtendToggle(4))
                            .GetToggleState() ? e.SetToggleState(0, !0) : e.SetToggleState(1, !0)))
            }, this.J6f = t => {
                this.Z6f(t)
            }, this.Eug = t => {
                2 === t && this.RCd()
            }
    }
    async Init(t, e) {
        this.InitChildType(38), await this.CreateByResourceIdAsync(e, t), this.Initialize(), await this
            .InitializeAsync(), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && this
            .ShowBattleVisibleChildView()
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
        ], this.eut = Info_1.Info.IsInTouch(), this.eut || (this.ComponentRegisterInfos.push([11, UE
                .UIItem]), this.ComponentRegisterInfos.push([12, UE.UIItem]), this.ComponentRegisterInfos
            .push([13, UE.UIItem])), this.BtnBindInfo = [
            [0, this.ptf],
            [3, this.vtf],
            [5, this.ytf]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        this.eut || ((t = [])
            .push(this.UNf(this.GetItem(11))), t.push(this.UNf(this.GetItem(12))), t.push(this.UNf(this
                .GetItem(13))), await Promise.all(t))
    }
    async UNf(t) {
        var e = new InputMultiKeyItem_1.InputMultiKeyItem(!0);
        this.dJs.push(e), await e.CreateThenShowByActorAsync(t.GetOwner())
    }
    OnStart() {
        this.Eah.InitTweenAnim(8, this.GetItem(8)), this.Eah.InitTweenAnim(9, this.GetItem(9)), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.ltf = this.GetText(2), this._tf =
            this.GetItem(1)
            .GetWidth(), this.mtf = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MusicTitleScrollSpeed"), this.ftf = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MusicTitleScrollBeginTime"), this.gtf = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MusicTitleScrollEndTime"), this.Etf(), this.btf(), this.SQf(), this.udf(), this.Dqf(), this
            .xNf(), this.Z6f(ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.HudColorState), this
            .eut && this.RCd(), this.Ore()
    }
    OnShowBattleChildViewPanel() {
        this.otf = !0
    }
    OnHideBattleChildViewPanel() {}
    OnBeforeShow() {
        super.OnBeforeShow(), ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(2, !0)
    }
    OnAfterShow() {
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() ? "MovieIn" : "Start";
        this.SPe?.PlayLevelSequenceByName(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnMotorMusicPlayerShow), this.z6f()
    }
    async OnBeforeHideAsync() {
        var t;
        ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(2, !1), ModelManager_1.ModelManager
            .BattleUiModel.GetBattleUiAlpha() <= 0 || (t = ModelManager_1.ModelManager.AutoPilotModel
                ?.GetIsInMovieMode(), this.q$i = new CustomPromise_1.CustomPromise, this.SPe
                ?.PlaySequencePurely(t ? "MovieOut" : "Close", !1, !1, this.q$i), await this.q$i.Promise, this
                .q$i = void 0)
    }
    OnAutoDestroy() {
        super.OnAutoDestroy(), this.q$i && (this.q$i.SetResult(!0), this.q$i = void 0)
    }
    OnBeforeDestroy() {
        this.Eah.Clear(), this.SPe && (this.SPe.Clear(), this.SPe = void 0), this.kre()
    }
    Ore() {
        this.GetExtendToggle(4)
            .OnStateChange.Add(this.Stf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .BattleUiBossStateAreaChanged, this.Mtf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnMotorSwitchMusic, this.CUm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnMotorMusicEnableStateChanged, this.wCf), this.eut ? EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnTouchUiEditSave, this.Eug) : (EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.BattleUiPressMotorcycleCombineButtonChanged, this.RZe),
                InputDistributeController_1.InputDistributeController.BindActions(actionNameList, this.bMe)),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this
                .J6f)
    }
    kre() {
        this.GetExtendToggle(4)
            .OnStateChange.Remove(this.Stf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .BattleUiBossStateAreaChanged, this.Mtf), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnMotorSwitchMusic, this.CUm), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnMotorMusicEnableStateChanged, this.wCf), this.eut ? EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnTouchUiEditSave, this.Eug) : (EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.BattleUiPressMotorcycleCombineButtonChanged, this.RZe),
                InputDistributeController_1.InputDistributeController.UnBindActions(actionNameList, this.bMe)),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged,
                this.J6f)
    }
    SQf() {
        this.SetVisible(2, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable)
    }
    Dqf() {
        var t;
        Info_1.Info.IsInGamepad() ? (t = ModelManager_1.ModelManager.SkillButtonUiModel.GetGamepadDataByType(1)
                ?.GetIsPressCombineButton() ?? !1, this.GetItem(6)
                .SetUIActive(t)) : this.GetItem(6)
            .SetUIActive(!1)
    }
    Etf() {
        var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId();
        0 < t ? (t = ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(t)
                .Title, this.GetText(2)
                .ShowTextNew(t)) : this.GetText(2)
            .SetText(""), this.Ptf()
    }
    btf() {
        let t = !1;
        0 < ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() && (t = !ModelManager_1
                .ModelManager.MotorcycleMusicPlayerModel.GetIsPause() && ModelManager_1.ModelManager
                .MotorcycleMusicPlayerModel.IsEnable), this.GetExtendToggle(4)
            .SetToggleState(t ? 1 : 0), this.R0g(t), this.otf = !1
    }
    R0g(t) {
        this.b0g !== t && (this.b0g = t, this.GetUiNiagara(10)
            .SetUIActive(t), t ? this.SPe?.PlaySequencePurely("Loop") : this.SPe?.StopSequenceByKey("Loop"))
    }
    Ptf() {
        this.ctf = 1, this.ltf.SetAnchorOffsetX(0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
            "MotorcycleSpeedUI ResetMusicTitleScroll")
    }
    udf() {
        var t = 2 <= ModelManager_1.ModelManager.BattleUiModel.GetBossStateAreaType();
        this.SetVisible(1, t)
    }
    xNf() {
        if (!this.eut)
            for (let t = 0; t < this.dJs.length; t++) {
                var e = this.dJs[t],
                    i = actionNameList[t];
                e.RefreshByActionOrAxis({
                    ActionOrAxisName: i
                }, !0)
            }
    }
    Tick(t) {
        if (this.IsShowOrShowing) {
            switch (this.otf && this.btf(), this.ctf) {
                case 1:
                    this.dtf -= t, this.dtf <= 0 && (this.dtf = this.gtf, this.utf = this.ltf.GetWidth(), this
                        .utf > this._tf ? (this.ctf = 2, this.Ctf = 0) : this.ctf = 0);
                    break;
                case 2:
                    this.Ctf -= t * this.mtf;
                    var e = this._tf - this.utf;
                    this.Ctf <= e && (this.Ctf = e, this.ctf = 3), this.ltf.SetAnchorOffsetX(this.Ctf);
                    break;
                case 3:
                    this.dtf -= t, this.dtf <= 0 && (this.dtf = this.ftf, this.ctf = 1, this.ltf
                        .SetAnchorOffsetX(0))
            }
            this.e7f(t)
        }
    }
    Z6f(t) {
        2 !== t && this.X6f !== t && (1 === (this.X6f = t) ? (this.SPe?.StopSequenceByKey("TurnBlue"), this.SPe
            ?.PlaySequencePurely("TurnGreen")) : (this.SPe?.StopSequenceByKey("TurnGreen"), this.SPe
            ?.PlaySequencePurely("TurnBlue")))
    }
    e7f(t) {
        this.Y6f < 0 || (this.Y6f -= t, this.Y6f <= 0 && (this.Y6f = -1, this.Eah.StopTweenAnim(9), this.Eah
            .PlayTweenAnim(8)))
    }
    z6f() {
        -1 === this.Y6f && (this.Eah.StopTweenAnim(8), this.Eah.PlayTweenAnim(9)), this.Y6f = 5e3
    }
    RCd() {
        TouchUiEditApplyHelper_1.TouchUiEditApplyHelper.ApplyCommonTouchUiEditData(2, this,
            "UiItem_MotorcycleControlTopEdit")
    }
}
exports.MotorcycleControlTopPanel = MotorcycleControlTopPanel;
//# sourceMappingURL=MotorcycleControlTopPanel.js.map
