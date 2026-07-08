"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getLocalRoleEntity = void 0;
const Global_1 = require("../../../Global");

function getLocalRoleEntity()
{
    var e = Global_1.Global.BaseCharacter;
    if (e?.IsValid()) return e.CharacterActorComponent?.Entity
}
exports.getLocalRoleEntity = getLocalRoleEntity;
//# sourceMappingURL=AreaFunctionTypes.js.map
