"use strict";
var __decorate = this && this.__decorate || function (t, e, o, s) {
    var i, n = arguments.length,
        r = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, o) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(i = t[a]) && (r = (n < 3 ? i(r) : 3 < n ? i(e, o, r) : i(e, o)) ||
            r);
    return 3 < n && r && Object.defineProperty(e, o, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleKuroFastCollisionComponent = void 0;
const RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    BaseKuroFastCollisionComponent_1 = require("./BaseKuroFastCollisionComponent");
let RoleKuroFastCollisionComponent = class RoleKuroFastCollisionComponent extends BaseKuroFastCollisionComponent_1
    .BaseKuroFastCollisionComponent {
        constructor() {
            super(...arguments), this.TagComp = void 0, this.THC = !1, this.RHC = !1, this.ldt = [], this.Z4r = !1,
                this.LHC = (t, e) => {
                    this.THC = e, this.bHC()
                }, this.wHC = (t, e) => {
                    this.RHC = e, this.bHC()
                }
        }
        CanDodge() {
            return this.THC && !this.RHC
        }
        OnStart() {
            return this.TagComp = this.Entity.GetComponent(221), super.OnStart()
        }
        OnStartKuroFastCollision() {
            this.Z4r || (this.Z4r = !0, this.TagComp && (this.THC = this.TagComp.HasTag(-549410347), this.RHC = this
                .TagComp.HasTag(-1221493771), this.eyf(-549410347, this.LHC), this.eyf(-1221493771, this
                    .wHC), this.CanDodge()) && this.bHC())
        }
        OnStopKuroFastCollision() {
            this.Z4r && (this.Z4r = !1, this.FYe())
        }
        eyf(t, e) {
            this.TagComp && (t = this.TagComp.ListenForTagAddOrRemove(t, e), this.ldt.push(t))
        }
        FYe() {
            if (this.ldt) {
                for (const t of this.ldt) t.EndTask();
                this.ldt.length = 0
            }
        }
        bHC() {
            var t = ModelManager_1.ModelManager.BulletModel.GetBulletHitWorldEntityManager();
            t && t.SetEntityCanDodge(this.Entity.Id, this.CanDodge())
        }
    };
RoleKuroFastCollisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(365)],
    RoleKuroFastCollisionComponent), exports.RoleKuroFastCollisionComponent = RoleKuroFastCollisionComponent;
//# sourceMappingURL=RoleKuroFastCollisionComponent.js.map
