"use strict";
var __decorate = this && this.__decorate || function (t, e, s, i) {
    var o, r = arguments.length,
        n = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, s) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, s, i);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (n = (r < 3 ? o(n) : 3 < r ? o(e, s, n) : o(e, s)) ||
            n);
    return 3 < r && n && Object.defineProperty(e, s, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterKuroFastCollisionComponent = void 0;
const RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    KuroFastCollisionComponent_1 = require("./KuroFastCollisionComponent");
let CharacterKuroFastCollisionComponent = class CharacterKuroFastCollisionComponent extends KuroFastCollisionComponent_1
    .KuroFastCollisionComponent {
        constructor() {
            super(...arguments), this.TagComp = void 0, this.V5C = !1, this.H5C = !1, this.ldt = [], this.Z4r = !1,
                this.j5C = (t, e) => {
                    this.V5C = e, this.$5C()
                }, this.W5C = (t, e) => {
                    this.H5C = e, this.$5C()
                }
        }
        CanDodge() {
            return this.V5C && !this.H5C
        }
        OnStart() {
            return this.TagComp = this.Entity.GetComponent(220), super.OnStart()
        }
        OnStartKuroFastCollision() {
            this.Z4r || (this.Z4r = !0, this.TagComp && (this.V5C = this.TagComp.HasTag(-549410347), this.H5C = this
                .TagComp.HasTag(-1221493771), this.eyf(-549410347, this.j5C), this.eyf(-1221493771, this
                    .W5C), this.CanDodge()) && this.$5C())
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
        $5C() {
            var t = ModelManager_1.ModelManager.BulletModel.GetBulletHitWorldEntityManager();
            t && t.SetEntityCanDodge(this.Entity.Id, this.CanDodge())
        }
    };
CharacterKuroFastCollisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(360)],
        CharacterKuroFastCollisionComponent), exports.CharacterKuroFastCollisionComponent =
    CharacterKuroFastCollisionComponent;
//# sourceMappingURL=CharacterKuroFastCollisionComponent.js.map
