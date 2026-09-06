"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.squadAttrIdsMaxToAttrId = exports.squadAttrIdsWithMax = exports.squadAttrsNotClampZero = exports.squadLocalAttributeIds = exports.squadWritableAttributeIds = exports.squadStateAttributeIds = exports.DIVIDED_TEN_THOUSAND = exports.PER_TEN_THOUSAND = exports.SQUAD_ATTRIBUTE_ID_MAX = exports.ESquadAttributeType = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
var ESquadAttributeType = Protocol_1.Aki.Protocol.FiS;
exports.ESquadAttributeType = ESquadAttributeType;
exports.SQUAD_ATTRIBUTE_ID_MAX = Protocol_1.Aki.Protocol.FiS.Proto_ESquadAttributeType_Max;
exports.PER_TEN_THOUSAND = 1e4;
exports.DIVIDED_TEN_THOUSAND = 1e-4;
exports.squadStateAttributeIds = new Set([ESquadAttributeType.Proto_EnsembleEnergy]);
exports.squadWritableAttributeIds = new Set([]);
exports.squadLocalAttributeIds = new Set([]);
exports.squadAttrsNotClampZero = new Set([]);
exports.squadAttrIdsWithMax = new Map([[ESquadAttributeType.Proto_EnsembleEnergy, ESquadAttributeType.Proto_EnsembleEnergyMax]]);
exports.squadAttrIdsMaxToAttrId = new Map([[ESquadAttributeType.Proto_EnsembleEnergyMax, ESquadAttributeType.Proto_EnsembleEnergy]]);
//# sourceMappingURL=SquadAttributeTypes.js.map
