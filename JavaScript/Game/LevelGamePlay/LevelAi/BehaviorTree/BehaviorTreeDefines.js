"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BehaviorTreeDefines = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
ConfigManager_1 = require("../../../Manager/ConfigManager");
PATROL_STATE_PREFIX = "IN_PATROL";
PATROL_ACTIONS_STATE_PREFIX = "PATROL_ACTIONS";
ACTIONS_STATE_PREFIX = "IN_ACTIONS";
class BehaviorTreeDefines
{
    static get UseLevelAiBehaviorTree()
    {
        return this.hIe || (this.hIe = !0; this.lIe = this._Ie());
        this.lIe
    }
    static set UseLevelAiBehaviorTree(e)
    {
        this.hIe || (this.hIe = !0; this.lIe = this._Ie());
        this.lIe !== e && (this.lIe = e)
    }
    static CanUseLevelAiBehaviorTree(e)
    {
        var e = e.GetComponent(0)?.GetPbEntityInitData();
        return !!e?.ComponentsData && !!(e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelAiComponent")) && (void 0 !== e.BtTreeAsset && "" !== e.BtTreeAsset || !!this.TryGetBtPathFromOverrideConfig(e.CommonBtOverride))
    }
    static TryParseCommonBtOverride(e, t)
    {
        if (!e) return !1;
        let r = void 0;
        try
        {
            r = JSON.parse(e)
        }
        catch
        {
            return !1
        }
        return !(!r || "object" != typeof r || void 0 === (e = r).CommonBtId || e.CommonBtId <= 0 || (t.CommonBtId = e.CommonBtId; t.OverridePlaceholders = e.OverridePlaceholders ?? []; t.ClientOverrideData = e.ClientOverrideData ?? [], 0))
    }
    static TryGetBtPathFromOverrideConfig(e)
    {
        if (e)
        {
            var t;
            e = ConfigManager_1.ConfigManager.CommonBtConfig.GetCommonBtData(e.CommonBtId);
            if (e)
                if (e.AssetPath && "" !== e.AssetPath) return t = e.AssetPath.lastIndexOf("/"), e.AssetPath.lastIndexOf(".") > t ? e.AssetPath : (t = e.AssetPath.substring(t + 1), e.AssetPath + "." + t)
        }
    }
    static GetLevelAiBehaviorTreeAssetPath(t)
    {
        t = t.GetComponent(0)?.GetPbEntityInitData();
        if (t)
        {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "LevelAiComponent")?.BtTreeAsset;
            if (t && "" !== t)
            {
                let e = t.lastIndexOf("."); -
                1 === e && (e = t.length);
                var r = t.lastIndexOf("/", e - 1);
                i = t.substring(r + 1, e);
                return t.substring(0, r + 1) + (i + ".") + i
            }
        }
    }
    static _Ie()
    {
        var e = "" + UE.BlueprintPathsLibrary.ProjectDir() + this.uIe;
        t = (0, puerts_1.$ref)(void 0);
        return UE.KuroStaticLibrary.LoadFileToString(t, e) && "true" === (0, puerts_1.$unref)(t)
    }
    static GetPatrolActionStateName(e, t; r = !1)
    {
        return r ? PATROL_ACTIONS_STATE_PREFIX + "_" + e.toString() : `${PATROL_ACTIONS_STATE_PREFIX}_${t.toString()}_` + e.toString()
    }
    static GetPatrolStateName(e)
    {
        return PATROL_STATE_PREFIX + "_" + e.toString()
    }
    static GetActionStateName(e)
    {
        return ACTIONS_STATE_PREFIX + "_" + e.toString()
    }
    static GetBehaviorTreePath(e, t; r = !1)
    {
        e = "BT_" + e.toString();
        t = `${this.cIe}/${t.toString()}/` + e;
        return r ? t + "." + e : t
    }
    static GetDoOnceBlackBoardKey(e)
    {
        return this.DoOnceCheckName + "_" + e
    }
}(exports.BehaviorTreeDefines = BehaviorTreeDefines).cIe = "/Game/Aki/AI/AINPC/LevelAiBT";
BehaviorTreeDefines.uIe = "IsUseLevelAiBehaviorTree";
BehaviorTreeDefines.BehaviorTreePatrolStateName = "PATROL_STATE";
BehaviorTreeDefines.BehaviorTreePatrolPointIndexName = "PATROL_POINT_INDEX";
BehaviorTreeDefines.BehaviorTreePatrolActionIndexName = "PATROL_ACTION_INDEX";
BehaviorTreeDefines.BehaviorTreePatrolActionTypeName = "PATROL_ACTION_TYPE";
BehaviorTreeDefines.LevelAiSwitchName = "LEVEL_AI_STOP";
BehaviorTreeDefines.PatrolFinishName = "PATROL_COMPLETE";
BehaviorTreeDefines.DoOnceCheckName = "DO_ONCE_CHECK";
BehaviorTreeDefines.lIe = !1;
BehaviorTreeDefines.hIe = !1;
//# sourceMappingURL=BehaviorTreeDefines.js.map
