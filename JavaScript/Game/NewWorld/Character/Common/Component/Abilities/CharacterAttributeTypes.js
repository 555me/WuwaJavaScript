"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.attrsAutoRecoverMaxMap = exports.attrsAutoRecoverSpeedMap = exports.attrsCurrentValueClamp = exports.attrsNotClampZero = exports.attributeIdsMaxToAttrId = exports.attributeIdsWithMax = exports.stateAttributeIds = exports.energyAttrIds = exports.specialEnergyIds = exports.DIVIDED_TEN_THOUSAND = exports.PER_TEN_THOUSAND = exports.ATTRIBUTE_COUNT = exports.localIndexOfAttr = exports.segmentOfAttr = exports.segmentLengths = exports.isValidAttributeId = exports.validAttributeIdSet = exports.allAttributeIds = exports.normalAttributeIds = exports.SEGMENT_COUNT = exports.attributeSegments = exports.EAttributeId = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;

function buildSegmentIds(e)
{
    var r = exports.attributeSegments.find(t => t.Index === e);
    if (!r) return [];
    var E = [];
    for (let t = r.Base + 1; t < r.Max; t++) E.push(t);
    return E
}

function isValidAttributeId(t)
{
    return exports.validAttributeIdSet.has(t)
}
exports.EAttributeId = EAttributeId;
exports.attributeSegments = [
{
    Name: "Normal",
    Index: 0,
    Base: EAttributeId.Proto_EAttributeType_None,
    Max: EAttributeId.Proto_NormalMax
}];
exports.SEGMENT_COUNT = exports.attributeSegments.length;
exports.normalAttributeIds = buildSegmentIds(0);
exports.allAttributeIds = [...exports.normalAttributeIds];
exports.validAttributeIdSet = new Set(exports.allAttributeIds);
exports.isValidAttributeId = isValidAttributeId;
const ROUTE_TABLE_LENGTH = Math.max(...exports.attributeSegments.map(t => t.Max));
segmentOfAttrMutable = (exports.segmentLengths = exports.attributeSegments.map(t => t.Max - t.Base - 1), new Array(ROUTE_TABLE_LENGTH).fill(-1));
localIndexOfAttrMutable = new Array(ROUTE_TABLE_LENGTH).fill(-1);
for (const i of exports.attributeSegments)
{
    const j = i.Base;
    k = i.Max;
    for (let t = j + 1; t < k; t++) segmentOfAttrMutable[t] = i.Index, localIndexOfAttrMutable[t] = t - j - 1
}
exports.segmentOfAttr = segmentOfAttrMutable;
exports.localIndexOfAttr = localIndexOfAttrMutable;
exports.ATTRIBUTE_COUNT = exports.allAttributeIds.length;
exports.PER_TEN_THOUSAND = 1e4;
exports.DIVIDED_TEN_THOUSAND = 1e-4;
exports.specialEnergyIds = [EAttributeId.Proto_SpecialEnergy1, EAttributeId.Proto_SpecialEnergy2, EAttributeId.Proto_SpecialEnergy3, EAttributeId.Proto_SpecialEnergy4, EAttributeId.Proto_SpecialEnergy5];
exports.energyAttrIds = [EAttributeId.qQS, ...exports.specialEnergyIds];
exports.stateAttributeIds = new Set([EAttributeId.Proto_Life, EAttributeId.Proto_Strength, EAttributeId.Proto_Tough, EAttributeId.Proto_Rage, EAttributeId.Proto_Hardness, EAttributeId.qQS, EAttributeId.Proto_ElementPower1, EAttributeId.Proto_ElementPower2, EAttributeId.Proto_ElementPower3, EAttributeId.Proto_ElementPower4, EAttributeId.Proto_ElementPower5, EAttributeId.Proto_ElementPower6, EAttributeId.Proto_StatusBuildUp1, EAttributeId.Proto_StatusBuildUp2, EAttributeId.Proto_StatusBuildUp3, EAttributeId.Proto_StatusBuildUp4, EAttributeId.Proto_StatusBuildUp5, EAttributeId.Proto_ElementEnergy, ...exports.specialEnergyIds, EAttributeId.Proto_ParalysisTime, EAttributeId.Proto_WeaknessBuildUp]);
exports.attributeIdsWithMax = new Map([[EAttributeId.Proto_Life, EAttributeId.l5n], [EAttributeId.Proto_Strength, EAttributeId.Proto_StrengthMax], [EAttributeId.Proto_Tough, EAttributeId.Proto_ToughMax], [EAttributeId.Proto_Rage, EAttributeId.Proto_RageMax], [EAttributeId.Proto_Hardness, EAttributeId.Proto_HardnessMax], [EAttributeId.qQS, EAttributeId.Proto_EnergyMax], [EAttributeId.Proto_SpecialEnergy1, EAttributeId.Proto_SpecialEnergy1Max], [EAttributeId.Proto_SpecialEnergy2, EAttributeId.Proto_SpecialEnergy2Max], [EAttributeId.Proto_SpecialEnergy3, EAttributeId.Proto_SpecialEnergy3Max], [EAttributeId.Proto_SpecialEnergy4, EAttributeId.Proto_SpecialEnergy4Max], [EAttributeId.Proto_SpecialEnergy5, EAttributeId.Proto_SpecialEnergy5Max], [EAttributeId.Proto_StatusBuildUp1, EAttributeId.Proto_StatusBuildUp1Max], [EAttributeId.Proto_StatusBuildUp2, EAttributeId.Proto_StatusBuildUp2Max], [EAttributeId.Proto_StatusBuildUp3, EAttributeId.Proto_StatusBuildUp3Max], [EAttributeId.Proto_StatusBuildUp4, EAttributeId.Proto_StatusBuildUp4Max], [EAttributeId.Proto_StatusBuildUp5, EAttributeId.Proto_StatusBuildUp5Max], [EAttributeId.Proto_ElementEnergy, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ElementPower1, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ElementPower2, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ElementPower3, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ElementPower4, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ElementPower5, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ElementPower6, EAttributeId.Proto_ElementEnergyMax], [EAttributeId.Proto_ParalysisTime, EAttributeId.Proto_ParalysisTimeMax], [EAttributeId.Proto_WeaknessBuildUp, EAttributeId.Proto_WeaknessBuildUpMax]]);
exports.attributeIdsMaxToAttrId = new Map(Array.from(exports.attributeIdsWithMax).map(([t, e]) => [e, t]));
exports.attrsNotClampZero = [EAttributeId.Proto_Crit, EAttributeId.Proto_DamageReduce, EAttributeId.Proto_DamageReducePhys, EAttributeId.Proto_DamageReduceElement1, EAttributeId.Proto_DamageReduceElement2, EAttributeId.Proto_DamageReduceElement3, EAttributeId.Proto_DamageReduceElement4, EAttributeId.Proto_DamageReduceElement5, EAttributeId.Proto_DamageReduceElement6, EAttributeId.Proto_DamageResistancePhys, EAttributeId.Proto_DamageResistanceElement1, EAttributeId.Proto_DamageResistanceElement2, EAttributeId.Proto_DamageResistanceElement3, EAttributeId.Proto_DamageResistanceElement4, EAttributeId.Proto_DamageResistanceElement5, EAttributeId.Proto_DamageResistanceElement6, EAttributeId.Proto_ParalysisTimeRecover, EAttributeId.Proto_HealedChange];
const ATTACK_SPEED_MAX = 2e4;
REDUCE_MAX = 1e4;
exports.attrsCurrentValueClamp = new Map([[EAttributeId.Proto_AutoAttackSpeed, ATTACK_SPEED_MAX], [EAttributeId.Proto_CastAttackSpeed, ATTACK_SPEED_MAX], [EAttributeId.Proto_DamageReduce, REDUCE_MAX], [EAttributeId.Proto_DamageReducePhys, REDUCE_MAX], [EAttributeId.Proto_DamageReduceElement1, REDUCE_MAX], [EAttributeId.Proto_DamageReduceElement2, REDUCE_MAX], [EAttributeId.Proto_DamageReduceElement3, REDUCE_MAX], [EAttributeId.Proto_DamageReduceElement4, REDUCE_MAX], [EAttributeId.Proto_DamageReduceElement5, REDUCE_MAX], [EAttributeId.Proto_DamageReduceElement6, REDUCE_MAX]]);
exports.attrsAutoRecoverSpeedMap = new Map([[EAttributeId.Proto_Hardness, EAttributeId.Proto_HardnessRecover], [EAttributeId.Proto_Tough, EAttributeId.Proto_ToughRecover], [EAttributeId.Proto_ParalysisTime, EAttributeId.Proto_ParalysisTimeRecover]]);
exports.attrsAutoRecoverMaxMap = new Map([[EAttributeId.Proto_Hardness, EAttributeId.Proto_HardnessMax], [EAttributeId.Proto_Tough, EAttributeId.Proto_ToughMax], [EAttributeId.Proto_ParalysisTime, EAttributeId.Proto_ParalysisTimeMax]]);
//# sourceMappingURL=CharacterAttributeTypes.js.map
