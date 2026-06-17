"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQuickHackView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    QuickHackController_1 = require("../QuickHackController"),
    QuickHackDefine_1 = require("../QuickHackDefine"),
    QuickHackViewBase_1 = require("./QuickHackViewBase");
class CommonQuickHackView extends QuickHackViewBase_1.QuickHackViewBase {
    constructor() {
        super(...arguments), this.wrp = () => {
            this.UseCurrentSkill(), QuickHackController_1.QuickHackController.CheckRamEnoughUseAnySkill() ||
                QuickHackController_1.QuickHackController.InteractFinish()
        }, this.Ezu = () => {
            QuickHackController_1.QuickHackController.InteractFinish()
        }, this.k9a = () => {
            QuickHackController_1.QuickHackController.LookAtNextEnableLockTarget(!0)
        }, this.N9a = () => {
            QuickHackController_1.QuickHackController.LookAtNextEnableLockTarget(!1)
        }, this.cci = (e, r) => {
            var t;
            0 !== r && (t = ModelManager_1.ModelManager.QuickHackModel.CurrentSkillList) && 0 !== t
                .length && (AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1
                        .QUICK_HACK_AUDIO_COMMON_SELECT_SKILL), QuickHackController_1.QuickHackController
                    .SelectNextSkill(r < 0, !1))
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
            [14, UE.UIButtonComponent],
            [15, UE.UIButtonComponent],
            [16, UE.UIButtonComponent],
            [17, UE.UIButtonComponent],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIText],
            [23, UE.UISprite],
            [24, UE.UISprite],
            [25, UE.UISprite],
            [26, UE.UISprite],
            [27, UE.UISprite],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem]
        ], this.BtnBindInfo = [
            [14, this.wrp],
            [15, this.Ezu],
            [16, this.k9a],
            [17, this.N9a]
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
                return 21;
            case 12:
                return 22;
            case 11:
                return 23;
            case 13:
                return 20;
            case 14:
                return 24;
            case 15:
                return 25;
            case 16:
                return 26;
            case 17:
                return 27;
            case 18:
                return 28;
            case 19:
                return 29;
            default:
                return -1
        }
    }
    RefreshInput(e) {
        e ? ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.WheelAxis, this.cci) : ControllerHolder_1.ControllerHolder
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.WheelAxis, this.cci)
    }
    OnUpdateCurrentSkillCanUse(e) {
        this.GetButton(14)
            .SetSelfInteractive(e)
    }
    GetSelectSkillAudioPath() {
        return QuickHackDefine_1.QUICK_HACK_AUDIO_COMMON_SELECT_SKILL
    }
    GetSkillItems() {
        var e = [];
        return e.push(this.GetItem(6)), e.push(this.GetItem(30)), e.push(this.GetItem(31)), e.push(this.GetItem(
            32)), e
    }
}
exports.CommonQuickHackView = CommonQuickHackView;
//# sourceMappingURL=CommonQuickHackView.js.map
