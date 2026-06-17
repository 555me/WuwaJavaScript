"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MechanismEventLevelPrefabContext = exports.MechanismEventEntityContext = exports.MechanismEventContext = void 0;
class MechanismEventContext
{}
class MechanismEventEntityContext extends(exports.MechanismEventContext = MechanismEventContext)
{

    constructor(t, e, s)
    {

        super();
        this.EntityId = t;
        this.CreateDataId = e;
        this.PbDataId = s;
        this.ContextType = 0
    }
}
exports.MechanismEventEntityContext = MechanismEventEntityContext;
class MechanismEventLevelPrefabContext extends MechanismEventContext
{

    constructor(t, e)
    {

        super();
        this.PbDataId = t;
        this.LevelPrefabHandleId = e;
        this.ContextType = 1
    }
}
exports.MechanismEventLevelPrefabContext = MechanismEventLevelPrefabContext;
//# sourceMappingURL=MechanismDefine.js.map
