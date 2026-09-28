"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.protoIdleToKey = exports.GiantDefine = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ICommon_1 = require("../../../UniverseEditor/Interface/ICommon");
class GiantDefine
{}(exports.GiantDefine = GiantDefine).GiantWorldInstanceId = 912;
GiantDefine.ReadFlagValue = 1;
GiantDefine.ReadCacheKeyTypeOffset = 1e7;
GiantDefine.NodeRewardPopupOffsetY = 60;
GiantDefine.IdleEndDurationMs = 2100;
GiantDefine.IdleStartDurationMs = 2100;
GiantDefine.SightTickIntervalMs = 150;
GiantDefine.SightHeadBoneName = "Bip001Head";
GiantDefine.GreenLevelUpTotalTime = 1;
GiantDefine.YellowPreviewTime = .3;
GiantDefine.EcoDisplayConfigs = {
    [Protocol_1.Aki.Protocol.VMy.Proto_Fire]:
    {
        OutlineColorHex: "881523",
        IconSpriteNormal: "SP_IconGiantSystem01",
        IconSpriteActive: "SP_IconGiantSystem01A",
        MindsetNameKey: "GiantSystemMindsetFire",
        PortraitTexture: "T_GiantSystemQuestPic01JinA"
    },
    [Protocol_1.Aki.Protocol.VMy.Proto_Water]:
    {
        OutlineColorHex: "3b5a9a",
        IconSpriteNormal: "SP_IconGiantSystem03",
        IconSpriteActive: "SP_IconGiantSystem03A",
        MindsetNameKey: "GiantSystemMindsetWater",
        PortraitTexture: "T_GiantSystemQuestPic03QiA"
    },
    [Protocol_1.Aki.Protocol.VMy.Proto_Wood]:
    {
        OutlineColorHex: "2c7266",
        IconSpriteNormal: "SP_IconGiantSystem02",
        IconSpriteActive: "SP_IconGiantSystem02A",
        MindsetNameKey: "GiantSystemMindsetWood",
        PortraitTexture: "T_GiantSystemQuestPic02YiA"
    }
};
GiantDefine.MindsetAttitudeIconsByLevel = ["SP_IconGiantSystemMainXinTai02", "SP_IconGiantSystemMainXinTai01", "SP_IconGiantSystemMainXinTai03", "SP_IconGiantSystemMainXinTai04"];
GiantDefine.CollectedCoinQualityColorHex = ["ffed86", "c85cff", "3286ff"];
exports.protoIdleToKey = {
    [Protocol_1.Aki.Protocol.HMy.Proto_Common]: ICommon_1.EGiantIdleType.Common,
    [Protocol_1.Aki.Protocol.HMy.Proto_Watch]: ICommon_1.EGiantIdleType.Watch,
    [Protocol_1.Aki.Protocol.HMy.Proto_Akimbo]: ICommon_1.EGiantIdleType.Akimbo,
    [Protocol_1.Aki.Protocol.HMy.Proto_Rest]: ICommon_1.EGiantIdleType.Rest
};
//# sourceMappingURL=GiantDefine.js.map
