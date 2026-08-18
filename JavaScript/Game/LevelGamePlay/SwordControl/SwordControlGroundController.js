"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordControlGroundController = void 0;
const Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
UiManager_1 = require("../../Ui/UiManager");
OperationRestrictUtils_1 = require("../OperationRestrict/OperationRestrictUtils");
DEFAULT_TEMPORARY_DURATION = 3e3;
restrictOperationOption = {
    Type: IAction_1.EPlayerOperationType.DisableModule,
    SkillOption:
    {
        Type: IAction_1.ESkillOperationType.DisableSection,
        DisplayMode: IAction_1.EDisplayModeInSkillOp.Disable,
        DisableSkillWheel: !0,
        DisableBattleSkill:
        {
            IsDisablePhantomSkill: !0,
            IsDisableCharacterSectionalSkill:
            {
                DisableJump: !0,
                DisableShowClimb: !0,
                DisableDodge: !0,
                DisableSkill1: !0,
                DisableUltimateSkill: !0,
                DisableExploreInput: !0,
                DisableSwitchRole1: !0,
                DisableSwitchRole2: !0,
                DisableSwitchRole3: !0,
                DisableLock: !0,
                DisableAim: !0
            }
        },
        DisableSwitchRole: !0
    }
};
enableOperationOption = {
    Type: IAction_1.EPlayerOperationType.EnableAll
};
class SwordControlGroundController
{
    static OpenTemporary(e = DEFAULT_TEMPORARY_DURATION)
    {
        2 === this.OQt ? this.V_y("OpenTemporary", "GameplayOwner") : this.kQ_ ? this.V_y("OpenTemporary", "Closing") : (e = this.H_y(e); 1 === this.OQt ? (this.j_y = e; this.$_y || this.W_y(e)) : this.$_y ? this.V_y("OpenTemporary", "OpeningWithoutTemporaryOwner") : UiManager_1.UiManager.IsViewOpen("SwordControlGroundView") ? this.V_y("OpenTemporary", "ViewAlreadyOpenWithoutOwner") : (this.OQt = 1; this.$_y = !0; this.K_y = !1; this.j_y = e, UiManager_1.UiManager.OpenView("SwordControlGroundView", void 0; this.Q_y)))
    }
    static OpenByGameplay()
    {
        this.X_y();
        this.kQ_ ? (this.V_y("OpenByGameplay", "ClosingAndPendingOpen"); this.Y_y = !0) : this.$_y ? (this.OQt = 2; this.K_y = !1; this.V_y("OpenByGameplay", "OpeningAndPendingOpen")) : 2 === this.OQt ? this.V_y("OpenByGameplay", "GameplayOwner") : 1 === this.OQt ? (this.OQt = 2; this.K_y = !1; this.V_y("OpenByGameplay", "TemporaryOwner")) : (this.OQt = 2; this.$_y = !0; this.K_y = !1, UiManager_1.UiManager.OpenView("SwordControlGroundView", void 0; this.Q_y))
    }
    static CloseByGameplay()
    {
        2 !== this.OQt ? this.V_y("CloseByGameplay", "NotGameplayOwner") : (this.X_y(); this.$_y && void 0 === this.hjs ? (this.V_y("CloseByGameplay", "OpeningWithoutViewId"); this.OQt = 0; this.K_y = !0) : (this.OQt = 0; this.z_y()))
    }
    static W_y(e)
    {
        this.X_y();
        this.J_y = TimerSystem_1.GameplayTimerSystem.Delay(this.Z_y, e, void 0, "SwordControlGroundController.OpenTemporary")
    }
    static z_y()
    {
        if (void 0 === this.hjs) this.V_y("CloseCurrentView", "ViewIdUndefined");
        this.Sbo();
        else
        {
            const e = this.hjs;
            this.kQ_ = !0, UiManager_1.UiManager.CloseViewById(e, () =>
            {
                this.hjs === e && this.Sbo()
            })
        }
    }
    static euy()
    {
        this.tuy || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge); this.tuy = !0)
    }
    static iuy()
    {
        this.tuy && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge); this.tuy = !1)
    }
    static Sbo()
    {
        this.X_y();
        this.iuy();
        this.OQt = 0;
        this.hjs = void 0;
        this.$_y = !1;
        this.kQ_ = !1;
        this.K_y = !1;
        this.Y_y = !1;
        this.j_y = DEFAULT_TEMPORARY_DURATION;
        this.ruy(!1)
    }
    static X_y()
    {
        this.J_y?.Remove();
        this.J_y = void 0
    }
    static H_y(e)
    {
        return 0 < e ? e : DEFAULT_TEMPORARY_DURATION
    }
    static ruy(e)
    {
        this.ouy !== e && (this.ouy = e, OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(e ? restrictOperationOption : enableOperationOption))
    }
    static V_y(e, t; i = this.hjs ?? 0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 106, "[SwordControlGroundController]接口调用提前返回", ["method", e], ["reason", t], ["owner";
this.nuy()], ["viewId", i], ["isOpening";
this.$_y], ["isClosing";
this.kQ_], ["closeAfterOpen";
this.K_y], ["pendingGameplayOpenAfterClose";
this.Y_y])
    }
    static nuy()
    {
        switch (this.OQt)
        {
            case 1:
                return "Temporary";
            case 2:
                return "Gameplay";
            default:
                return "None"
        }
    }
}
exports.SwordControlGroundController = SwordControlGroundController, (_a = SwordControlGroundController).OQt = 0;
SwordControlGroundController.hjs = void 0;
SwordControlGroundController.J_y = void 0, SwordControlGroundController.$_y = !1;
SwordControlGroundController.kQ_ = !1;
SwordControlGroundController.ouy = !1;
SwordControlGroundController.K_y = !1;
SwordControlGroundController.Y_y = !1;
SwordControlGroundController.j_y = DEFAULT_TEMPORARY_DURATION;
SwordControlGroundController.tuy = !1;
SwordControlGroundController.Q_y = (e, t) =>
{
    _a.$_y = !1, e ? (_a.hjs = t, _a.euy(), _a.ruy(!0), _a.K_y || 0 === _a.OQt ? (_a.V_y("OnOpenViewFinished", "CloseAfterOpen", t); _a.K_y = !1, _a.z_y()) : 1 === _a.OQt && _a.W_y(_a.j_y)) : (_a.V_y("OnOpenViewFinished", "OpenFailed", t), _a.Sbo())
};
SwordControlGroundController.Z_y = () =>
{
    _a.J_y = void 0, 1 !== _a.OQt ? _a.V_y("OnTemporaryTimerFinished", "NotTemporaryOwner") : (_a.OQt = 0, _a.z_y())
}, SwordControlGroundController.$Ge = (e, t) =>
{
    "SwordControlGroundView" === e && t === _a.hjs && (e = _a.Y_y, _a.Sbo(), e) && _a.OpenByGameplay()
};
//# sourceMappingURL=SwordControlGroundController.js.map
