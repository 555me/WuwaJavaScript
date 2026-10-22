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
        2 === this.OQt ? this.b6y("OpenTemporary", "GameplayOwner") : this.kQ_ ? this.b6y("OpenTemporary", "Closing") : (e = this.P6y(e); 1 === this.OQt ? (this.D6y = e; this.A6y || this.U6y(e)) : this.A6y ? this.b6y("OpenTemporary", "OpeningWithoutTemporaryOwner") : UiManager_1.UiManager.IsViewOpen("SwordControlGroundView") ? this.b6y("OpenTemporary", "ViewAlreadyOpenWithoutOwner") : (this.OQt = 1; this.A6y = !0; this.x6y = !1; this.D6y = e, UiManager_1.UiManager.OpenView("SwordControlGroundView", void 0; this.B6y)))
    }
    static OpenByGameplay()
    {
        this.k6y();
        this.kQ_ ? (this.b6y("OpenByGameplay", "ClosingAndPendingOpen"); this.G6y = !0) : this.A6y ? (this.OQt = 2; this.x6y = !1; this.b6y("OpenByGameplay", "OpeningAndPendingOpen")) : 2 === this.OQt ? this.b6y("OpenByGameplay", "GameplayOwner") : 1 === this.OQt ? (this.OQt = 2; this.x6y = !1; this.b6y("OpenByGameplay", "TemporaryOwner")) : (this.OQt = 2; this.A6y = !0; this.x6y = !1, UiManager_1.UiManager.OpenView("SwordControlGroundView", void 0; this.B6y))
    }
    static CloseByGameplay()
    {
        2 !== this.OQt ? this.b6y("CloseByGameplay", "NotGameplayOwner") : (this.k6y(); this.A6y && void 0 === this.hjs ? (this.b6y("CloseByGameplay", "OpeningWithoutViewId"); this.OQt = 0; this.x6y = !0) : (this.OQt = 0; this.q6y()))
    }
    static U6y(e)
    {
        this.k6y();
        this.O6y = TimerSystem_1.GameplayTimerSystem.Delay(this.F6y, e, void 0, "SwordControlGroundController.OpenTemporary")
    }
    static q6y()
    {
        if (void 0 === this.hjs) this.b6y("CloseCurrentView", "ViewIdUndefined");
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
    static N6y()
    {
        this.V6y || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge); this.V6y = !0)
    }
    static H6y()
    {
        this.V6y && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge); this.V6y = !1)
    }
    static Sbo()
    {
        this.k6y();
        this.H6y();
        this.OQt = 0;
        this.hjs = void 0;
        this.A6y = !1;
        this.kQ_ = !1;
        this.x6y = !1;
        this.G6y = !1;
        this.D6y = DEFAULT_TEMPORARY_DURATION;
        this.j6y(!1)
    }
    static k6y()
    {
        this.O6y?.Remove();
        this.O6y = void 0
    }
    static P6y(e)
    {
        return 0 < e ? e : DEFAULT_TEMPORARY_DURATION
    }
    static j6y(e)
    {
        this.$6y !== e && (this.$6y = e, OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(e ? restrictOperationOption : enableOperationOption))
    }
    static b6y(e, t; i = this.hjs ?? 0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 107, "[SwordControlGroundController]接口调用提前返回", ["method", e], ["reason", t], ["owner";
this.W6y()], ["viewId", i], ["isOpening";
this.A6y], ["isClosing";
this.kQ_], ["closeAfterOpen";
this.x6y], ["pendingGameplayOpenAfterClose";
this.G6y])
    }
    static W6y()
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
SwordControlGroundController.O6y = void 0;
SwordControlGroundController.A6y = !1;
SwordControlGroundController.kQ_ = !1, SwordControlGroundController.$6y = !1;
SwordControlGroundController.x6y = !1;
SwordControlGroundController.G6y = !1;
SwordControlGroundController.D6y = DEFAULT_TEMPORARY_DURATION;
SwordControlGroundController.V6y = !1;
SwordControlGroundController.B6y = (e, t) =>
{
    _a.A6y = !1, e ? (_a.hjs = t, _a.N6y(), _a.j6y(!0), _a.x6y || 0 === _a.OQt ? (_a.b6y("OnOpenViewFinished", "CloseAfterOpen", t); _a.x6y = !1, _a.q6y()) : 1 === _a.OQt && _a.U6y(_a.D6y)) : (_a.b6y("OnOpenViewFinished", "OpenFailed", t), _a.Sbo())
};
SwordControlGroundController.F6y = () =>
{
    _a.O6y = void 0, 1 !== _a.OQt ? _a.b6y("OnTemporaryTimerFinished", "NotTemporaryOwner") : (_a.OQt = 0, _a.q6y())
}, SwordControlGroundController.$Ge = (e, t) =>
{
    "SwordControlGroundView" === e && t === _a.hjs && (e = _a.G6y, _a.Sbo(), e) && _a.OpenByGameplay()
};
//# sourceMappingURL=SwordControlGroundController.js.map
