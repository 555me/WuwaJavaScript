"use strict";
var SceneBulletComponent_1, __decorate = this && this.__decorate || function (t, e, i, s) {
    var n, o = arguments.length,
        r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (r = (o < 3 ? n(r) : 3 < o ? n(e, i, r) : n(e, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneBulletComponent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    BulletController_1 = require("../Bullet/BulletController");
class BulletData {
    constructor(t, e) {
        this.BulletEntityId = void 0, this.BulletGroup = void 0, this.BulletTransform = void 0, this.BulletGroup =
            t, this.BulletTransform = e
    }
}
let SceneBulletComponent = SceneBulletComponent_1 = class SceneBulletComponent extends EntityComponent_1
.EntityComponent {
    constructor() {
        super(...arguments), this.M_n = !1, this.Qcn = !1, this.G2e = 0, this.Xcn = void 0, this.$cn = void 0,
            this.Ycn = void 0, this.vtn = void 0, this.Hte = void 0, this.zQf = void 0, this.JUn = void 0, this
            .V4l = !1, this.Jcn = !1, this.nye = () => {
                this.JQf(this.G2e)
            }, this.zcn = (t, e) => {
                e = e.Entity;
                if (this.M_n && e && (e.GetComponent(68) || e.GetComponent(168)))
                    if (this.Qcn = t) this.JQf(this.G2e);
                    else
                        for (const i of this.Ycn.keys()) this.ZQf(i)
            }, this.m1n = (t, e) => {
                if (this.G2e = t, this.M_n && e) {
                    (this.Qcn || this.Jcn) && this.JQf(this.G2e);
                    for (const i of this.Ycn.keys()) i !== this.G2e && this.ZQf(i)
                }
            }
    }
    OnInitData(t) {
        this.$cn = Vector_1.Vector.Create(0, 0, 0), this.Xcn = Vector_1.Vector.Create(0, 0, 0), this.Ycn =
            new Map;
        t = t.GetParam(SceneBulletComponent_1)[0];
        for (const s of t.BulletGroups) {
            var e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s.EntityState);
            this.Ycn.has(e) || this.Ycn.set(e, []), this.Ycn.get(e)
                .push(new BulletData(s, Transform_1.Transform.Create()))
        }
        var i = this.Entity.GetComponent(0)
            ?.ComponentDataMap.get("Kys");
        return this.JUn = MathUtils_1.MathUtils.LongToBigInt(i?.Kys?._Vn), this.V4l = t
            .DisableGenerateByRange ?? !1, this.zQf = this.Entity.GetComponent(353), EventSystem_1.EventSystem
            .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.m1n), !0
    }
    OnStart() {
        var t = this.Entity.GetComponent(93),
            e = (!this.V4l && t ? (this.vtn = t, this.vtn.AddOnEntityOverlapCallback(this.zcn)) : this.Jcn = !0,
                this.Entity.GetComponent(212));
        for (const i of this.Ycn.keys())
            if (e.HasTag(i)) {
                this.G2e = i;
                break
            } return !0
    }
    OnActivate() {
        return this.Hte = this.Entity.GetComponent(1), this.M_n = !0, void 0 !== Global_1.Global.BaseCharacter
            ?.CharacterActorComponent && ModelManager_1.ModelManager.GameModeModel.WorldDone ? this.Jcn && this
            .JQf(this.G2e) : this.Jcn && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this
                .nye), !0
    }
    OnTick(t) {
        this.eKf()
    }
    eKf() {
        if (ModelManager_1.ModelManager.GameModeModel.WorldDone && this.Ycn && this.zQf) {
            var t = this.zQf.GetVehicleTeamMember();
            if (t) {
                var e = this.Ycn.get(this.G2e);
                if (e && e.length)
                    for (const n of e) {
                        var i, s = n.BulletGroup?.CustomBulletLogic;
                        s && "TrafficBullet" === s.Type && (s = t.GetSpeed() >= s.MinSpeed, i = this.zQf
                            .IsInPerceptionRange(), s && i ? n.BulletEntityId || this.oZo(n) : this.HVo(n))
                    }
            }
        }
    }
    JQf(t) {
        if (this.Ycn) {
            t = this.Ycn.get(t);
            if (t && t.length)
                for (const i of t)
                    if (!i.BulletEntityId) {
                        if ("TrafficBullet" === i.BulletGroup?.CustomBulletLogic?.Type) {
                            if (!this.zQf) continue;
                            var e = this.zQf.GetVehicleTeamMember();
                            if (!e) continue;
                            if (e.GetSpeed() < i.BulletGroup.CustomBulletLogic.MinSpeed) continue
                        }
                        this.oZo(i) && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this
                            .nye) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone,
                            this.nye)
                    }
        }
    }
    oZo(t) {
        if (t.BulletEntityId) return !1;
        this.Zcn(t);
        var e = t.BulletGroup,
            i = t.BulletTransform;
        let s = void 0;
        e.Range && (this.$cn.Set(e.Range.X, e.Range.Y, e.Range.Z), s = {
            Size: this.$cn
        });
        var n = BulletController_1.BulletController.GetSceneBulletOwner();
        return n?.IsInit ? (((n = BulletController_1.BulletController.CreateBulletCustomTarget(n.Entity, e
                    .BulletId.toString(), i.ToUeTransform(), s, this.JUn))
                ?.GetComponent(183)
                ?.Owner)
            ?.IsValid() && ((i = BulletController_1.BulletController.GetActionCenter()
                    .CreateBulletActionInfo(14))
                .IsParentActor = !0, i.Actor = this.Hte.Owner, i.LocationRule = 1, i.RotationRule = 1, i
                .ScaleRule = 1, i.WeldSimulatedBodies = !1, BulletController_1.BulletController
                .GetActionRunner()
                .AddAction(n.GetBulletInfo(), i)), t.BulletEntityId = n?.Id, n || Log_1.Log.CheckError() &&
            Log_1.Log.Error("SceneItem", 42, "Bullet生成错误", ["BulletID", e.BulletId], [
                "当前Bullet的EntityState", e.EntityState
            ], ["EntityID", this.Entity.Id]), n?.Valid) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "SceneItem", 17, "Bullet生成错误, 找不到场景子弹owner", ["EntityID", this.Entity.Id]), !1)
    }
    ZQf(t) {
        if (this.Ycn.has(t) && 0 !== this.Ycn.get(t)
            .length)
            for (const e of this.Ycn.get(t)) this.HVo(e)
    }
    HVo(t) {
        var e;
        return !(!t.BulletEntityId || ((e = EntitySystem_1.EntitySystem.Get(t.BulletEntityId))
            ?.Valid && e.GetComponent(183)
            .Owner?.K2_DetachFromActor(1, 1, 1), BulletController_1.BulletController.DestroyBullet(t
                .BulletEntityId, !1), t.BulletEntityId = void 0))
    }
    Zcn(t) {
        t.BulletTransform = Transform_1.Transform.Create(), t.BulletTransform.FromUeTransform(this.Hte
            .ActorTransform), t.BulletGroup.Offset && (this.Xcn.Set(t.BulletGroup.Offset.X ?? 0, t
                .BulletGroup.Offset.Y ?? 0, t.BulletGroup.Offset.Z ?? 0), t.BulletTransform
            .TransformPositionNoScale(this.Xcn, this.Xcn), t.BulletTransform.SetLocation(this.Xcn))
    }
    OnEnd() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.nye) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WorldDone, this.nye), this.vtn?.RemoveOnEntityOverlapCallback(this
                .zcn);
        for (const t of this.Ycn.keys()) this.ZQf(t);
        return this.Ycn.clear(), this.M_n = !1, !(this.Qcn = !1)
    }
    OnClear() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
            .OnSceneItemStateChange, this.m1n) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
            EventDefine_1.EEventName.OnSceneItemStateChange, this.m1n), !0
    }
};
SceneBulletComponent = SceneBulletComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(156)],
    SceneBulletComponent), exports.SceneBulletComponent = SceneBulletComponent;
//# sourceMappingURL=SceneBulletComponent.js.map
