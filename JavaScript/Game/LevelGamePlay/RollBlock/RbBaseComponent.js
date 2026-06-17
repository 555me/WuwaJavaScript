"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n)
{

    var r;
    s = arguments.length;
    i = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, o, n);
    else
        for (var l = e.length - 1; 0 <= l; l--)(r = e[l]) && (i = (s < 3 ? r(i) : 3 < s ? r(t, o, i) : r(t, o)) || i);
    return 3 < s && i && Object.defineProperty(t, o, i), i
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RbBaseComponent = void 0;
const EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
let RbBaseComponent = class RbBaseComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.IncId = void 0;
        this.OriginForward = void 0;
        this.OriginRight = void 0;
        this.IsMainController = !1;
        this.OccupiedCellIndex = []
    }
    RegisterToGameplay(e)
    {

        this.IncId = e;
        this.OriginForward = ControllerHolder_1.ControllerHolder.RollBlockController.GetForwardVector(this.IncId);
        this.OriginRight = ControllerHolder_1.ControllerHolder.RollBlockController.GetRightVector(this.IncId)
    }
    IsMoving()
    {

        return !1
    }
    OnActualShow()
    {}
};
RbBaseComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(337)], RbBaseComponent);
exports.RbBaseComponent = RbBaseComponent;
//# sourceMappingURL=RbBaseComponent.js.map
