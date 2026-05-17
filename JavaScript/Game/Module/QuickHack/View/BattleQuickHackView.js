"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleQuickHackView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    InputManager_1 = require("../../../Ui/Input/InputManager"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    QuickHackController_1 = require("../QuickHackController"),
    QuickHackDefine_1 = require("../QuickHackDefine"),
    QuickHackViewBase_1 = require("./QuickHackViewBase");
class BattleQuickHackView extends QuickHackViewBase_1.QuickHackViewBase {
    constructor() {
        super(...arguments), this.cvp = 0, this.dvp = 0, this.mvp = 0, this.tXC = () => {
            this.Trp()
        }, this.iXC = () => {
            this.Rrp()
        }, this.rXC = () => {
            this.Lrp(!0)
        }, this.oXC = () => {
            this.brp()
        }, this.x$C = void 0, this.B$C = void 0, this.k$C = void 0, this.nFC = (e, i) => {
            InputManager_1.InputManager.IsShowMouseCursor() || (0 === i ? this.Trp() : this.Rrp())
        }, this.aFC = (e, i) => {
            0 === i ? this.Lrp(!1) : this.brp()
        }, this.cci = (e, i) => {
            0 !== i && QuickHackController_1.QuickHackController.SelectNextSkill(i < 0, !1)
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
            [25, UE.UISprite]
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
            default:
                return -1
        }
    }
    RefreshInput(e) {
        e ? ((e = this.GetButton(17)).OnPointDownCallBack.Bind(this.tXC), e.OnPointUpCallBack.Bind(this.iXC), e.OnPointCancelCallBack.Bind(this.iXC), (e = this.GetButton(18)).OnPointDownCallBack.Bind(this.rXC), e.OnPointUpCallBack.Bind(this.oXC), e.OnPointCancelCallBack.Bind(this.oXC), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui左键点击, this.nFC), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.WheelAxis, this.cci), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘R手柄X, this.aFC)) : ((e = this.GetButton(17)).OnPointDownCallBack.Unbind(), e.OnPointUpCallBack.Unbind(), e.OnPointCancelCallBack.Unbind(), (e = this.GetButton(18)).OnPointDownCallBack.Unbind(), e.OnPointUpCallBack.Unbind(), e.OnPointCancelCallBack.Unbind(), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui左键点击, this.nFC), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.WheelAxis, this.cci), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘R手柄X, this.aFC))
    }
    OnStart() {
        this.cvp = CommonParamById_1.configCommonParamById.GetIntConfig(QuickHackDefine_1.QUICK_HACK_AUTO_USE_SKILL_LONG_PRESS) ?? 0, this.dvp = CommonParamById_1.configCommonParamById.GetIntConfig(QuickHackDefine_1.QUICK_HACK_TRY_EXIT_LONG_PRESS) ?? 0, this.mvp = CommonParamById_1.configCommonParamById.GetIntConfig(QuickHackDefine_1.QUICK_HACK_FORCE_EXIT_LONG_PRESS) ?? 0, super.OnStart()
    }
    aXC() {
        this.B$C?.Remove(), this.dvp <= 0 || (this.B$C = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.B$C = void 0, QuickHackController_1.QuickHackController.CheckAnySkillCanUse() || QuickHackController_1.QuickHackController.InteractFinish()
        }, this.dvp))
    }
    Trp() {
        QuickHackController_1.QuickHackController.CheckRamEnoughUseAnySkill() ? (this.UseCurrentSkill() && QuickHackController_1.QuickHackController.SelectNextSkill(!0, !0), this.aXC(), this.cvp <= 0 || (this.x$C = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            QuickHackController_1.QuickHackController.CheckRamEnoughUseAnySkill() ? (this.UseCurrentSkill() && this.aXC(), QuickHackController_1.QuickHackController.SelectNextSkill(!0, !0)) : (this.x$C?.Remove(), this.x$C = void 0, QuickHackController_1.QuickHackController.InteractFinish())
        }, this.cvp))) : QuickHackController_1.QuickHackController.InteractFinish()
    }
    Rrp() {
        this.x$C?.Remove(), this.x$C = void 0, this.B$C?.Remove(), this.B$C = void 0
    }
    Lrp(e) {
        QuickHackController_1.QuickHackController.CheckRamEnoughUseAnySkill() ? this.k$C || this.mvp <= 0 || (this.k$C = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.k$C = void 0, QuickHackController_1.QuickHackController.InteractFinish()
        }, this.mvp)) : e && QuickHackController_1.QuickHackController.InteractFinish()
    }
    brp() {
        this.k$C?.Remove(), this.k$C = void 0
    }
}
exports.BattleQuickHackView = BattleQuickHackView;
//# sourceMappingURL=BattleQuickHackView.js.map