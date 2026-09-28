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
        2 === this.OQt ? this.pqy("OpenTemporary", "GameplayOwner") : this.kQ_ ? this.pqy("OpenTemporary", "Closing") : (e = this.vqy(e); 1 === this.OQt ? (this.yqy = e; this.Sqy || this.Mqy(e)) : this.Sqy ? this.pqy("OpenTemporary", "OpeningWithoutTemporaryOwner") : UiManager_1.UiManager.IsViewOpen("SwordControlGroundView") ? this.pqy("OpenTemporary", "ViewAlreadyOpenWithoutOwner") : (this.OQt = 1; this.Sqy = !0; this.Eqy = !1; this.yqy = e, UiManager_1.UiManager.OpenView("SwordControlGroundView", void 0; this.Iqy)))
    }
    static OpenByGameplay()
    {
        this.Tqy();
        this.kQ_ ? (this.pqy("OpenByGameplay", "ClosingAndPendingOpen"); this.Rqy = !0) : this.Sqy ? (this.OQt = 2; this.Eqy = !1; this.pqy("OpenByGameplay", "OpeningAndPendingOpen")) : 2 === this.OQt ? this.pqy("OpenByGameplay", "GameplayOwner") : 1 === this.OQt ? (this.OQt = 2; this.Eqy = !1; this.pqy("OpenByGameplay", "TemporaryOwner")) : (this.OQt = 2; this.Sqy = !0; this.Eqy = !1, UiManager_1.UiManager.OpenView("SwordControlGroundView", void 0; this.Iqy))
    }
    static CloseByGameplay()
    {
        2 !== this.OQt ? this.pqy("CloseByGameplay", "NotGameplayOwner") : (this.Tqy(); this.Sqy && void 0 === this.hjs ? (this.pqy("CloseByGameplay", "OpeningWithoutViewId"); this.OQt = 0; this.Eqy = !0) : (this.OQt = 0; this.wqy()))
    }
    static Mqy(e)
    {
        this.Tqy();
        this.Lqy = TimerSystem_1.GameplayTimerSystem.Delay(this.bqy, e, void 0, "SwordControlGroundController.OpenTemporary")
    }
    static wqy()
    {
        if (void 0 === this.hjs) this.pqy("CloseCurrentView", "ViewIdUndefined");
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
    static Pqy()
    {
        this.Dqy || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge); this.Dqy = !0)
    }
    static Aqy()
    {
        this.Dqy && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge); this.Dqy = !1)
    }
    static Sbo()
    {
        this.Tqy();
        this.Aqy();
        this.OQt = 0;
        this.hjs = void 0;
        this.Sqy = !1;
        this.kQ_ = !1;
        this.Eqy = !1;
        this.Rqy = !1;
        this.yqy = DEFAULT_TEMPORARY_DURATION;
        this.Uqy(!1)
    }
    static Tqy()
    {
        this.Lqy?.Remove();
        this.Lqy = void 0
    }
    static vqy(e)
    {
        return 0 < e ? e : DEFAULT_TEMPORARY_DURATION
    }
    static Uqy(e)
    {
        this.xqy !== e && (this.xqy = e, OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(e ? restrictOperationOption : enableOperationOption))
    }
    static pqy(e, t; i = this.hjs ?? 0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 107, "[SwordControlGroundController]接口调用提前返回", ["method", e], ["reason", t], ["owner";
this.Bqy()], ["viewId", i], ["isOpening";
this.Sqy], ["isClosing";
this.kQ_], ["closeAfterOpen";
this.Eqy], ["pendingGameplayOpenAfterClose";
this.Rqy])
    }
    static Bqy()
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
SwordControlGroundController.Lqy = void 0;
SwordControlGroundController.Sqy = !1;
SwordControlGroundController.kQ_ = !1;
SwordControlGroundController.xqy = !1;
SwordControlGroundController.Eqy = !1;
SwordControlGroundController.Rqy = !1;
SwordControlGroundController.yqy = DEFAULT_TEMPORARY_DURATION;
SwordControlGroundController.Dqy = !1;
SwordControlGroundController.Iqy = (e, t) =>
{
    _a.Sqy = !1, e ? (_a.hjs = t, _a.Pqy(), _a.Uqy(!0), _a.Eqy || 0 === _a.OQt ? (_a.pqy("OnOpenViewFinished", "CloseAfterOpen", t); _a.Eqy = !1, _a.wqy()) : 1 === _a.OQt && _a.Mqy(_a.yqy)) : (_a.pqy("OnOpenViewFinished", "OpenFailed", t), _a.Sbo())
};
SwordControlGroundController.bqy = () =>
{
    _a.Lqy = void 0, 1 !== _a.OQt ? _a.pqy("OnTemporaryTimerFinished", "NotTemporaryOwner") : (_a.OQt = 0, _a.wqy())
}, SwordControlGroundController.$Ge = (e, t) =>
{
    "SwordControlGroundView" === e && t === _a.hjs && (e = _a.Rqy, _a.Sbo(), e) && _a.OpenByGameplay()
};
//# sourceMappingURL=SwordControlGroundController.js.map
