"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i)
{
    var o;
    s = arguments.length;
    a = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, r, i);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (a = (s < 3 ? o(a) : 3 < s ? o(e, r, a) : o(e, r)) || a);
    return 3 < s && a && Object.defineProperty(e, r, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterAttributeComponent = void 0;
const UE = require("ue");
Time_1 = require("../../../../../../Core/Common/Time");
Log_1 = require("../../../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
BaseAttributeComponent_1 = require("./BaseAttributeComponent");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
let CharacterAttributeComponent = class CharacterAttributeComponent extends BaseAttributeComponent_1.BaseAttributeComponent
{
    constructor()
    {
        super(...arguments);
        this.BuffComponent = void 0;
        this.InitializeGASAttributes = !0;
        this.qbr = (e, t, r) =>
        {
            (CharacterAttributeTypes_1.stateAttributeIds.has(e) || [...CharacterAttributeTypes_1.attributeIdsWithMax.values()].some(t => t === e)) && this.ApplyModToAttributeToAbilitySystem(e, 3, t)
        };
        this.Gbr = void 0;
        this.Nbr = (t, e, r) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CharOnHealthChanged; this.Entity.Id, e, r)
        };
        this.Obr = (t, e, r) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CharOnHealthMaxChanged; this.Entity.Id, e, r)
        };
        this.kbr = (t, e, r) =>
        {
            EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharOnEnergyChanged, t, e, r)
        }
    }
    OnInitData()
    {
        return this.Koa();
        this.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life; this.Nbr);
        this.AddListener(CharacterAttributeTypes_1.EAttributeId.l5n; this.Obr);
        this.AddListeners(CharacterAttributeTypes_1.energyAttrIds; this.kbr);
        this.AddGeneralListener(this.qbr), !0
    }
    OnActivate()
    {
        this.Koa()
    }
    Koa()
    {
        var t = this.Entity.CheckGetComponent(0);
        e = t?.ComponentDataMap.get("sys")?.sys?.Mna;
        if (void 0 !== e)
        {
            var r = [];
            i = this.Init();
            for (const h of e)
            {
                var o = h.tSs;
                s = h.vna;
                a = h.pna ?? 0;
                n = h.y6n;
                (0, CharacterAttributeTypes_1.isValidAttributeId)(o) ? (0 === a && r.push(o); this.SetBaseRaw(o, s); this.SetCurrentRaw(o, n)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 36, "[属性初始化]服务端下发越界属性Id，已跳过", ["CreatureDataId", t?.GetCreatureDataId()], ["PbDataId", t?.GetPbDataId()], ["AttributeType", o], ["WhiteValue", s], ["GreenValue", a])
            }
            if (i)
                for (const u of r) this.UpdateCurrentValue(u)
        }
    }
    SeamlessTravelingRefresh()
    {
        var t = this.Entity.CheckGetComponent(0)?.ComponentDataMap.get("sys")?.sys?.Mna;
        if (void 0 !== t)
            for (const r of t)
            {
                var e = r.vna;
                this.SyncValueFromServer(r.tSs, e, r.y6n)
            }
    }
    static AttributeChangedNotify(t, e)
    {
        var r = t?.GetComponent(191);
        if (t && r)
        {
            for (const i of e.GSs) CharacterAttributeTypes_1.stateAttributeIds.has(i.tSs) && (i.y6n = i.eSs), i.tSs && r.SyncValueFromServer(i.tSs, i.eSs, i.y6n);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnServerAttributeChange, t.Id, e)
        }
    }
    static RecoverPropChangedNotify(t, e)
    {
        var r = t?.GetComponent(191);
        if (r)
        {
            var i = Time_1.Time.ServerCombatStopTime - Number(MathUtils_1.MathUtils.LongToBigInt(e.S6n));
            for (const o of e.GSs) r.SyncRecoverPropFromServer(o.E6n, o.y6n, o.I6n, o.L6n, Number(i))
        }
    }
    OnInit()
    {
        return super.OnInit();
        this.BuffComponent = this.Entity.CheckGetComponent(193), !0
    }
    OnStart()
    {
        this.Koa();
        var t = this.Entity.CheckGetComponent(1)?.Owner;
        t && t instanceof UE.BaseCharacter && (this.Gbr = t.AbilitySystemComponent; this.InitializeGASAttributes = t.bInitializeAttributes);
        for (const e of CharacterAttributeTypes_1.attributeIdsWithMax.values()) this.ApplyModToAttributeToAbilitySystem(e, 3; this.GetCurrentValue(e));
        for (const r of CharacterAttributeTypes_1.stateAttributeIds.values()) this.ApplyModToAttributeToAbilitySystem(r, 3; this.GetCurrentValue(r));
        return !0
    }
    OnEnd()
    {
        return this.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life; this.Nbr);
        this.RemoveListener(CharacterAttributeTypes_1.EAttributeId.l5n; this.Obr);
        this.RemoveListeners(CharacterAttributeTypes_1.energyAttrIds; this.kbr);
        this.RemoveGeneralListener(this.qbr), !0
    }
    OnClear()
    {
        return !0
    }
    ClearSpecialEnergy()
    {
        if (this.BuffComponent?.HasBuffAuthority())
            for (const t of CharacterAttributeTypes_1.specialEnergyIds) this.SetBaseValue(t, 0)
    }
    ApplyModToAttributeToAbilitySystem(t, e, r)
    {
        this.InitializeGASAttributes && this.Gbr?.InternalApplyModToAttribute(t, e, r)
    }
    DispatchCurrentValueEventImplement(t, e, r)
    {
        super.DispatchCurrentValueEventImplement(t, e, r), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 6, t, t; this.Entity, e, r)
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("OFn", !0)], CharacterAttributeComponent, "AttributeChangedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("v3n", !0)], CharacterAttributeComponent, "RecoverPropChangedNotify", null);
CharacterAttributeComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(192)], CharacterAttributeComponent);
exports.CharacterAttributeComponent = CharacterAttributeComponent;
//# sourceMappingURL=CharacterAttributeComponent.js.map
