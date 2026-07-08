"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SeasonModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../GlobalData");
SeasonDefine_1 = require("./SeasonDefine");
class SeasonModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Clv = void 0;
        this.plv = void 0;
        this.kke = 0;
        this.vlv = void 0;
        this.tMv = void 0;
        this.ylv = 0;
        this.Slv = void 0;
        this.Mlv = void 0;
        this.Elv = void 0;
        this.Ilv = [];
        this.Tlv = new Map;
        this.Rlv = new Set;
        this.Llv = new Set
    }
    get IsMaterialReady()
    {
        return !!this.Clv?.IsValid()
    }
    get MaterialAsset()
    {
        return this.Clv
    }
    get TimelineParamName()
    {
        return this.plv
    }
    get CurrentValue()
    {
        return this.kke
    }
    set CurrentValue(e)
    {
        this.kke = e
    }
    get LastWrittenValue()
    {
        return this.vlv
    }
    set LastWrittenValue(e)
    {
        this.vlv = e
    }
    get LastReportedSeason()
    {
        return this.tMv
    }
    set LastReportedSeason(e)
    {
        this.tMv = e
    }
    get DriverPhase()
    {
        return this.ylv
    }
    set DriverPhase(e)
    {
        this.ylv = e
    }
    get LoopConfig()
    {
        return this.Slv
    }
    set LoopConfig(e)
    {
        var t;
        (this.Slv = e) ? ((t = [])[0] = e.SpringConfig, t[1] = e.SummerConfig, t[2] = e.AutumnConfig, t[3] = e.WinterConfig; this.Mlv = t) : this.Mlv = void 0
    }
    get LoopConfigByIndex()
    {
        return this.Mlv
    }
    get LoopState()
    {
        return this.Elv
    }
    set LoopState(e)
    {
        this.Elv = e
    }
    get SwitchQueue()
    {
        return this.Ilv
    }
    get ActiveAreaIds()
    {
        return this.Rlv
    }
    RegisterVolume(e)
    {
        var t;
        i = e.SeasonAreaId;
        0 !== i && ((t = this.Tlv.get(i)) && t !== e && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Season", 18, "同一 SeasonAreaId 配到多个 volume", ["areaId", i]); this.Tlv.set(i, e))
    }
    UnregisterVolume(e)
    {
        var t = e.SeasonAreaId;
        0 !== t && this.Tlv.get(t) === e && this.Tlv.delete(t)
    }
    IsAreaActive(e)
    {
        return this.Rlv.has(e)
    }
    ActivateArea(e)
    {
        0 !== e && this.Rlv.add(e)
    }
    DeactivateArea(e)
    {
        0 !== e && this.Rlv.delete(e)
    }
    MarkPlayerInside(e)
    {
        0 !== e && this.Llv.add(e)
    }
    MarkPlayerOutside(e)
    {
        0 !== e && this.Llv.delete(e)
    }
    IsPlayerInside(e)
    {
        return this.Llv.has(e)
    }
    PushSwitchJob(e, t, i, s)
    {
        this.Ilv.push(
        {
            TargetSeason: e.Season,
            TargetValue: t,
            Speed: e.TransitionSpeed,
            RemainDistance: i,
            OnComplete: s
        })
    }
    PeekSwitchHead()
    {
        return this.Ilv[0]
    }
    PopSwitchHead()
    {
        return this.Ilv.shift()
    }
    ClearSwitchQueue()
    {
        this.Ibv(!1);
        this.Ilv.length = 0
    }
    ResetRuntime()
    {
        this.Ibv(!1);
        this.kke = 0;
        this.vlv = void 0;
        this.tMv = void 0;
        this.ylv = 0;
        this.Slv = void 0;
        this.Mlv = void 0;
        this.Elv = void 0;
        this.Ilv.length = 0;
        this.Tlv.clear();
        this.Rlv.clear();
        this.Llv.clear()
    }
    Ibv(e)
    {
        for (const i of this.Ilv)
        {
            var t = i.OnComplete;
            if (t)
            {
                i.OnComplete = void 0;
                try
                {
                    t(e)
                }
                catch (e)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Season", 18, "切换回调抛异常", ["error", e?.message ?? String(e)])
                }
            }
        }
    }
    OnInit()
    {
        return ResourceSystem_1.ResourceSystem.LoadAsync(SeasonDefine_1.SEASON_MPC_PATH, UE.MaterialParameterCollection; e =>
        {
            e?.IsValid() ? (this.Clv = e; this.plv = FNameUtil_1.FNameUtil.GetDynamicFName(SeasonDefine_1.SEASON_TIMELINE_PARAM_NAME), (e = GlobalData_1.GlobalData.GameInstance?.GetWorld()) && (this.kke = UE.KismetMaterialLibrary.GetScalarParameterValue(e; this.Clv; this.plv); this.vlv = this.kke)) : Log_1.Log.CheckError() && Log_1.Log.Error("Season", 18, "MPC加载失败", ["Path", SeasonDefine_1.SEASON_MPC_PATH])
        }), !0
    }
    OnLeaveLevel()
    {
        return this.ResetRuntime(), !0
    }
    OnClear()
    {
        return this.ResetRuntime();
        this.Clv = void 0, !(this.plv = void 0)
    }
}
exports.SeasonModel = SeasonModel;
//# sourceMappingURL=SeasonModel.js.map
