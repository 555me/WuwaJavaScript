"use strict";
var __decorate = this && this.__decorate || function(t, e, r, o) {
    var i, n = arguments.length,
        s = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, r, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(i = t[h]) && (s = (n < 3 ? i(s) : 3 < n ? i(e, r, s) : i(e, r)) || s);
    return 3 < n && s && Object.defineProperty(e, r, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterFollowComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    SummonCfgById_1 = require("../../../../../Core/Define/ConfigQuery/SummonCfgById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../../Module/Phantom/PhantomUtil");
var EProtoSummonType = Protocol_1.Aki.Protocol.Summon.x3s;
let CharacterFollowComponent = class CharacterFollowComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.u1t = void 0, this.YCg = [], this.zCg = 0, this.PJl = !1
    }
    get AttributeSharerIds() {
        return this.YCg
    }
    OnStart() {
        return this.u1t = this.Entity.GetComponent(0), !0
    }
    OnActivate() {
        return this.fJs(), !0
    }
    OnEnd() {
        return this.RemoveFromAttributeHolder(), !0
    }
    JCg(t) {
        this.zCg = t, 0 !== this.zCg && (t = EntitySystem_1.EntitySystem.Get(this.zCg)?.GetComponent(103)) && this.Entity.GetComponent(43)?.ResetRoleGrowComponent(t)
    }
    GetRoleActor() {
        var t = EntitySystem_1.EntitySystem.Get(this.zCg);
        if (t?.Valid) return t.GetComponent(1).Owner
    }
    GetAttributeSharerActors() {
        var t = this.YCg,
            e = UE.NewArray(UE.Actor);
        if (t)
            for (const o of t) {
                var r = EntitySystem_1.EntitySystem.Get(o);
                r?.Valid && (r = r.GetComponent(1).Owner) && e.Add(r)
            }
        return e
    }
    SetAttributeSharerId(t) {
        -1 !== this.YCg.indexOf(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 22, "Add the Same Summon Id:", ["id", t]) : this.YCg.push(t)
    }
    RemoveFromAttributeHolder() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.u1t.GetSummonerId());
        t?.Valid && t.Entity.GetComponent(61)?.ZCg(this.Entity.Id)
    }
    GetAttributeHolder() {
        if (0 !== this.zCg) {
            var t = EntitySystem_1.EntitySystem.Get(this.zCg);
            if (t?.Valid) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "FollowComp role is inValid", ["Id", this.zCg], ["SelfId", this.u1t?.GetPbDataId()])
        }
    }
    GetAttributeHolderExceptVisionSummon() {
        if (!this.PJl) return this.GetAttributeHolder()
    }
    Reset(t = 0) {
        this.ZCg(t), this.zCg = 0
    }
    GetToRoleDistance() {
        var t;
        return this.zCg && (t = EntitySystem_1.EntitySystem.Get(this.zCg)) && this.Entity && this.Entity.GetComponent(1) && t.GetComponent(1) ? UE.VectorDouble.Dist(this.Entity.GetComponent(1).ActorLocation, t.GetComponent(1).ActorLocation) : -1
    }
    fJs() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.u1t.GetSummonerId());
        if (t?.Valid) {
            this.u1t.SummonType === EProtoSummonType.Proto_ESummonTypeConcomitantVision ? ((e = this.u1t.GetVisionComponent()) && (e = PhantomUtil_1.PhantomUtil.GetVisionData(e.VisionId)) && (this.PJl = 0 === e.类型), this.SetRelationship(t)) : this.u1t.SummonType === EProtoSummonType.Proto_ESummonTypeConcomitantCustom && this.u1t.SummonCfgId && SummonCfgById_1.configSummonCfgById.GetConfig(this.u1t.SummonCfgId)?.ShareDamage && this.SetRelationship(t);
            var e, r = this.Entity.GetComponent(217);
            if (r) switch (r.RemoveTag(-1615796724), this.u1t?.SummonType) {
                case EProtoSummonType.Proto_ESummonTypeConcomitantVision:
                    r.AddTag(-1885259054);
                    break;
                case EProtoSummonType.Proto_ESummonTypeConcomitantCustom:
                    r.AddTag(231190961);
                    break;
                case EProtoSummonType.Proto_ESummonTypeConcomitantPhantomRole:
                    r.AddTag(-260700306);
                    break;
                default:
                    EProtoSummonType.Proto_ESummonTypeDefault;
                    r.AddTag(1450201850)
            }
        }
    }
    ZCg(t) {
        0 !== t ? -1 !== (t = this.YCg.indexOf(t)) && this.YCg.splice(t, 1) : this.YCg = []
    }
    SetRelationship(t) {
        this.JCg(t.Id), t.Entity.GetComponent(61).SetAttributeSharerId(this.Entity.Id), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnCharacterSetMaster, t.Id)
    }
};
CharacterFollowComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(61)], CharacterFollowComponent), exports.CharacterFollowComponent = CharacterFollowComponent;
//# sourceMappingURL=CharacterFollowComponent.js.map