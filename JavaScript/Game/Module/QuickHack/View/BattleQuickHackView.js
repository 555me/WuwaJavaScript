"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleQuickHackView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    QuickHackController_1 = require("../QuickHackController"),
    QuickHackDefine_1 = require("../QuickHackDefine"),
    BattleQuickHackLongPressItem_1 = require("./BattleQuickHackLongPressItem"),
    QuickHackViewBase_1 = require("./QuickHackViewBase");
class BattleQuickHackView extends QuickHackViewBase_1.QuickHackViewBase {
    constructor() {
        super(...arguments), this.Nl0 = void 0, this.kM0 = !1, this.qM0 = void 0, this.tSp = 0, this.iSp = 0,
            this.cci = (e, i) => {
                0 !== i && (AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1
                        .QUICK_HACK_AUDIO_BATTLE_SELECT_SKILL), QuickHackController_1.QuickHackController
                    .SelectNextSkill(i < 0, !1))
            }, this.Trp = () => {
                QuickHackController_1.QuickHackController.CheckRamEnoughUseAnySkill() ? (this
                .UseCurrentSkill() && QuickHackController_1.QuickHackController.SelectNextSkill(!0, !0),
                    this.GM0()) : QuickHackController_1.QuickHackController.InteractFinish()
            }, this.Rrp = () => {
                this.Nl0?.StopLongPress(), this.qM0?.Remove(), this.qM0 = void 0
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIVerticalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UISprite],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UISprite],
            [17, UE.UIButtonComponent],
            [18, UE.UIButtonComponent],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UISprite],
            [23, UE.UISprite],
            [24, UE.UISprite],
            [25, UE.UISprite],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [34, UE.UIItem],
            [35, UE.UIItem]
        ]
    }
    GetUiComponentType(e) {
        switch (e) {
            case 0:
                return 2;
            case 1:
                return 5;
            case 2:
                return 0;
            case 3:
                return 3;
            case 4:
                return 4;
            case 5:
                return 8;
            case 6:
                return 10;
            case 7:
                return 13;
            case 8:
                return 11;
            case 9:
                return 12;
            case 10:
                return 14;
            case 12:
                return 15;
            case 11:
                return 16;
            case 13:
                return 21;
            case 14:
                return 22;
            case 15:
                return 23;
            case 16:
                return 24;
            case 17:
                return 25;
            case 18:
                return 27;
            case 19:
                return 29;
            default:
                return -1
        }
    }
    RefreshInput(e) {
        e ? ((e = this.GetButton(17))
            .OnPointDownCallBack.Bind(this.Trp), e.OnPointUpCallBack.Bind(this.Rrp), e.OnPointCancelCallBack
            .Bind(this.Rrp), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.WheelAxis, this.cci)) : ((e = this.GetButton(17))
            .OnPointDownCallBack.Unbind(), e.OnPointUpCallBack.Unbind(), e.OnPointCancelCallBack.Unbind(),
            ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1
                .axisMappings.WheelAxis, this.cci))
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.Nl0 = new BattleQuickHackLongPressItem_1
            .BattleQuickHackLongPressItem, await this.Nl0.CreateThenShowByActorAsync(this.GetItem(26)
                .GetOwner())
    }
    OnStart() {
        this.tSp = CommonParamById_1.configCommonParamById.GetIntConfig(QuickHackDefine_1
                .QUICK_HACK_AUTO_USE_SKILL_LONG_PRESS) ?? 0, this.iSp = CommonParamById_1.configCommonParamById
            .GetIntConfig(QuickHackDefine_1.QUICK_HACK_TRY_EXIT_LONG_PRESS) ?? 0, this.GetButton(18)
            .RootUIComp.SetUIActive(!1), super.OnStart()
    }
    OnBeforeShow() {
        super.OnBeforeShow();
        var e = ModelManager_1.ModelManager.QuickHackModel.TargetSelector?.GetLockTargetInfo();
        this.kM0 = void 0 !== e && void 0 !== e.HackType, this.OM0(this.kM0)
    }
    OnTick(e) {
        super.OnTick(e), this.Nl0?.Update(e);
        e = ModelManager_1.ModelManager.QuickHackModel.TargetSelector?.GetLockTargetInfo(), e = void 0 !== e &&
            void 0 !== e.HackType;
        this.kM0 !== e && (this.kM0 = e, this.OM0(e))
    }
    GetSelectSkillAudioPath() {
        return QuickHackDefine_1.QUICK_HACK_AUDIO_BATTLE_SELECT_SKILL
    }
    UseCurrentSkill() {
        var e = super.UseCurrentSkill();
        return e && AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1.QUICK_HACK_AUDIO_BATTLE_USE_SKILL), e
    }
    GetSkillItems() {
        var e = [];
        return e.push(this.GetItem(6)), e.push(this.GetItem(30)), e.push(this.GetItem(31)), e.push(this.GetItem(
            32)), e.push(this.GetItem(33)), e.push(this.GetItem(34)), e.push(this.GetItem(35)), e
    }
    GetInputDistributeTags() {
        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag,
            InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput
            .CameraRotationTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag,
            InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag
        ]
    }
    OM0(e) {
        this.Nl0?.SetActive(!e), this.GetItem(28)
            .SetUIActive(e), this.qM0 && this.GM0()
    }
    GM0() {
        if (this.Nl0?.StopLongPress(), this.qM0?.Remove(), this.qM0 = void 0, this.kM0) return this.tSp <= 0 ?
            void 0 : void(this.qM0 = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                QuickHackController_1.QuickHackController.CheckAnySkillCanUse() ? (this
                    .UseCurrentSkill(), QuickHackController_1.QuickHackController
                    .SelectNextSkill(!0, !0)) : (this.qM0?.Remove(), this.qM0 = void 0,
                    QuickHackController_1.QuickHackController.InteractFinish())
            }, this.tSp));
        this.iSp <= 0 || (this.Nl0?.StartLongPress(this.iSp), this.qM0 = TimerSystem_1.GameplayTimerSystem
            .Delay(() => {
                this.qM0 = void 0, QuickHackController_1.QuickHackController.CheckAnySkillCanUse() ||
                    QuickHackController_1.QuickHackController.InteractFinish()
            }, this.iSp))
    }
}
exports.BattleQuickHackView = BattleQuickHackView;
//# sourceMappingURL=BattleQuickHackView.js.map
