"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.moveStateSchemeConfig = exports.abpAnimSchemeConfig = exports.avgSolarSchoolExpressionAnimationKeys = exports.EGiantResponseType = exports.EGiantStableValueBoundary = exports.EGiantEcoType = exports.EGiantStableValueType = exports.EGiantRoleState = exports.EGiantTriggerType = exports.EGiantIdleType = exports.EGiantAnimationType = exports.countNameMap = exports.elementalTypeNameByValue = exports.EOutAreaBorderType = exports.EOutAreaBorderEffectType = exports.EOutAreaBorderTipType = exports.EAreaFunctionType = exports.EUnlockAtlasSystemTypeV2 = exports.EEntityLogic = exports.ENightmareSettlementSystemVarType = exports.EMotorParkourSystemVarType = exports.vehicleTypeCnMap = exports.getNpcPerformStatesByType = exports.getNpcPerformStateTypes = exports.npcPerformStateConfig = void 0;
exports.npcPerformStateConfig = {
    "幽灵态": ["常态", "幽灵"],
    "禁锢态": ["常态", "禁锢"],
    "库洛洛异色态": ["常态", "异色"]
};
const npcPerformStatesMap = new Map;

function getNpcPerformStateMap()
{
    if (npcPerformStatesMap.size <= 0)
    {
        npcPerformStatesMap.clear();
        for (const t of Object.entries(exports.npcPerformStateConfig))
        {
            var e = new Set;
            npcPerformStatesMap.set(t[0], e);
            for (const o of t[1]) e.add(o)
        }
    }
    return npcPerformStatesMap
}

function getNpcPerformStateTypes()
{
    return Array.from(getNpcPerformStateMap().keys())
}

function getNpcPerformStatesByType(e)
{
    e = getNpcPerformStateMap().get(e);
    return e ? Array.from(e.keys()) : []
}
var EMotorParkourSystemVarType, ENightmareSettlementSystemVarType, EEntityLogic, EUnlockAtlasSystemTypeV2, EAreaFunctionType, EOutAreaBorderTipType, EOutAreaBorderEffectType, EOutAreaBorderType, EGiantAnimationType, EGiantIdleType, EGiantTriggerType, EGiantRoleState, EGiantStableValueType, EGiantEcoType, EGiantStableValueBoundary, EGiantResponseType;
exports.getNpcPerformStateTypes = getNpcPerformStateTypes;
exports.getNpcPerformStatesByType = getNpcPerformStatesByType;
exports.vehicleTypeCnMap = {
        Gongduola: "通用贡多拉",
        AutoMoveGongduola: "玩家不可控贡多拉",
        NpcVehicle: "通用NPC载具",
        FishingBoat: "捕鱼船",
        SceneItemAutoMoveVehicle: "通用不可控场景物件载具",
        CoBathingEmptyVehicle: "共浴用不可控空场景物件载具(2.4)",
        Motorcycle: "摩托(3.0)",
        Thunderbird: "雷鸟(3.3)",
        CyberpunkShareEmptyVehicle: "赛博朋克联动共乘空场景物件载具(3.4)",
        WoodenOxenAndFlowingHorses: "木牛流马",
        AnnaVehicle: "安娜飞车(4.0)"
    },
    function (e)
    {
        e.CurLap = "CurLap";
        e.TotalTime = "TotalTime";
        e.ParkourFinished = "ParkourFinished";
        e.BestTime = "BestTime";
        e.CurCostTime = "CurCostTime"
    }(EMotorParkourSystemVarType = exports.EMotorParkourSystemVarType || (exports.EMotorParkourSystemVarType = {})),
    function (e)
    {
        e.MonsterKilled = "MonsterKilled";
        e.TotalMonsterPerDay = "TotalMonsterPerDay"
    }(ENightmareSettlementSystemVarType = exports.ENightmareSettlementSystemVarType || (exports.ENightmareSettlementSystemVarType = {})),
    function (e)
    {
        e.Item = "Item";
        e.Npc = "Npc";
        e.Monster = "Monster";
        e.Custom = "Custom";
        e.ClientOnly = "ClientOnly";
        e.ServerOnly = "ServerOnly";
        e.Vision = "Vision";
        e.Animal = "Animal";
        e.Vehicle = "Vehicle";
        e.SimpleCombat = "SimpleCombat"
    }(EEntityLogic = exports.EEntityLogic || (exports.EEntityLogic = {})),
    function (e)
    {
        e.GeographicalAtlas = "GeographicalAtlas";
        e.PlotPhoto = "PlotPhoto";
        e.Noun = "Noun";
        e.Panorama = "Panorama"
    }(EUnlockAtlasSystemTypeV2 = exports.EUnlockAtlasSystemTypeV2 || (exports.EUnlockAtlasSystemTypeV2 = {})),
    function (e)
    {
        e[e.AirCurrent = 0] = "AirCurrent"
    }(EAreaFunctionType = exports.EAreaFunctionType || (exports.EAreaFunctionType = {})), (EOutAreaBorderTipType = exports.EOutAreaBorderTipType || (exports.EOutAreaBorderTipType = {})).DownTimeTextTip = "DownTimeTextTip", (EOutAreaBorderEffectType = exports.EOutAreaBorderEffectType || (exports.EOutAreaBorderEffectType = {})).BuffId = "BuffId", (EOutAreaBorderType = exports.EOutAreaBorderType || (exports.EOutAreaBorderType = {})).TeleportTimer = "TeleportTimer";
exports.elementalTypeNameByValue = {
    "关卡.Common.匣子元素.火": "火",
    "关卡.Common.匣子元素.水": "水",
    "关卡.Common.匣子元素.木": "木"
};
exports.countNameMap = {
        [0]: "全部满足",
        1: "任意满足"
    },
    function (e)
    {
        e.Idle = "Idle";
        e.Special = "Special"
    }(EGiantAnimationType = exports.EGiantAnimationType || (exports.EGiantAnimationType = {})),
    function (e)
    {
        e.Common = "Common";
        e.Watch = "Watch";
        e.Akimbo = "Akimbo";
        e.Rest = "Rest"
    }(EGiantIdleType = exports.EGiantIdleType || (exports.EGiantIdleType = {})),
    function (e)
    {
        e.RoleState = "RoleState";
        e.StableValue = "StableValue";
        e.EnterArea = "EnterArea"
    }(EGiantTriggerType = exports.EGiantTriggerType || (exports.EGiantTriggerType = {})), (EGiantRoleState = exports.EGiantRoleState || (exports.EGiantRoleState = {})).Death = "Death",
    function (e)
    {
        e.Region = "Region";
        e.Total = "Total"
    }(EGiantStableValueType = exports.EGiantStableValueType || (exports.EGiantStableValueType = {})),
    function (e)
    {
        e.Fire = "Fire";
        e.Water = "Water";
        e.Wood = "Wood"
    }(EGiantEcoType = exports.EGiantEcoType || (exports.EGiantEcoType = {})),
    function (e)
    {
        e.Open = "Open";
        e.Closed = "Closed"
    }(EGiantStableValueBoundary = exports.EGiantStableValueBoundary || (exports.EGiantStableValueBoundary = {})),
    function (e)
    {
        e.PlayAnimation = "PlayAnimation";
        e.PlayFlow = "PlayFlow"
    }(EGiantResponseType = exports.EGiantResponseType || (exports.EGiantResponseType = {}));
exports.avgSolarSchoolExpressionAnimationKeys = ["BodyAnimation", "MouthAnimation", "MouthOpenSmallAnimation", "MouthOpenLargeAnimation", "EyeAnimation", "BlinkAnimation"];
exports.abpAnimSchemeConfig = {
    [0]: "默认",
    1: "方案一",
    2: "方案二"
};
exports.moveStateSchemeConfig = {
    [1]: "走",
    2: "跑",
    3: "冲刺"
};
//# sourceMappingURL=ICommon.js.map
