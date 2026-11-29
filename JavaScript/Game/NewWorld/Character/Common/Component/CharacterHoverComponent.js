"use strict";
var CharacterHoverComponent_1;
__decorate = this && this.__decorate || function (e, t, o, r)
{
    var i;
    n = arguments.length;
    s = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(i = e[h]) && (s = (n < 3 ? i(s) : 3 < n ? i(t, o, s) : i(t, o)) || s);
    return 3 < n && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterHoverComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TickProcessSystem_1 = require("../../../../../Core/Tick/TickProcessSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
CustomMovementDefine_1 = require("./Move/CustomMovementDefine");
ALLOWED_MOVEMENT_MODES = new Set([3]);
ALLOWED_CUSTOM_MOVEMENT_MODES = new Set([CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_LEISURE, CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_KITE, CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE, CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_HOVER, CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_JET_FLIGHT]);
let CharacterHoverComponent = CharacterHoverComponent_1 = class CharacterHoverComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Hte = void 0;
        this.o4o = void 0;
        this.InputComponent = void 0;
        this.geS = void 0;
        this.feS = new Map;
        this.CeS = 0;
        this.HFl = void 0;
        this.Xrn = (e, t, o, r, i) =>
        {
            this.peS(), (6 === o ? ALLOWED_CUSTOM_MOVEMENT_MODES.has(i) : ALLOWED_MOVEMENT_MODES.has(o)) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 6, "[CharacterHoverComponent] Hover不允许移动状态", ["mode", o], ["custom", i]); 0 === this.CeS && (this.CeS = TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(5, !0; this.veS)))
        };
        this.veS = () =>
        {
            this.CeS = 0;
            this.yeS() || this.EnterHoverState()
        }
    }
    OnStart()
    {
        return this.Hte = this.Entity.CheckGetComponent(3);
        this.o4o = this.Entity.CheckGetComponent(197);
        this.InputComponent = this.Entity.CheckGetComponent(71);
        this.geS = this.o4o?.CharacterMovement?.KuroRegisterCustomMovementExtension(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_HOVER, UE.KuroCustomMovementHover.StaticClass(), !1);
        this.geS.bDebugLog = !0;
        this.geS.bDebugDraw = !0;
        this.SeS(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.yeS() || this.EnterHoverState();
        this.peS(), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn), 0 !== this.CeS && (TickProcessSystem_1.TickProcessSystem.UnregisterTickProcess(this.CeS); this.CeS = 0);
        this.MeS();
        this.Hte = void 0;
        this.o4o = void 0, !(this.InputComponent = void 0)
    }
    OnActivate()
    {
        var e;
        t = this.Entity.GetComponent(200);
        t && this.geS && ((e = this.ilS()) ? t.RegisterConfig(this.geS.HoverConfigHelper; this.geS, e) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "[CharacterHoverComponent] CustomMovmentDataTable 无效，跳过配置注册"))
    }
    ilS()
    {
        var e = this.o4o?.DefaultMovementDataReadonly?.CustomMovementDTMap.Get(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_HOVER);
        if (void 0 !== e) return e.ToAssetPathName()
    }
    OnEnable()
    {
        this.EeS()
    }
    OnTick(e)
    {
        this.EeS()
    }
    EeS()
    {
        if (this.geS)
        {
            var t = CharacterHoverComponent_1.IeS;
            t.DeepCopy(this.Hte.InputDirectProxy);
            let e = 0;
            this.InputComponent.IsJumpPressing && (e += 1);
            this.InputComponent.IsDropPressing && --e, 0 !== e && this.o4o && (this.o4o.GravityUp.Multiply(e, CharacterHoverComponent_1.TeS), t.AdditionEqual(CharacterHoverComponent_1.TeS));
            this.geS.SetDirectionInput(t.ToUeVectorOld());
            this.geS.SetFacingInput(this.Hte.InputQuatProxy.ToUeQuat())
        }
    }
    SeS()
    {
        for (const t of CharacterHoverComponent_1.ReS)
        {
            var e = this.Entity.GetComponent(t)?.Disable("CharacterHoverComponent");
            void 0 !== e && this.feS.set(t, e)
        }
    }
    MeS()
    {
        for (var [e, t] of this.feS) this.Entity.GetComponent(e)?.Enable(t, "CharacterHoverComponent");
        this.feS.clear()
    }
    yeS()
    {
        var e = this.o4o?.CharacterMovement;
        return !e || (6 === e.MovementMode ? ALLOWED_CUSTOM_MOVEMENT_MODES.has(e.CustomMovementMode) : ALLOWED_MOVEMENT_MODES.has(e.MovementMode))
    }
    LeS()
    {
        var e = this.o4o?.CharacterMovement;
        return !!e && 6 === e.MovementMode && e.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_HOVER
    }
    peS()
    {
        var e = this.LeS();
        t = void 0 !== this.HFl;
        e && t ? (this.Enable(this.HFl, "CharacterHoverComponent自身进入Hover模式"); this.HFl = void 0) : e || t || (this.HFl = this.Disable("CharacterHoverComponent自身离开Hover模式"))
    }
    EnterHoverState(e = "CharacterHoverComponent")
    {
        this.Hte.Actor.KuroSetMovementMode(
        {
            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_HOVER,
            Context: e
        })
    }
};
CharacterHoverComponent.ReS = [86, 88, 38, 68];
CharacterHoverComponent.IeS = Vector_1.Vector.Create(0, 0, 0);
CharacterHoverComponent.TeS = Vector_1.Vector.Create(0, 0, 0);
CharacterHoverComponent = CharacterHoverComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(198)], CharacterHoverComponent);
exports.CharacterHoverComponent = CharacterHoverComponent;
//# sourceMappingURL=CharacterHoverComponent.js.map
