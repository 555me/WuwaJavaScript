"use strict";
var BulletPatternComponent_1, __decorate = this && this.__decorate || function (e, t, n, o) {
    var r, l = arguments.length,
        a = l < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, o);
    else
        for (var i = e.length - 1; 0 <= i; i--)(r = e[i]) && (a = (l < 3 ? r(a) : 3 < l ? r(t, n, a) : r(t, n)) ||
            a);
    return 3 < l && a && Object.defineProperty(t, n, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletPatternComponent = void 0;
const UE = require("ue"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager");
let BulletPatternComponent = BulletPatternComponent_1 = class BulletPatternComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.Q4g = !1
        }
        static GetKuroFastCollisionAlgorithm() {
            return BulletPatternComponent_1.X4g
        }
        get HasBulletPatternSkill() {
            return this.Q4g
        }
        OnStart() {
            var e = this.Entity.GetComponent(44);
            return this.Q4g = !!e?.DtKuroBulletInfo, this.Q4g && this.hUC(), !0
        }
        OnEnd() {
            return this.Q4g && this._UC(), !0
        }
        hUC() {
            var e, t;
            1 != ++BulletPatternComponent_1.Y4g || ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld() || (
                BulletPatternComponent_1.X4g = ControllerHolder_1.ControllerHolder.KuroFastCollisionController
                .CreateAlgorithm(UE.KuroFastCollisionAlgorithm_Grid.StaticClass(), !0), ModelManager_1
                .ModelManager.BulletModel.StartKuroBulletWorld(BulletPatternComponent_1.X4g, !0), e =
                ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld(), t = this.Entity.GetComponent(3)
                .ActorLocation, e?.EnableFlatGroundByAbovePoint(t), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.BulletPatternEnvironmentChanged, !0))
        }
        _UC() {
            0 == --BulletPatternComponent_1.Y4g && BulletPatternComponent_1.X4g && (ControllerHolder_1
                .ControllerHolder.KuroFastCollisionController.DestroyAlgorithm(BulletPatternComponent_1.X4g),
                ModelManager_1.ModelManager.BulletModel.StopKuroBulletWorld(), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.BulletPatternEnvironmentChanged, !1), BulletPatternComponent_1
                .X4g = void 0)
        }
    };
BulletPatternComponent.X4g = void 0, BulletPatternComponent.Y4g = 0, BulletPatternComponent = BulletPatternComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(14)], BulletPatternComponent), exports
    .BulletPatternComponent = BulletPatternComponent;
//# sourceMappingURL=BulletPatternComponent.js.map
